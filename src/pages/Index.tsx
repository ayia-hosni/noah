import { useRef, useEffect, useState } from 'react';
import LandingSection from '@/components/LandingSection';
import RealmHub from '@/components/RealmHub';
import RealmSection from '@/components/RealmSection';
import FateQuestion from '@/components/FateQuestion';

// Import realm images
import realmHuman from '@/assets/realm-human.png';
import realmElven from '@/assets/realm-elven.png';
import realmDemon from '@/assets/realm-demon.png';

const Index = () => {
  const [currentSection, setCurrentSection] = useState<string>('landing');
  const realmHubRef = useRef<HTMLDivElement>(null);
  const humanRealmRef = useRef<HTMLDivElement>(null);
  const elvenRealmRef = useRef<HTMLDivElement>(null);
  const demonRealmRef = useRef<HTMLDivElement>(null);
  const fateRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnterWorld = () => {
    scrollToSection(realmHubRef);
    setCurrentSection('hub');
  };

  const handleRealmSelect = (realm: 'human' | 'elven' | 'demon') => {
    switch (realm) {
      case 'human':
        scrollToSection(humanRealmRef);
        break;
      case 'elven':
        scrollToSection(elvenRealmRef);
        break;
      case 'demon':
        scrollToSection(demonRealmRef);
        break;
    }
  };

  const handleBackToRealms = () => {
    scrollToSection(realmHubRef);
  };

  // Handle escape key to close popups
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        scrollToSection(realmHubRef);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <main className="relative">
      {/* Page 1 - Landing Cinematic */}
      <LandingSection onEnter={handleEnterWorld} />
      
      {/* Page 2 - Interactive Realm Hub */}
      <div ref={realmHubRef}>
        <RealmHub onRealmSelect={handleRealmSelect} />
      </div>
      
      {/* Page 3 - Realm Story Sections */}
      <div ref={humanRealmRef}>
        <RealmSection
          id="realm-human"
          realm="human"
          title="عالم البشر"
          description="عالم البشر، غارق في أطماعه وصراعاته التي لا تنتهي. الفساد ينتشر كالسم في عروق الممالك، والحروب تلتهم كل من يجرؤ على الحلم بالسلام."
          backgroundImage={realmHuman}
        />
      </div>
      
      <div ref={elvenRealmRef}>
        <RealmSection
          id="realm-elven"
          realm="elven"
          title="عالم الجان"
          description="عالم الجان… أسير ماضيه الممزق ودماء أسلافه التي لم تجف بعد. أشباح الموتى تتجول بين الأطلال، والشرف القديم يتحول إلى عبء ثقيل."
          backgroundImage={realmElven}
        />
      </div>
      
      <div ref={demonRealmRef}>
        <RealmSection
          id="realm-demon"
          realm="demon"
          title="أورفالم"
          description="أورفالم، حيث الشياطين لا تعرف سوى الكراهية والفوضى. النار والدمار هما اللغة الوحيدة، والظلام يبتلع كل بصيص أمل."
          backgroundImage={realmDemon}
        />
      </div>
      
      {/* Page 4 - The Fate Question */}
      <div ref={fateRef}>
        <FateQuestion onBackToRealms={handleBackToRealms} />
      </div>
      
      {/* Scroll Indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 opacity-50 hover:opacity-100 transition-opacity">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs font-arabic">مرر للتنقل</span>
          <div className="w-6 h-10 border-2 border-muted-foreground/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-muted-foreground/50 rounded-full mt-2 animate-float" />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Index;
