import { useEffect } from "react";

// Fades sections and project cards in as they scroll into view.
// Content stays visible without JavaScript: elements are only hidden once
// this runs and marks <html> with "reveal-ready".
const SELECTOR = "#about-section, #projects-section > h1, #projects-section > div, #contacts-section";

const RevealOnScroll = () => {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const elements = document.querySelectorAll(SELECTOR);
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: "0px 0px -10% 0px" });

        elements.forEach((el) => {
            el.classList.add("reveal");
            // Anything already on screen shows immediately.
            if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
            else observer.observe(el);
        });
        document.documentElement.classList.add("reveal-ready");
        return () => observer.disconnect();
    }, []);
    return null;
};

export default RevealOnScroll;
