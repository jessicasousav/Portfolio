"use client";
import { useState } from "react";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiPython, SiJavascript, SiPhp, SiHtml5, SiCss3,
  SiTailwindcss, SiReactnative, SiMysql, SiOracle,
  SiGit, SiGithub, SiFigma, SiVercel, SiPostman, SiDocker,
} from "react-icons/si";
import { FaAws, FaWindows, FaLinux } from "react-icons/fa";

const tech = [
  [SiReact, "React", "#149eca"], [SiNextdotjs, "Next.js", "#000"], [SiNodedotjs, "Node.js", "#5fa04e"],
  [SiPython, "Python", "#3776ab"], [SiJavascript, "Javascript", "#e6b800"], [SiPhp, "PHP", "#777bb4"],
  [SiHtml5, "HTML", "#e34f26"], [SiCss3, "CSS", "#1572b6"], [SiTailwindcss, "Tailwind", "#06b6d4"],
  [SiReactnative, "React Native", "#149eca"], [SiMysql, "MySQL", "#4479a1"], [FaAws, "AWS", "#ff9900"],
  [SiOracle, "Oracle Cloud", "#f80000"],
  [FaWindows, "Windows", "#0078d4"], [FaLinux, "Linux", "#222"],
  ];
const tools = [
  [SiGit, "Git", "#f05032"], [SiGithub, "GitHub", "#181717"], [SiFigma, "Figma", "#a259ff"],
  [SiVercel, "Vercel", "#000"], [SiPostman, "Postman", "#ff6c37"], [SiDocker, "Docker", "#2496ed"],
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
              {Icon ? <Icon size={38} color={color} /> : <b style={{ color }}>{name[0]}</b>}
              <span>{name}</span>
            </div>
          ))}
      </div>
    </div>
  );
}
