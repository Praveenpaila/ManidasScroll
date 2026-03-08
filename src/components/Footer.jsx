import React from "react";
import styles from "./Footer.module.css";
import scrollToSection from "../utils/scrollToSection";

const Footer = () => {
  const handleFooterClick = (event, sectionId) => {
    event.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3>Mani Das Industries</h3>
          <p>
            Manufacturers of Multi-Layer Poly Films & Flexible Packaging
            Solutions serving dairy, food, and beverage industries across Andhra
            Pradesh.
          </p>
        </div>

        <div className={styles.section}>
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="#home" onClick={(event) => handleFooterClick(event, "home")}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={(event) => handleFooterClick(event, "about")}>
                About
              </a>
            </li>
            <li>
              <a
                href="#products"
                onClick={(event) => handleFooterClick(event, "products")}
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="#infrastructure"
                onClick={(event) => handleFooterClick(event, "infrastructure")}
              >
                Infrastructure
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(event) => handleFooterClick(event, "contact")}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4>Contact Us</h4>
          <p>Plot No. 23, F-Block, Auto Nagar</p>
          <p>Visakhapatnam - 530012</p>
          <p>Phone: +91 9619923899</p>
          <p>Email: manidaspolyfilms@gmail.com</p>
        </div>
      </div>

      <div className={styles.bottom}>
        Copyright {new Date().getFullYear()} Mani Das Industries. All Rights
        Reserved.
      </div>
    </footer>
  );
};

export default Footer;
