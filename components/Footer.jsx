import styles from "../styles/footer.module.css";

const Footer = () => (
    <footer className={styles.footer}>
        <div className={styles.links}>
            <a href="https://github.com/gratus00" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/shakir00/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:shakir.abdullayev@protonmail.com">Email</a>
            <a href="/Resume.pdf" target="_blank" rel="noreferrer">Resume</a>
        </div>
        <p>© {new Date().getFullYear()} Shakir Abdullayev</p>
    </footer>
);

export default Footer;
