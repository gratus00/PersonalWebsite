import styles from "../styles/contacts.module.css";
import buttonStyle from "../styles/button.module.css";
import React from "react";

const EMAIL = "shakir.abdullayev@protonmail.com";

const MailIcon = () => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3.5 6.5l8.5 6.5 8.5-6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
);

const Contacts = () => {
    return (
        <section className={styles.contacts} id="contacts-section">
            <h1>Contacts</h1>
            <p className={styles.lead}>
                I&apos;m always happy to chat about engineering roles, projects, or film photography.
                The best way to reach me is by email.
            </p>

            <ul className={styles.links}>
                <li>
                    <a href={`mailto:${EMAIL}`}>
                        <span className={styles.icon}><MailIcon /></span>
                        <span className={styles.label}>
                            <strong>Email</strong>
                            <small>{EMAIL}</small>
                        </span>
                    </a>
                </li>
                <li>
                    <a href="https://www.linkedin.com/in/shakir00/" target="_blank" rel="noreferrer">
                        <span className={styles.icon}><img src="/linkedin.png" alt="" /></span>
                        <span className={styles.label}>
                            <strong>LinkedIn</strong>
                            <small>linkedin.com/in/shakir00</small>
                        </span>
                    </a>
                </li>
                <li>
                    <a href="https://github.com/gratus00" target="_blank" rel="noreferrer">
                        <span className={styles.icon}><img src="/github.png" alt="" /></span>
                        <span className={styles.label}>
                            <strong>GitHub</strong>
                            <small>github.com/gratus00</small>
                        </span>
                    </a>
                </li>
            </ul>

            <div className={styles.resume}>
                <h2>Need my resume?</h2>
                <div className={styles.resumeButtons}>
                    <a href="/Resume.pdf" target="_blank" rel="noreferrer">
                        <button className={buttonStyle.customButton}>View it</button>
                    </a>
                    <a href="/Resume.pdf" download="Abdullayev Shakir Resume.pdf">
                        <button className={buttonStyle.customButton}>Download it</button>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contacts;
