"use client";
import { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiExternalLink } from "react-icons/fi";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Projects({ items }) {
  const [i, setI] = useState(0);
  const go = (n) => setI((n + items.length) % items.length);
  const p = items[i];

  return (
    <div className="carousel">
      <div className="carousel-row">
        <button className="icon-btn" onClick={() => go(i - 1)} aria-label="Previous project">
          <FiChevronLeft />
        </button>

        <div className="glass project">
          <div className="project-shot">
            {p.image ? <img src={base + p.image} alt={p.title} /> : <span>{p.title}</span>}
          </div>
          <div className="project-info glass">
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
          <a className="icon-btn project-link" href={p.link} target="_blank" rel="noreferrer" aria-label="Open project">
            <FiExternalLink />
          </a>
        </div>

        <button className="icon-btn" onClick={() => go(i + 1)} aria-label="Next project">
          <FiChevronRight />
        </button>
      </div>

      <div className="pager">
        {items.map((_, n) => (
          <button key={n} className={n === i ? "on" : ""} onClick={() => go(n)} aria-label={`Project ${n + 1}`} />
        ))}
      </div>
    </div>
  );
}
