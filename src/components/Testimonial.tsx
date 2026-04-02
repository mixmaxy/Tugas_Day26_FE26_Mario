import styles from "./Testimonial.module.css";

export default function Testimonial() {
  return (
    <section className={styles.testimonialSection}>
      <div className={styles.testimonialContainer}>
        <blockquote className={styles.testimonialQuote}>
          "The best coffee I've ordered online. Tastes like it was just
          roasted."
        </blockquote>
        <p className={styles.testimonialAuthor}>— Sarah M., regular customer</p>
      </div>
    </section>
  );
}
