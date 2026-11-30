"use client";

import Image from "next/image";
import { useState } from "react";

function SkillList({ skills, duplicate = false }) {
  return (
    <ul className="premium-skills-list" aria-hidden={duplicate || undefined}>
      {skills.map((skill, index) => (
        <li key={skill.name + "-" + index}>
          {skill.image ? (
            <Image src={skill.image} alt="" width={18} height={18} className="object-contain" />
          ) : (
            <span aria-hidden="true" className="premium-skill-fallback">{skill.name.slice(0, 2)}</span>
          )}
          <span>{skill.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function HeroSkillsMarquee({ skills }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="premium-hero-skills" data-paused={paused}>
      <div className="premium-skills-heading">
        <p>Technologies &amp; tools</p>
        <button type="button" className="premium-skills-toggle" onClick={() => setPaused(value => !value)} aria-label={paused ? "Resume technology scrolling" : "Pause technology scrolling"}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div className="premium-skills-viewport" tabIndex={0} role="region" aria-label="Technologies and tools">
        <div className="premium-skills-track">
          <SkillList skills={skills} />
          <SkillList skills={skills} duplicate />
        </div>
      </div>
    </div>
  );
}
