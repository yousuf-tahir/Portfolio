"use client";

import { useEffect, useState } from "react";
import styles from "@/app/page.module.css"; // Adjust the import path as needed

// ─── Active Section Hook ──────────────────────────────────────────────────────
function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const links = ["home", "about", "skills", "projects", "contact"];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.navScrolled : ""}`}>
      <div className={styles.navInner}>
        <button className={styles.navBrand} onClick={() => scrollTo("home")}>
          Yousuf Tahir
        </button>

        <ul className={styles.navLinks}>
          {links.map((link) => (
            <li key={link}>
              <button
                className={`${styles.navLink} ${active === link ? styles.navLinkActive : ""}`}
                onClick={() => scrollTo(link)}
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}
              </button>
            </li>
          ))}
        </ul>

        <button
          className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}>
        {links.map((link) => (
          <button
            key={link}
            className={`${styles.mobileLink} ${active === link ? styles.navLinkActive : ""}`}
            onClick={() => scrollTo(link)}
          >
            {link.charAt(0).toUpperCase() + link.slice(1)}
          </button>
        ))}
      </div>
    </nav>
  );
}