import { useEffect, useState } from 'react';
import { DOMAINS, type DomainRoomData, type ProjectItem } from './data/portfolioData';
import { Intro } from './components/Intro';
import { Navigation } from './components/Navigation';
import { HangingPullCord } from './components/HangingPullCord';
import { Hero } from './components/Hero';
import { DoorWall } from './components/DoorWall';
import { DomainRoom } from './components/DomainRoom';
import { ProjectDetail } from './components/ProjectDetail';
import { StoryTimeline } from './components/StoryTimeline';
import { Certifications } from './components/Certifications';
import { ContactFlow } from './components/ContactFlow';
import { Footer } from './components/Footer';
import { AbilityCardOverlay } from './components/AbilityCardOverlay';
import { CookieConsent } from './components/CookieConsent';

export function App() {
  const [lampOn, setLampOn] = useState(() => {
    try { return localStorage.getItem('rishu_theme') === 'light'; } catch { return false; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = lampOn ? 'light' : 'dark';
    try {
      // saved only if the visitor allowed preferences in the cookie banner
      if (/allow|accept|grant/i.test(localStorage.getItem('rishu_portfolio_consent') ?? '')) {
        localStorage.setItem('rishu_theme', lampOn ? 'light' : 'dark');
      }
    } catch { /* storage unavailable */ }
  }, [lampOn]);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [openingDomainId, setOpeningDomainId] = useState<DomainRoomData['id'] | null>(null);
  const [activeDomainId, setActiveDomainId] = useState<DomainRoomData['id'] | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactFlowOpen, setContactFlowOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll-reveal observer for sections
  useEffect(() => {
    const els = document.querySelectorAll('.reveal-up');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeDomainId]);

  // Track active section and back-to-top visibility
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
      if (activeDomainId) {
        setActiveSection(activeDomainId);
        return;
      }
      const sections = ['hero', 'work', 'story', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 240 && rect.bottom >= 240) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeDomainId]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenDoor = (domainId: DomainRoomData['id']) => {
    if (openingDomainId) return;
    setOpeningDomainId(domainId);
    window.setTimeout(() => {
      setActiveDomainId(domainId);
      setOpeningDomainId(null);
      setActiveSection(domainId);
      document.getElementById('work')?.scrollIntoView();
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1700);
  };

  const handleSelectDomainFromNav = (domainId: DomainRoomData['id']) => {
    if (activeDomainId === domainId) {
      scrollToId('work');
      return;
    }
    if (activeDomainId) {
      setActiveDomainId(domainId);
      setActiveSection(domainId);
      scrollToId('work');
      return;
    }
    scrollToId('work');
    window.setTimeout(() => handleOpenDoor(domainId), 320);
  };

  const handleBackToDoors = () => {
    setActiveDomainId(null);
    setActiveSection('work');
    window.setTimeout(() => scrollToId('work'), 40);
  };

  const handleHireMe = () => {
    setContactFlowOpen(true);
    scrollToId('contact');
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeDomain = DOMAINS.find((d) => d.id === activeDomainId) ?? null;

  return (
    <div
      className="app-shell"
    >
      <Intro />

      <Navigation
        activeSection={activeSection}
        onNavigateSection={scrollToId}
        onSelectDomain={handleSelectDomainFromNav}
      />

      <HangingPullCord
        lampOn={lampOn}
        onToggleLamp={() => setLampOn((prev) => !prev)}
      />

      <main>
        <Hero
          onHireMe={handleHireMe}
          onSeeWork={() => scrollToId('work')}
          onOpenAbilityCard={() => setAbilityOpen(true)}
        />

        <section id="work">
          {activeDomain ? (
            <DomainRoom
              domain={activeDomain}
              onBackToDoors={handleBackToDoors}
              onSelectProject={setSelectedProject}
            />
          ) : (
            <DoorWall
              openingDomainId={openingDomainId}
              onOpenDoor={handleOpenDoor}
            />
          )}
        </section>

        <StoryTimeline />
        <Certifications />

        <ContactFlow
          flowOpen={contactFlowOpen}
          onToggleFlow={setContactFlowOpen}
          onSeeWork={() => scrollToId('work')}
        />
      </main>

      <Footer
        onSelectDomain={handleSelectDomainFromNav}
        onNavigateSection={scrollToId}
        onBackToTop={handleBackToTop}
      />

      <AbilityCardOverlay
        open={abilityOpen}
        onClose={() => setAbilityOpen(false)}
      />

      <ProjectDetail
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CookieConsent
        showBackToTop={showBackToTop}
        onBackToTop={handleBackToTop}
      />
    </div>
  );
}

export default App;
