import React from 'react';
import { Link as ScrollLink } from 'react-scroll';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import styles from "../styles/navbar.module.css";

const sections = [
    { id: "about-section", label: "About" },
    { id: "projects-section", label: "Projects" },
    { id: "contacts-section", label: "Contacts" },
];

const NavBar = () => {
    const { pathname } = useRouter();
    const onHome = pathname === '/';

    return (
        <nav className={styles.navbar}>
            {onHome ? (
                <ScrollLink to="index-section" href="/" smooth={true} duration={1000} className={styles.navbarBrand}>
                    SHAKIR ABDULLAYEV
                </ScrollLink>
            ) : (
                <NextLink href="/" className={styles.navbarBrand}>SHAKIR ABDULLAYEV</NextLink>
            )}
            <div className={styles.mobile}></div>
            {sections.map(({ id, label }) =>
                onHome ? (
                    <ScrollLink key={id} to={id} href={`/#${id}`} smooth={true} duration={1200} offset={-60} spy={true} activeClass={styles.active} className={styles.desktop}>
                        {label}
                    </ScrollLink>
                ) : (
                    <NextLink key={id} href={`/#${id}`} className={styles.desktop}>{label}</NextLink>
                )
            )}
            <NextLink href="/Gallery" className={`${styles.desktop} ${pathname === '/Gallery' ? styles.active : ''}`}>Gallery</NextLink>
        </nav>
    );
};

export default NavBar;
