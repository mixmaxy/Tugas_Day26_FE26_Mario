import { motion } from "framer-motion";
import styles from "./CTA.module.css";
import {
  fadeInVariants,
  containerVariants,
  itemVariants,
  viewportSettings,
} from "../constants/animations";

export default function CTA() {
  return (
    <motion.section
      id="contact"
      className={styles.ctaSection}
      variants={fadeInVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
    >
      <motion.div
        className={styles.ctaBox}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
      >
        <motion.h2 className={styles.ctaTitle} variants={itemVariants}>
          Join the Street
        </motion.h2>
        <motion.p className={styles.ctaDescription} variants={itemVariants}>
          Subscribe for updates, new roasts, and 10% off your first order.
        </motion.p>
        <motion.form
          className={styles.ctaForm}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <motion.input
            id="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            required
            className={styles.ctaInput}
            variants={itemVariants}
            whileFocus={{
              scale: 1.02,
              boxShadow: "0 0 20px rgba(196, 167, 125, 0.5)",
            }}
          />
          <motion.button
            type="submit"
            className={styles.ctaButton}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Subscribe
          </motion.button>
        </motion.form>
      </motion.div>
    </motion.section>
  );
}
