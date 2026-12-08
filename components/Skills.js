"use client";
import { useState } from "react";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiPython, SiJavascript, SiPhp, SiHtml5,
  SiTailwindcss, SiMysql, SiGit, SiGithub, SiFigma, SiClaude, SiGooglegemini,
} from "react-icons/si";
import { FaAws, FaWindows, FaLinux, FaCss3 } from "react-icons/fa";
import { DiPhotoshop, DiIllustrator } from "react-icons/di";
import { GrOracle } from "react-icons/gr";
import { RiOpenaiFill } from "react-icons/ri";
import { PiMicrosoftWordLogoFill, PiMicrosoftExcelLogoFill } from "react-icons/pi";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const tech = [
  [SiReact, "React", "#149eca"], [SiNextdotjs, "Next.js", "var(--text)"], [SiNodedotjs, "Node.js", "#5fa04e"],
  [SiPython, "Python", "#3776ab"], [SiJavascript, "Javascript", "#e6b800"], [SiPhp, "PHP", "#777bb4"],
  [SiHtml5, "HTML", "#e34f26"], [FaCss3, "CSS", "#1572b6"], [SiTailwindcss, "Tailwind", "#06b6d4"],
  [SiReact, "React Native", "#149eca"], [SiMysql, "MySQL", "#4479a1"], [FaAws, "AWS", "#ff9900"],
  [GrOracle, "Oracle Cloud", "#f80000"], [FaWindows, "Windows", "#0078d4"], [FaLinux, "Linux", "var(--text)"],
];

// Item com texto "/icons/arquivo.svg" vira imagem; os demais são ícones de biblioteca
const tools = [
  [SiGithub, "Github", "var(--text)"],
  [SiGit, "Git", "#f05032"],
  [SiFigma, "Figma", "#a259ff"],
  [DiPhotoshop, "Photoshop", "#31a8ff"],
  [DiIllustrator, "Illustrator", "#ff9a00"],
  [PiMicrosoftWordLogoFill, "Word", "#2b579a"],
  [PiMicrosoftExcelLogoFill, "Excel", "#217346"],
  [SiClaude, "Claude", "#d97757"],
  [SiGooglegemini, "Gemini", "#4285f4"],
  ["/icons/codex-logo.svg", "Codex"],      // ou: [RiOpenaiFill, "Codex", "#5b5bf0"]
  ["/icons/capcut-logo.svg", "Capcut"],
];
const soft = {
  en: ["Communication", "Teamwork", "Creativity", "Problem solving", "Adaptability", "Attention to detail"],
  pt: ["Comunicação", "Trabalho em equipe", "Criatividade", "Resolução de problemas", "Adaptabilidade", "Atenção a detalhes"],
};

export default function Skills({ t, lang }) {
  const [tab, setTab] = useState("tech");
  const list = tab === "tech" ? tech : tools;

  return (
    <div className="glass skills-box">
      <div className="tabs" role="tablist">
        {Object.entries(t.tabs).map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
            {label}
          </button>
        ))}
      </div>

      <div className="skill-grid">
        {tab === "soft"
          ? soft[lang].map((s) => <div key={s} className="skill soft">{s}</div>)
          : list.map(([Icon, name, color]) => (
        <div key={name} className="skill">
          {typeof Icon === "string" ? (
            <img src={base + Icon} alt="" width={38} height={38} />
          ) : Icon ? (
            <Icon size={38} color={color} />
          ) : (
            <b style={{ color }}>{name[0]}</b>
          )}
          <span>{name}</span>
        </div>
      ))}
      </div>
    </div>
  );
}
