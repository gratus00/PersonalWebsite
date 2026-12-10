import stylesAbout from "../styles/about.module.css";
import stylesButton from "../styles/button.module.css";
import Link from "react-scroll/modules/components/Link";


const About = () => {
    return (
        <div className={stylesAbout.about} id="about-section">
            <h1>About Me</h1>
        
            <p>
                My name is Shakir Abdullayev, and I&apos;m a software engineer at <a href="https://www.veeva.com/" target="_blank" rel="noreferrer">Veeva Systems</a> in Toronto.
                I graduated from the University of Toronto in 2025 with an Honours Bachelor of Science with Distinction, majoring in Computer Science
                with minors in Business and Mathematics. I am passionate about Software Engineering, Distributed Systems, and performance work.

                <br /> <br />
                At Veeva I work on the Renditions Office team as part of the Engineering Development Program. We build the C#/Java service that converts
                Word, Excel, and PowerPoint documents to PDF at around 34 million requests a month. I&apos;ve rewritten our Excel parsing to stream OpenXML,
                which removed out-of-memory failures and made large workbooks render up to 6x faster, and helped bring the reported platform failure rate
                from 4% to under 0.9%.

                <br /> <br />
                Before that, I was a PEY Software Engineer Intern on Veeva&apos;s Renditions Infrastructure team from May 2023 to May 2024, and a DevOps
                Software Engineer Intern at <a href="https://www.td.com/ca/en/personal-banking" target="_blank" rel="noreferrer">TD Bank</a> on the
                Platforms and Technology division.

                <br /> <br />
                Outside of work I co-own and lead engineering on Sano, an App Store nutrition app with AI photo meal logging used by 34,000+ people,
                and I contribute to open source, most recently Apache DataFusion.

                <br /><br />

                My other hobbies include the gym, boxing, playing the electric guitar, film photography, hiking, and windsurfing. In fact if you want to see 
                more of my photography, you can check out this page right <a href="/Gallery">here</a>.
            </p>
            <br/>
            <div style={{textAlign: "center"}}>
            <Link to={"contacts-section"} smooth={true} duration={1200} offset={-50}>
                <button className={stylesButton.customButton}>Contacts</button>
            </Link>
            </div>
        </div>
    );
};

export default About;