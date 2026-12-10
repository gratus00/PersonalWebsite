// pages/Gallery.jsx
import fs from 'fs';
import path from 'path';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Head from 'next/head';
import NavBar from "../components/NavBar";
import SideBar from "../components/SideBar";
import Footer from "../components/Footer";
import Image from 'next/image';
import { imageSize } from 'image-size';
import styles from '../styles/gallery.module.css';

const IMAGES_PER_LOAD = 12;

const Modal = ({ image, onClose }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    const imgStyle = { width: 'auto', height: 'auto' };

    return (
        <div className={styles.modalOverlay} onClick={onClose} role="dialog" aria-modal="true">
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                {/* Show the already-cached thumbnail until the large version arrives */}
                {!isLoaded && (
                    <Image
                        className={styles.modalImage}
                        src={`/thumbnails/${image.fileName}`}
                        alt=""
                        width={image.width}
                        height={image.height}
                        sizes="95vw"
                        style={imgStyle}
                    />
                )}
                <Image
                    className={styles.modalImage}
                    src={`/images/${image.fileName}`}
                    alt="Film photo"
                    width={image.width}
                    height={image.height}
                    sizes="95vw"
                    quality={85}
                    onLoad={() => setIsLoaded(true)}
                    style={{ ...imgStyle, display: isLoaded ? 'block' : 'none' }}
                />
            </div>
        </div>
    );
};

const Gallery = ({ imagePaths }) => {
    const [focused, setFocused] = useState(null);
    const [visibleCount, setVisibleCount] = useState(IMAGES_PER_LOAD);
    const sentinelRef = useRef(null);

    // Reveal the next batch only when the bottom of the grid scrolls near the viewport.
    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel || visibleCount >= imagePaths.length) return;
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setVisibleCount((count) => Math.min(count + IMAGES_PER_LOAD, imagePaths.length));
            }
        }, { rootMargin: '600px' });
        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [visibleCount, imagePaths.length]);

    const closeModal = useCallback(() => setFocused(null), []);

    return (
        <>
            <Head>
                <title>Gallery | Shakir Abdullayev</title>
                <meta name="description" content="Film photography by Shakir Abdullayev, unfiltered and unedited." />
                <meta property="og:title" content="Gallery | Shakir Abdullayev" />
                <meta property="og:description" content="Film photography by Shakir Abdullayev, unfiltered and unedited." />
                <meta property="og:image" content="https://abdullayev.dev/metaimage.png" />
            </Head>
            <NavBar />
            <SideBar />
            <header className={styles.galleryHeader}>
                <h1 className={styles.galleryTitle}>Gallery</h1>
                <p className={styles.galleryDescription}>Check out my collection of film photos. Almost all photos that I take, unfiltered and unedited, are posted here.</p>
            </header>

            <div className={styles.masonry}>
                {imagePaths.slice(0, visibleCount).map((image, index) => (
                    <div key={image.fileName} className={styles.gridItem}>
                        <Image
                            className={styles.image}
                            src={`/thumbnails/${image.fileName}`}
                            alt={`Film photo ${index + 1}`}
                            width={image.width}
                            height={image.height}
                            sizes="(min-width: 768px) 25vw, 50vw"
                            priority={index < 4}
                            onClick={() => setFocused(image)}
                        />
                    </div>
                ))}
            </div>
            <div ref={sentinelRef} aria-hidden="true" />
            {visibleCount >= imagePaths.length && <Footer />}

            {focused && <Modal key={focused.fileName} image={focused} onClose={closeModal} />}
        </>
    );
};

export async function getStaticProps() {
    const imagesDirectory = path.join(process.cwd(), 'public/images');
    const imageFiles = fs.readdirSync(imagesDirectory).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();

    const imagesWithDimensions = imageFiles.reduce((acc, fileName) => {
        try {
            const dimensions = imageSize(fs.readFileSync(path.join(imagesDirectory, fileName)));
            acc.push({
                fileName,
                width: dimensions.width,
                height: dimensions.height,
            });
        } catch (error) {
            console.error(`Error processing ${fileName}: ${error.message}`);
        }
        return acc;
    }, []);

    return {
        props: {
            imagePaths: imagesWithDimensions,
        },
    };
}

export default Gallery;
