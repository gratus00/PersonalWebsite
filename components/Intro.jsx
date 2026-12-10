import { Link as ScrollLink } from "react-scroll";
import styles from "../styles/intro.module.css";

const Intro = () => {
    return (
        <div className={styles.intro} id="intro-section">
            <h1>Hi. I&apos;m Shakir.</h1>
            <h1>Thank you for visiting my website.</h1>
            <p className={styles.subtitle}>Software Engineer @ Veeva Systems · Toronto</p>
            <ScrollLink
                to="about-section"
                href="#about-section"
                smooth={true}
                duration={1200}
                offset={-60}
                className={styles.scrollCue}
                aria-label="Scroll to About"
            >
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </ScrollLink>
        </div>
    );
};
export default Intro;
