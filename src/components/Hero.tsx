import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.heroBackground}>
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80"
          alt=""
          className={styles.heroBackgroundImg}
        />
      </div>
      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <p className={styles.heroLabel}>Welcome to</p>
          <h1 className={styles.heroTitle}>Tanatap Coffee</h1>
          <p className={styles.heroDescription}>
            Fresh roasted coffee, pastries, and a place to slow down. Order
            online or visit us on the street.
          </p>
          <div className={styles.heroButtons}>
            <a
              href="#menu"
              className={`${styles.heroButton} ${styles.heroPrimary}`}
            >
              Shop Coffee
            </a>
            <a
              href="#about"
              className={`${styles.heroButton} ${styles.heroSecondary}`}
            >
              Our Story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
