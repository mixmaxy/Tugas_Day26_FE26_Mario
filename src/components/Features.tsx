import { motion } from "framer-motion";
import styles from "./Features.module.css";
import {
  containerVariants,
  itemVariants,
  viewportSettings,
} from "../constants/animations";

export default function Features() {
  return (
    <motion.section
      className={styles.featuresSection}
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={viewportSettings}
    >
      <motion.div className={styles.featuresContainer}>
        <motion.ul
          className={styles.featuresList}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          <motion.li className={styles.featureItem} variants={itemVariants}>
            <motion.span
              className={styles.featureIcon}
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                />
              </svg>
            </motion.span>
            <motion.h3
              className={styles.featureTitle}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Fresh Roasted
            </motion.h3>
            <motion.p
              className={styles.featureDescription}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Small-batch roasted weekly for the best flavor.
            </motion.p>
          </motion.li>
          <motion.li className={styles.featureItem} variants={itemVariants}>
            <motion.span
              className={styles.featureIcon}
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </motion.span>
            <motion.h3
              className={styles.featureTitle}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Fast Delivery
            </motion.h3>
            <motion.p
              className={styles.featureDescription}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Free shipping on orders over Rp 135.000.
            </motion.p>
          </motion.li>
          <motion.li className={styles.featureItem} variants={itemVariants}>
            <motion.span
              className={styles.featureIcon}
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </motion.span>
            <motion.h3
              className={styles.featureTitle}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Made with Love
            </motion.h3>
            <motion.p
              className={styles.featureDescription}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Sourced with care from local & ethical farms.
            </motion.p>
          </motion.li>
        </motion.ul>
      </motion.div>
    </motion.section>
  );
}
