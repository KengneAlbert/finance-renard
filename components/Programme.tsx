"use client";
import { useState } from "react";
import { PARTS } from "@/lib/data";

export default function Programme() {
  const [open, setOpen] = useState(0);
  return (
    <div className="prog">
      {PARTS.map((p, i) => {
        const isOpen = open === i;
        return (
          <article key={p.n} className={`prow${isOpen ? " open" : ""}`} style={{ ["--c" as string]: p.color }} data-reveal>
            <h3>
              <button
                type="button"
                className="prow-btn"
                aria-expanded={isOpen}
                aria-controls={`part-${p.n}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="prow-n">{String(p.n).padStart(2, "0")}</span>
                <span className="prow-t">{p.title}</span>
                <span className="prow-ch">{p.chapters}</span>
                <span className="prow-x" aria-hidden />
              </button>
            </h3>
            <div className="prow-panel" id={`part-${p.n}`} inert={!isOpen}>
              <div>
                <div className="prow-body">
                  <p className="prow-hook">{p.hook}</p>
                  <ul>{p.topics.map((t) => <li key={t}>{t}</li>)}</ul>
                  <a className="prow-vid" href={p.video.url} target="_blank" rel="noopener noreferrer">
                    <span className="play" aria-hidden>
                      <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
                    </span>
                    <span><small>Vidéo de fin de partie</small>{p.video.title}</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
