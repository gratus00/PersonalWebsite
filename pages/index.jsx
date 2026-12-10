import NavBar from "../components/NavBar";
import SideBar from "../components/SideBar";
import Background from "../components/Background";
import Intro from "../components/Intro";
import About from "../components/About";
import Projects from "../components/Projects";
import Contacts from "../components/Contacts";
import Footer from "../components/Footer";
import RevealOnScroll from "../components/RevealOnScroll";
import homeStyle from "../styles/home.module.css";
import Head from "next/head";

const SITE_URL = "https://abdullayev.dev";
const DESCRIPTION = "Shakir Abdullayev: software engineer at Veeva Systems in Toronto. Projects, experience, film photography, and resume.";

const home = () => {
    return <div id="index-section">
            <div>
                <Head>
                    <title>Shakir Abdullayev | Software Engineer</title>
                    <meta name="description" content={DESCRIPTION}/>
                    <link rel="canonical" href={SITE_URL}/>
                    <meta property="og:type" content="website"/>
                    <meta property="og:url" content={SITE_URL}/>
                    <meta property="og:title" content="Shakir Abdullayev | Software Engineer"/>
                    <meta property="og:description" content={DESCRIPTION}/>
                    <meta property="og:image" content={`${SITE_URL}/metaimage.png`}/>
                    <meta property="og:image:width" content="658"/>
                    <meta property="og:image:height" content="658"/>
                    <meta name="twitter:card" content="summary"/>
                    <meta name="twitter:title" content="Shakir Abdullayev | Software Engineer"/>
                    <meta name="twitter:description" content={DESCRIPTION}/>
                    <meta name="twitter:image" content={`${SITE_URL}/metaimage.png`}/>
                </Head>
            </div>
                <NavBar/>
                <SideBar/>
                <Background/>
                <Intro/>
            <div  className={homeStyle.home}>
                <About/>
                <Projects/>
                <Contacts/>
                <Footer/>
            </div>
                <RevealOnScroll/>
                                         
            </div>
    ;
};

export default home;