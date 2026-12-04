
import "../ui/AiSection.css";;

function AISection() {
    return (
        <section className="ai-section" id="ai">
            <div className="ai-layout">
                <div className="ai-content">
                    <span className="ai-eyebrow">
                        ✦ YOUR PERSONAL WRITING ASSISTANT
                    </span>

                    <h2>
                        Great work.
                        <br />
                        <span>Even better words.</span>
                    </h2>

                    <p className="ai-description">
                        You already have the skills. Let AI help you
                        explain them with confidence. Improve your bio,
                        describe your projects, and present your
                        experience more clearly.
                    </p>

                    <div className="ai-benefits">
                        <div className="ai-benefit">
                            <span>✦</span>
                            <div>
                                <h3>Improve your bio</h3>
                                <p>
                                    Turn your introduction into a clear,
                                    professional story.
                                </p>
                            </div>
                        </div>

                        <div className="ai-benefit">
                            <span>✦</span>
                            <div>
                                <h3>Explain your projects</h3>
                                <p>
                                    Communicate what you built and
                                    the skills you used.
                                </p>
                            </div>
                        </div>

                        <div className="ai-benefit">
                            <span>✦</span>
                            <div>
                                <h3>Find your voice</h3>
                                <p>
                                    Make your writing clearer without
                                    losing your personality.
                                </p>
                            </div>
                        </div>
                    </div>

                    <a href="/signup" className="ai-cta">
                        Start building <span>↗</span>
                    </a>
                </div>

                <div className="ai-preview">
                    <div className="ai-window">
                        <div className="ai-window-header">
                            <div className="ai-window-brand">
                                <span className="ai-brand-icon">✦</span>
                                <div>
                                    <strong>Folioza AI</strong>
                                    <small>Writing assistant preview</small>
                                </div>
                            </div>

                            <span className="ai-demo-badge">DEMO</span>
                        </div>

                        <div className="ai-window-body">
                            <span className="ai-field-label">
                                YOUR ORIGINAL TEXT
                            </span>

                            <div className="ai-text-box ai-original">
                                I am a web developer. I make websites
                                and have worked on different projects
                                using React and JavaScript.
                            </div>

                            <div className="ai-transformation">
                                <span>✦</span>
                                <span>EXAMPLE IMPROVEMENT</span>
                                <div></div>
                            </div>

                            <span className="ai-field-label">
                                A CLEARER VERSION
                            </span>

                            <div className="ai-text-box ai-improved">
                                <span className="ai-result-label">
                                    PROFESSIONAL & CLEAR
                                </span>

                                I build responsive web experiences
                                using React and JavaScript, with a
                                focus on clean interfaces, practical
                                solutions, and thoughtful user
                                experiences.
                            </div>

                            <div className="ai-preview-footer">
                                <span className="ai-sparkle">✧</span>
                                <p>
                                    Your story stays yours.
                                    <br />
                                    <strong>AI helps you express it.</strong>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="ai-floating-note ai-note-top">
                        <span>✦</span>
                        Better wording
                    </div>

                    <div className="ai-floating-note ai-note-bottom">
                        <span>↗</span>
                        Your ideas, refined
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AISection;
