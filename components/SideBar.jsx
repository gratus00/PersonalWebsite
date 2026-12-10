import React, { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import styles from "../styles/sidebar.module.css";

const sections = [
    { id: "index-section", label: "Home", href: "/" },
    { id: "about-section", label: "About", href: "/#about-section" },
    { id: "projects-section", label: "Projects", href: "/#projects-section" },
    { id: "contacts-section", label: "Contacts", href: "/#contacts-section" },
];

const SideBar = () => {
    const [open, setOpen] = useState(false);
    const { pathname } = useRouter();
    const onHome = pathname === '/';

    const close = () => setOpen(false);

    // Stop the page behind the menu from scrolling while it is open,
    // and close the menu if the window grows to the desktop layout.
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        const onResize = () => { if (window.innerWidth >= 850) setOpen(false); };
        const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
        window.addEventListener('resize', onResize);
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('resize', onResize);
            window.removeEventListener('keydown', onKey);
        };
    }, [open]);

    return (
        <div className={styles.sidebar}>
            <button
                className={styles["sidebar-button"]}
                onClick={() => setOpen(o => !o)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
            >
                <img src="/Menu.png" alt="" />
            </button>
            <nav
                className={`${styles.menu} ${open ? styles.open : ''}`}
                aria-hidden={!open}
                inert={!open}
            >
                {sections.map(({ id, label, href }) =>
                    onHome ? (
                        <ScrollLink key={id} to={id} href={href} smooth={true} duration={1200} offset={-60} onClick={close}>
                            {label}
                        </ScrollLink>
                    ) : (
                        <NextLink key={id} href={href} onClick={close}>{label}</NextLink>
                    )
                )}
                <NextLink href="/Gallery" onClick={close}>Gallery</NextLink>
            </nav>
        </div>
    );
};

export default SideBar;
