"use client";
import { FiSun, FiMoon } from "react-icons/fi";

export default function Header({ t, lang, setLang, theme, setTheme, active }) {
  const links = ["about", "projects", "experience", "skills", "contact"];
  return (
    <header className="header">
      <a href="#home" className="logo" aria-label="Home">jV</a>

      <nav className="nav" aria-label="Main">
        {links.map((id) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>
            {t.nav[id]}
          </a>
        ))}
      </nav>

      <div className="tools">
        <div className="lang" role="group" aria-label="Language">
          {["pt", "en"].map((l) => (
            <button key={l} onClick={() => setLang(l)} className={lang === l ? "on" : ""}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          className="icon-btn"
          aria-label="Toggle theme"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? <FiSun /> : <FiMoon />}
        </button>
      </div>
    </header>
  );
}
