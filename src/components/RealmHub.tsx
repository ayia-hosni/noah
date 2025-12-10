import { useState } from 'react';
import { cn } from '@/lib/utils';
import Portal from './Portal';
import ParticleBackground from './ParticleBackground';
import heroCharacter from '@/assets/hero-character.jpg';

interface RealmHubProps {
  onRealmSelect: (realm: 'human' | 'elven' | 'demon') => void;
}

const RealmHub = ({ onRealmSelect }: RealmHubProps) => {
  const [selectedRealm, setSelectedRealm] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handlePortalClick = (realm: 'human' | 'elven' | 'demon') => {
    setSelectedRealm(realm);
    setIsTransitioning(true);
    
    // Play transition animation then navigate
    setTimeout(() => {
      onRealmSelect(realm);
      setIsTransitioning(false);
      setSelectedRealm(null);
    }, 800);
  };

  return (
    <section 
      id="realm-hub" 
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background - Dark mystical scene */}
      <div className="absolute inset-0 bg-gradient-void" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(280_30%_15%_/_0.4)_0%,_transparent_60%)]" />
      
      {/* Particles */}
      <ParticleBackground count={30} type="magic" />
      
      {/* Hero Character in Center */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10">
        <div 
          className={cn(
            'w-32 h-48 md:w-40 md:h-56 rounded-lg overflow-hidden',
            'shadow-glow-purple transition-all duration-500',
            'border border-secondary/30',
            selectedRealm && 'animate-fade-in'
          )}
        >
          <img 
            src={heroCharacter} 
            alt="البطل" 
            className="w-full h-full object-cover object-top"
          />
        </div>
        {/* Character glow */}
        <div className="absolute -inset-4 bg-secondary/20 rounded-full blur-xl -z-10" />
      </div>
      
      {/* Title */}
      <div className="relative z-20 text-center mb-12">
        <h2 className="title-fantasy text-3xl md:text-5xl text-foreground mb-4">
          اختر عالمك
        </h2>
        <p className="text-muted-foreground font-arabic">
          انقر على البوابة لاستكشاف أسرار العالم
        </p>
      </div>
      
      {/* Portals Container */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-8 md:gap-16 px-4">
        {/* Human Realm Portal */}
        <Portal 
          realm="human"
          label="عالم البشر"
          onClick={() => handlePortalClick('human')}
        />
        
        {/* Elven Realm Portal */}
        <Portal 
          realm="elven"
          label="عالم الجان"
          onClick={() => handlePortalClick('elven')}
        />
        
        {/* Demon Realm Portal */}
        <Portal 
          realm="demon"
          label="أورفالم"
          onClick={() => handlePortalClick('demon')}
        />
      </div>
      
      {/* Transition Overlay */}
      {isTransitioning && (
        <div 
          className={cn(
            'fixed inset-0 z-50 flex items-center justify-center',
            'bg-black animate-fade-in',
            selectedRealm === 'demon' && 'bg-gradient-to-b from-black via-demon-fire/20 to-black',
            selectedRealm === 'elven' && 'bg-gradient-to-b from-black via-elven-glow/20 to-black',
            selectedRealm === 'human' && 'bg-gradient-to-b from-black via-human-smoke/20 to-black',
          )}
        >
          <div className="text-4xl animate-glow-pulse">
            {selectedRealm === 'demon' && '🔥'}
            {selectedRealm === 'elven' && '🌙'}
            {selectedRealm === 'human' && '🏛️'}
          </div>
        </div>
      )}
      
      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default RealmHub;
