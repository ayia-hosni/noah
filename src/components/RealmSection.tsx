import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import MagicalScrollBox from './MagicalScrollBox';
import TypewriterText from './TypewriterText';
import ParticleBackground from './ParticleBackground';

interface LoreIcon {
  id: string;
  symbol: string;
  x: number;
  y: number;
}

interface RealmSectionProps {
  id: string;
  realm: 'human' | 'elven' | 'demon';
  title: string;
  description: string;
  backgroundImage: string;
}

const RealmSection = ({ 
  id, 
  realm, 
  title, 
  description, 
  backgroundImage 
}: RealmSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeLore, setActiveLore] = useState<string | null>(null);

  const realmConfig = {
    human: {
      variant: 'human' as const,
      particleType: 'dust' as const,
      gradient: 'bg-gradient-human',
      loreIcons: [
        { id: 'h1', symbol: '⚔️', x: 20, y: 30 },
        { id: 'h2', symbol: '👑', x: 75, y: 45 },
        { id: 'h3', symbol: '💀', x: 40, y: 70 },
      ],
    },
    elven: {
      variant: 'elven' as const,
      particleType: 'magic' as const,
      gradient: 'bg-gradient-elven',
      loreIcons: [
        { id: 'e1', symbol: '🌿', x: 25, y: 35 },
        { id: 'e2', symbol: '✨', x: 70, y: 50 },
        { id: 'e3', symbol: '🏹', x: 45, y: 75 },
      ],
    },
    demon: {
      variant: 'demon' as const,
      particleType: 'ember' as const,
      gradient: 'bg-gradient-demon',
      loreIcons: [
        { id: 'd1', symbol: '🔥', x: 30, y: 40 },
        { id: 'd2', symbol: '⛓️', x: 65, y: 55 },
        { id: 'd3', symbol: '👁️', x: 50, y: 25 },
      ],
    },
  };

  const config = realmConfig[realm];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background */}
      <div 
        className={cn(
          'absolute inset-0 bg-cover bg-center bg-no-repeat',
          isVisible && 'animate-slow-zoom'
        )}
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          transformOrigin: 'center center',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className={cn(
        'absolute inset-0',
        config.gradient,
        'opacity-70'
      )} />
      
      {/* Smoke Layer */}
      <div className="absolute inset-0 bg-black/40 smoke-layer" />
      
      {/* Particles */}
      <ParticleBackground type={config.particleType} count={40} />
      
      {/* Lore Icons */}
      {config.loreIcons.map((icon) => (
        <button
          key={icon.id}
          onClick={() => setActiveLore(activeLore === icon.id ? null : icon.id)}
          className={cn(
            'absolute text-3xl md:text-4xl cursor-pointer z-20',
            'transition-all duration-300 hover:scale-125',
            'animate-float',
            realm === 'demon' && 'drop-shadow-[0_0_10px_hsl(10_90%_50%)]',
            realm === 'elven' && 'drop-shadow-[0_0_10px_hsl(180_70%_50%)]',
            realm === 'human' && 'drop-shadow-[0_0_8px_hsl(220_30%_50%)]',
          )}
          style={{ 
            left: `${icon.x}%`, 
            top: `${icon.y}%`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        >
          {icon.symbol}
        </button>
      ))}
      
      {/* Lore Popup */}
      {activeLore && (
        <div 
          className="absolute z-30 animate-fade-in-up"
          style={{ 
            left: '50%', 
            top: '20%',
            transform: 'translateX(-50%)',
          }}
        >
          <MagicalScrollBox variant={config.variant} className="max-w-sm">
            <p className="text-foreground/80 text-sm">
              محتوى السرد قريباً...
            </p>
            <button 
              onClick={() => setActiveLore(null)}
              className="mt-4 text-primary hover:text-primary-glow transition-colors text-sm"
            >
              إغلاق
            </button>
          </MagicalScrollBox>
        </div>
      )}
      
      {/* Main Content */}
      <div className={cn(
        'relative z-10 max-w-2xl mx-auto px-4',
        'opacity-0',
        isVisible && 'animate-fade-in-up'
      )}>
        <MagicalScrollBox variant={config.variant}>
          <h2 className={cn(
            'title-fantasy text-3xl md:text-4xl mb-6 text-center',
            realm === 'demon' && 'text-demon-fire',
            realm === 'elven' && 'text-elven-glow',
            realm === 'human' && 'text-human-ash',
          )}>
            {title}
          </h2>
          
          <p className="text-lg md:text-xl text-foreground/90 leading-relaxed text-center font-arabic">
            {isVisible ? (
              <TypewriterText text={description} speed={40} />
            ) : null}
          </p>
        </MagicalScrollBox>
      </div>
    </section>
  );
};

export default RealmSection;
