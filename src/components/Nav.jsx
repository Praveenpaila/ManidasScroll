import React, { useState, useRef, useEffect } from "react";
import styles from "./Nav.module.css";
import assets from "../assets/assets";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false);
  };

  // 👇 Close menu when clicking outside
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
        {/* LEFT SIDE */}
        <div className={styles.logo}>
          <button
            type="button"
            className={styles.logoButton}
            onClick={() => scrollToSection("home")}
          >
            <img src={assets.products.logo} alt="" />
          </button>
        </div>

        {/* RIGHT SIDE */}
        <nav className={`${styles.navLinks} ${menuOpen ? styles.show : ""}`}>
          <button type="button" onClick={() => scrollToSection("home")}>
            Home
          </button>
          <button type="button" onClick={() => scrollToSection("about")}>
            About
          </button>
          <button type="button" onClick={() => scrollToSection("products")}>
            Products
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("infrastructure")}
          >
            Infrastructure
          </button>
          <button type="button" onClick={() => scrollToSection("financial")}>
            Financial
          </button>

          <button
            type="button"
            className={styles.cta}
            onClick={() => scrollToSection("contact")}
          >
            Contact Us
          </button>
        </nav>

        {/* HAMBURGER */}
        <div
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>
    </header>
  );
};

export default Nav;
