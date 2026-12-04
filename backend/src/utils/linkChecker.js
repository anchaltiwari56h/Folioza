
const dns = require("dns").promises;
const http = require("http");
const https = require("https");
const ipaddr = require("ipaddr.js");

const TIMEOUT = 6000;
const MAX_REDIRECTS = 3;

// Only allow publicly routable IP addresses.
async function getSafeAddress(hostname) {
    const addresses = await dns.lookup(hostname, {
        all: true,
        verbatim: true
    });

    if (!addresses.length) {
        throw new Error("Host could not be resolved");
    }

    // Reject the host if ANY resolved address is non-public.
    for (const item of addresses) {
        const address = ipaddr.process(item.address);

        if (address.range() !== "unicast") {
            throw new Error("Private or restricted IP address blocked");
        }
    }

    return addresses[0];
}

function makeRequest(url, address, method) {
    return new Promise((resolve, reject) => {
        const client = url.protocol === "https:" ? https : http;

        const request = client.request(
            url,
            {
                method,
                headers: {
                    "User-Agent": "Folioza-Link-Checker/1.0",
                    "Accept": "*/*"
                },

                // Pin the connection to the IP we already validated.
                lookup: (hostname, options, callback) => {
                    if (options?.all) {
                        callback(null, [address]);
                    } else {
                        callback(
                            null,
                            address.address,
                            address.family
                        );
                    }
                }
            },
            (response) => {
                const result = {
                    statusCode: response.statusCode,
                    location: response.headers.location || null
                };

                response.destroy();
                resolve(result);
            }
        );

        request.setTimeout(TIMEOUT, () => {
            request.destroy(new Error("Request timed out"));
        });

        request.on("error", reject);
        request.end();
    });
}

async function checkUrl(value, redirects = 0) {
    try {
        if (!value || typeof value !== "string") {
            return { status: "missing" };
        }

        const url = new URL(value.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
            return { status: "invalid_url" };
        }

        if (url.username || url.password) {
            return { status: "invalid_url" };
        }

        if (url.port && !["80", "443"].includes(url.port)) {
            return { status: "blocked" };
        }

        if (redirects > MAX_REDIRECTS) {
            return { status: "too_many_redirects" };
        }

        const address = await getSafeAddress(url.hostname);

        let result = await makeRequest(url, address, "HEAD");

        // Some websites do not support HEAD requests.
        if ([405, 501].includes(result.statusCode)) {
            result = await makeRequest(url, address, "GET");
        }

        // Follow redirects manually and validate every new destination.
        if (
            result.statusCode >= 300 &&
            result.statusCode < 400 &&
            result.location
        ) {
            const nextUrl = new URL(result.location, url);

            return checkUrl(nextUrl.href, redirects + 1);
        }

        if (result.statusCode >= 200 && result.statusCode < 300) {
            return {
                status: "reachable",
                statusCode: result.statusCode
            };
        }

        if (result.statusCode === 404 || result.statusCode === 410) {
            return {
                status: "not_found",
                statusCode: result.statusCode
            };
        }

        if ([401, 403].includes(result.statusCode)) {
            return {
                status: "restricted",
                statusCode: result.statusCode
            };
        }

        return {
            status: "http_error",
            statusCode: result.statusCode
        };

    } catch (error) {
        return {
            status: error.message === "Request timed out"
                ? "timeout"
                : "could_not_verify"
        };
    }
}

module.exports = { checkUrl };
