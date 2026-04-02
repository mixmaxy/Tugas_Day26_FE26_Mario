import { motion } from "framer-motion";
import styles from "./About.module.css";
import {
  slideInLeftVariants,
  slideInRightVariants,
  viewportSettings,
} from "../constants/animations";

export default function About() {
  return (
    <motion.section
      id="about"
      className={styles.aboutSection}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
    >
      <div className={styles.aboutContainer}>
        <div className={styles.aboutGrid}>
          <motion.div
            className={styles.aboutImage}
            variants={slideInLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
              alt="Tanatap Coffee interior"
              className={styles.aboutImageMedia}
            />
          </motion.div>
          <motion.div
            className={styles.aboutContent}
            variants={slideInRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
          >
            <p className={styles.aboutLabel}>Our Story</p>
            <h2 className={styles.aboutTitle}>From the Street to Your Cup</h2>
            <p className={styles.aboutParagraph}>
              Tanatap Coffee started as a small cart on a busy corner. Today we
              roast in-house and ship nationwide—but we still believe in the
              same thing: great coffee, no pretension.
            </p>
            <p className={styles.aboutParagraph}>
              Every bag is roasted to order and packed with care. Visit us in
              person or order online, we’re here for you.
            </p>
            <motion.a
              href="#contact"
              className={styles.aboutButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
