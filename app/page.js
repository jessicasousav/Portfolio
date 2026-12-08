"use client";
import { useEffect, useState } from "react";
import { FiArrowRight, FiBook, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import Header from "../components/Header";
import SideNav from "../components/SideNav";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import useActiveSection from "../lib/useActiveSection";
import { SECTIONS, content, experience, education, projects, contact } from "../lib/content";

import { TbMouse } from "react-icons/tb";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Home() {
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("light");
  const active = useActiveSection(SECTIONS);
  const t = content[lang];

  // restore saved preferences
  useEffect(() => {
    setLang(localStorage.getItem("lang") || "en");
    setTheme(localStorage.getItem("theme") || "light");
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    localStorage.setItem("lang", lang);
    localStorage.setItem("theme", theme);
  }, [lang, theme]);

  return (
    <>
      <Header t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} active={active} />
      <SideNav active={active} />

      <main>
        {/* HERO */}
        <section id="home" className="hero">
          {/*<img className="hero-img" src={`${base}/hero.png`} alt="Illustration of Jéssica Vieira" /> */}

          <video
            className="hero-img"
            src={`${base}/hero.mp4`}
            poster={`${base}/hero-poster.png`}
            autoPlay
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload noplaybackrate noremoteplayback"
            tabIndex={-1}
            aria-label="Animated illustration of Jéssica Vieira"
            onContextMenu={(e) => e.preventDefault()}
          />

          <div className="wrap hero-text">
            <p className="hi">{t.hero.hi}</p>
            <h1>Jéssica <span className="accent">Vieira</span></h1>
            <p className="role">{t.hero.role}</p>
            <p className="lead">{t.hero.text}</p>
            <div className="actions">
              <a href="#projects" className="pill">{t.hero.work}</a>
              <a href="#contact" className="link">{t.hero.touch} <FiArrowRight /></a>
            </div>
          </div>
          <a href="#about" className="scroll">
            <TbMouse size={20} />
            {t.hero.scroll}
          </a>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about">
          <div className="wrap">
            <h2>{t.about.title[0]} <span className="accent">{t.about.title[1]}</span></h2>
            <p className="body">{t.about.p1}</p>
            <p className="body">{t.about.p2}</p>
            <a href="#experience" className="pill small">{t.about.more} <FiArrowRight /></a>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="wrap split">
            <div>
              <h2>{t.projects.title[0]}<br /><span className="accent">{t.projects.title[1]}</span></h2>
              <p className="body">{t.projects.text}</p>
              <a href="https://github.com/jessicasousav" target="_blank" rel="noreferrer" className="pill small">
                {t.projects.all} <FiArrowRight />
              </a>
            </div>
            <Projects items={projects[lang]} />
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <div className="wrap split">
            <div>
              <h2>{t.experience.title[0]}<span className="accent">{t.experience.title[1]}</span></h2>
              <ol className="timeline">
                {experience[lang].map((e) => (
                  <li key={e.role}>
                    <h3>{e.role}</h3>
                    <small>{e.where} | {e.date}</small>
                    <p>{e.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="glass edu">
              <h3><FiBook /> {t.experience.education}</h3>
              {education[lang].map((e) => (
                <div key={e.name}>
                  <strong>{e.name}</strong>
                  <span>{e.date}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="wrap split skills-split">
            <div>
              <h2><span className="accent">{t.skills.title}</span></h2>
              <p className="body">{t.skills.text}</p>
              <a href="#skills" className="pill small">{t.skills.see} <FiArrowRight /></a>
            </div>
            <Skills t={t.skills} lang={lang} />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="wrap split">
            <div>
              <h2>{t.contact.title[0]}<span className="accent">{t.contact.title[1]}</span></h2>
              <p className="body">{t.contact.text}</p>
              <a href={`mailto:${contact.email}`} className="pill small">{t.contact.cta} <FiArrowRight /></a>
            </div>
            <div className="glass contact-card">
              <div><b>Email</b><span>{contact.email}</span></div>
              <div><b>WhatsApp</b><span>{contact.whatsapp}</span></div>
              <div><b>{t.contact.location}</b><span>{contact.location}</span></div>
            </div>
          </div>
          <div className="wrap socials">
            <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href={`mailto:${contact.email}`} aria-label="Email"><FiMail /></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Jéssica Vieira. {t.footer.rights}</span>
        <a href="#home">{t.footer.top} ↑</a>
      </footer>
    </>
  );
}
