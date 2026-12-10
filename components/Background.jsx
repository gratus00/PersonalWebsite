import styles from "../styles/background.module.css";

const Background = () => (
    <div className={styles.background} aria-hidden="true">
        <video
            className={styles.video}
            src="/background.mp4"
            poster="/background-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
        />
    </div>
);

export default Background;
