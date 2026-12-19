import { useDocumentSeo } from '../lib/seo';
import { HeroSection } from '../components/hero/HeroSection';
import { EngineeringIdentitySection } from '../components/home/EngineeringIdentitySection';
import { SelectedProjectsSection } from '../components/home/SelectedProjectsSection';
import { EngineeringMap } from '../components/engineering-map/EngineeringMap';
import { SkillsSection } from '../components/home/SkillsSection';
import { BackgroundSection } from '../components/home/BackgroundSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';

export function HomePage() {
  useDocumentSeo({
    title: 'Wassim Nasr | Cybersecurity Engineer & Security Automation',
    description:
      'Cybersecurity Engineering portfolio showcasing security operations, SIEM, network security, SOAR automation and software engineering projects.',
    path: '/',
  });

  return (
    <main>
      <HeroSection />
      <EngineeringIdentitySection />
      <SelectedProjectsSection />
      <EngineeringMap />
      <SkillsSection />
      <BackgroundSection />
      <FinalCtaSection />
    </main>
  );
}
