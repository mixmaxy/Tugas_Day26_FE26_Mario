// Reusable Animation Variants untuk Framer Motion

// Container untuk stagger children
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// Item untuk stagger - Slide in dari bawah
export const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6 },
  },
};

// Slide in dari kiri
export const slideInLeftVariants = {
  hidden: { x: -60, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7 },
  },
};

// Slide in dari kanan
export const slideInRightVariants = {
  hidden: { x: 60, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7 },
  },
};

// Fade dalam
export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8 },
  },
};

// Scale up saat masuk viewport
export const scaleUpVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.6 },
  },
};

// Hero section container
export const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

// Hero item (label, title, description)
export const heroItemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8 },
  },
};

// Button hover animation
export const buttonHoverVariants = {
  scale: 1.05,
  transition: { duration: 0.2 },
};

// Card hover animation
export const cardHoverVariants = {
  y: -8,
  boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
  transition: { type: "spring", stiffness: 300, damping: 10 },
};

// Image hover animation
export const imageHoverVariants = {
  scale: 1.08,
  transition: { duration: 0.4, ease: "easeOut" },
};

// Common viewport settings untuk whileInView
export const viewportSettings = {
  once: true,
  amount: 0.3,
};
