import Hero from "../../components/hero/Hero";
import PublicNavbar from "../../components/navbar/PublicNavbar";
import AISection from "../../components/portfolio/AiSection";
import Features from "../../components/portfolio/features";
import HomeCTA from "../../components/portfolio/HomeCTA";
import HomeFooter from "../../components/portfolio/HomeFooter";
import PortfolioShowcase from "../../components/portfolio/portfolioShowcase";


function Home(){
    return(
        <>
          <PublicNavbar/>
          <main>
            <Hero/>
            <PortfolioShowcase/>
            <Features/>
            <AISection/>
            <HomeCTA/>
            <HomeFooter/>
          </main>
        </>
    )
}

export default Home;