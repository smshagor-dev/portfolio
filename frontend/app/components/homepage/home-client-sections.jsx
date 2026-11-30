import StatsCounterSection from "./stats-counter";
import HeroSection from "./hero-section";
import ServicesSection from "./services";
import HowIWorkSection from "./how-i-work";
import PricingSection from "./pricing";
import Projects from "./projects";
import FounderProjects from "./founder-projects";
import ResearchSection from "./research";

export default function HomeClientSections({
  profile,
  statsCounters,
  serviceSection,
  services,
  pricings,
  projects,
  founderProjects,
  founderSection,
  publications,
}) {
  return (
    <>
      <HeroSection profile={profile} />
      <StatsCounterSection counters={statsCounters} />
      <Projects projects={projects} />
      <ResearchSection publications={publications} />
      <FounderProjects projects={founderProjects} section={founderSection} />
      <ServicesSection serviceSection={serviceSection} services={services} />
      <HowIWorkSection />
      <PricingSection pricings={pricings} />
    </>
  );
}
