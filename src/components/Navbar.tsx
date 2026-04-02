import { useState } from "react";
import styles from "./Navbar.module.css";
import type { FC, ReactElement } from "react";

// Interface untuk navigation links
interface NavLink {
  label: string;
  href: string;
}

// Props interface untuk component
interface NavbarProps {
  navLinks: NavLink[];
  onNavClick?: () => void;
}

const Navbar: FC<NavbarProps> = ({
  navLinks,
  onNavClick,
}: NavbarProps): ReactElement => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const toggleMobileMenu = (): void => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = (): void => {
    setIsMobileMenuOpen(false);
    onNavClick?.();
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <a href="#" className={styles.brand}>
          Tanatap Coffee
        </a>

        {/* Desktop Navigation */}
        <ul className={styles.navList}>
          {navLinks.map((link: NavLink) => (
            <li key={link.href}>
              <a href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className={styles.actionButtons}>
          {/* Search Button */}
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Search"
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          {/* Cart Button */}
          <button type="button" className={styles.iconButton} aria-label="Cart">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            className={`${styles.iconButton} ${styles.mobileToggle}`}
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <ul className={styles.mobileMenuList}>
            {navLinks.map((link: NavLink) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={styles.mobileNavLink}
                  onClick={handleNavClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
