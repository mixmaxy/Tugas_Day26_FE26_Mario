import type { FC, ReactElement } from "react";
import { motion } from "framer-motion";
import styles from "./Product.module.css";
import {
  containerVariants,
  itemVariants,
  viewportSettings,
} from "../constants/animations";

// Interface untuk Product
interface ProductItem {
  name: string;
  description: string;
  price: number;
}

// Props interface
interface ProductProps {
  products: ProductItem[];
}

const Product: FC<ProductProps> = ({
  products,
}: ProductProps): ReactElement => {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getImageName = (productName: string): string => {
    return productName.toLowerCase().replace(/\s+/g, "-");
  };
  return (
    <motion.section
      id="menu"
      className={styles.productSection}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
    >
      <motion.div className={styles.productHeader} variants={itemVariants}>
        <p className={styles.productLabel}>Our Menu</p>
        <h2 className={styles.productTitle}>Fresh from the Roastery</h2>
        <p className={styles.productDescription}>
          Single-origin and blends for every taste. Order online and we’ll ship
          the same day.
        </p>
      </motion.div>
      <motion.ul
        className={styles.productList}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
      >
        {products.map((product: ProductItem) => (
          <motion.li
            key={product.name}
            className={styles.productCard}
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: "0 20px 25px rgba(0, 0, 0, 0.15)" }}
          >
            <motion.div
              className={styles.productImage}
              whileHover={{ scale: 1.08 }}
            >
              <img
                src={`./image/${getImageName(product.name)}.jpg`}
                alt={product.name}
              />
            </motion.div>
            <motion.div className={styles.productBody}>
              <h3 className={styles.productName}>{product.name}</h3>
              <p className={styles.productItemDescription}>
                {product.description}
              </p>
              <p className={styles.productPrice}>
                {formatPrice(product.price)}
              </p>
              <motion.button
                type="button"
                className={styles.productButton}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Add to Cart
              </motion.button>
            </motion.div>
          </motion.li>
        ))}
      </motion.ul>
    </motion.section>
  );
};

export default Product;
