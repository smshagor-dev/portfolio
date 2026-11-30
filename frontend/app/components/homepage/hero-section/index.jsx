import Image from "next/image";
import Link from "next/link";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import OpenChatButton from "@/app/components/open-chat-button";
import { buildPublicAssetUrl } from "@/lib/public-backend-url";
import { skillsImage } from "@/utils/skill-image";

function normalizeHeroSkills(heroSkillsValue) {
  if (Array.isArray(heroSkillsValue)) {
    return heroSkillsValue
      .map((skill) => {
        if (typeof skill === "string") {
          const name = skill.trim();
          return name ? { name, image: "" } : null;
        }

        const name = skill?.name?.trim?.() || "";
        const image = skill?.image?.trim?.() || "";
        return name ? { name, image } : null;
      })
      .filter(Boolean)
      .slice(0, 8);
  }

  if (heroSkillsValue && typeof heroSkillsValue === "object") {
    return (heroSkillsValue.items || [])
      .map((skill) => {
        const name = skill?.name?.trim?.() || "";
        const image = skill?.image?.trim?.() || "";
        return name ? { name, image } : null;
      })
      .filter(Boolean)
      .slice(0, 8);
  }

  if (typeof heroSkillsValue === "string") {
    return heroSkillsValue
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((name) => ({ name, image: "" }))
      .slice(0, 8);
  }

  return [];
}

export default function HeroSection({ profile }) {
  const heroImage = buildPublicAssetUrl(profile?.profile || "/profile.png");
  const resumeUrl = profile?.resume && profile.resume !== "#" ? buildPublicAssetUrl(profile.resume) : null;
  const heroSkills = normalizeHeroSkills(profile?.heroSkills);

  return (
    <section id="hero" className="premium-hero" aria-labelledby="portfolio-hero-title">
      <div className="premium-hero-content">
        <span className="premium-eyebrow"><span aria-hidden="true" /> Personal portfolio</span>
        <p className="premium-hero-name">{profile?.name || "Portfolio"}</p>
        <h1 id="portfolio-hero-title">{profile?.designation || "Software Developer"}</h1>
        {profile?.description ? <p className="premium-hero-description">{profile.description}</p> : null}
        <div className="premium-hero-actions">
          <Link href="/portfolio" className="premium-button premium-button-primary">Explore projects <span aria-hidden="true">↗</span></Link>
          {resumeUrl ? <Link href={resumeUrl} target="_blank" rel="noopener noreferrer" className="premium-button premium-button-secondary"><MdDownload size={18} aria-hidden="true" /> Download CV</Link> : null}
          <OpenChatButton className="premium-button premium-button-text"><RiContactsFill size={17} aria-hidden="true" /> Contact me</OpenChatButton>
        </div>
        <div className="premium-hero-links">
          <Link href="/research">Research publications <span aria-hidden="true">↗</span></Link>
          <Link href="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
        </div>
        {heroSkills.length > 0 ? (
          <div className="premium-hero-skills">
            <p>Technologies &amp; tools</p>
            <ul>
              {heroSkills.map((skill, index) => {
                const resolvedImage = skill.image || skillsImage(skill.name)?.src || "";
                return <li key={skill.name + "-" + index}>
                  {resolvedImage ? <Image src={resolvedImage} alt="" width={18} height={18} className="object-contain" /> : <span aria-hidden="true" className="premium-skill-fallback">{skill.name.slice(0,2)}</span>}
                  <span>{skill.name}</span>
                </li>;
              })}
            </ul>
          </div>
        ) : null}
      </div>
      <div className="premium-hero-visual">
        <div className="premium-portrait-frame">
          <Image src={heroImage} alt={profile?.name || "Profile portrait"} fill priority sizes="(max-width: 767px) 85vw, (max-width: 1279px) 36vw, 430px" className="object-cover object-top" />
          <div className="premium-portrait-caption">
            <span>ENGINEERING / RESEARCH</span>
            <strong>{profile?.designation || "Software Developer"}</strong>
          </div>
        </div>
        <span className="premium-portrait-index" aria-hidden="true">01 / PROFILE</span>
      </div>
    </section>
  );
}
