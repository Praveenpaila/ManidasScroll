import React, { useState, useRef, useEffect } from "react";
import styles from "./Nav.module.css";
import assets from "../assets/assets";
import scrollToSection from "../utils/scrollToSection";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    scrollToSection(sectionId);
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuOpen &&
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className={styles.navbar}>
      <div className={styles.container} ref={navRef}>
        <div className={styles.logo}>
          <a href="#home" onClick={(event) => handleNavClick(event, "home")}>
            <img src={assets.products.logo} alt="Mani Das Industries logo" />
          </a>
        </div>

        <nav className={`${styles.navLinks} ${menuOpen ? styles.show : ""}`}>
          <a href="#home" onClick={(event) => handleNavClick(event, "home")}>
            Home
          </a>
          <a href="#about" onClick={(event) => handleNavClick(event, "about")}>
            About
          </a>
          <a
            href="#products"
            onClick={(event) => handleNavClick(event, "products")}
          >
            Products
          </a>
          <a
            href="#infrastructure"
            onClick={(event) => handleNavClick(event, "infrastructure")}
          >
            Infrastructure
          </a>
          <a
            href="#financial"
            onClick={(event) => handleNavClick(event, "financial")}
          >
            Financial
          </a>
          <a
            href="#contact"
            className={styles.cta}
            onClick={(event) => handleNavClick(event, "contact")}
          >
            Contact Us
          </a>
        </nav>

        <div
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              setMenuOpen(!menuOpen);
            }
          }}
        >
          ?
        </div>
      </div>
    </header>
  );
};

export default Nav;
