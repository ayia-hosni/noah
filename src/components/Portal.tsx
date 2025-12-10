import { useState } from 'react';
import { cn } from '@/lib/utils';

interface PortalProps {
  realm: 'human' | 'elven' | 'demon';
  label: string;
  onClick: () => void;
}

const Portal = ({ realm, label, onClick }: PortalProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const realmConfig = {
    human: {
      bgGradient: 'from-human-smoke/80 to-human-ash/60',
      glowColor: 'shadow-human',
      hoverEffect: 'hover:shadow-[0_0_80px_hsl(220_30%_50%/0.6)]',
      icon: '🏛️',
      portalClass: 'portal-human',
    },
    elven: {
      bgGradient: 'from-elven-mist/80 to-elven-glow/40',
      glowColor: 'shadow-elven',
      hoverEffect: 'hover:shadow-[0_0_80px_hsl(180_70%_50%/0.6)]',
      icon: '🌙',
      portalClass: 'portal-elven',
    },
    demon: {
      bgGradient: 'from-demon-fire/60 to-demon-ember/40',
      glowColor: 'shadow-demon',
      hoverEffect: 'hover:shadow-[0_0_80px_hsl(10_90%_50%/0.7)]',
      icon: '🔥',
      portalClass: 'portal-demon',
    },
  };

  const config = realmConfig[realm];

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'portal-glow relative w-32 h-32 md:w-40 md:h-40 rounded-full',
        'flex flex-col items-center justify-center gap-2',
        'transition-all duration-500 cursor-pointer',
        'bg-gradient-to-br border border-secondary/30',
        config.bgGradient,
        config.glowColor,
        config.hoverEffect,
        config.portalClass,
        isHovered && 'animate-shake scale-110'
      )}
    >
      {/* Inner glow ring */}
      <div className={cn(
        'absolute inset-2 rounded-full border-2 transition-all duration-500',
        realm === 'demon' && 'border-demon-fire/50',
        realm === 'elven' && 'border-elven-glow/50',
        realm === 'human' && 'border-human-ash/50',
        isHovered && 'border-opacity-100 scale-105'
      )} />
      
      {/* Portal center */}
      <div className={cn(
        'absolute inset-4 rounded-full transition-all duration-500',
        'bg-gradient-radial from-transparent to-black/60',
        isHovered && 'animate-glow-pulse'
      )} />
      
      {/* Icon */}
      <span className="text-4xl z-10 drop-shadow-lg">
        {config.icon}
      </span>
      
      {/* Label */}
      <span className={cn(
        'text-sm md:text-base font-bold z-10 text-foreground/90',
        'transition-all duration-300',
        isHovered && 'scale-110'
      )}>
        {label}
      </span>

      {/* Particles on hover */}
      {isHovered && realm === 'demon' && (
        <div className="absolute inset-0 overflow-hidden rounded-full">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-demon-ember rounded-full animate-ember-rise"
              style={{
                left: `${20 + Math.random() * 60}%`,
                bottom: '0',
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      )}

      {isHovered && realm === 'elven' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-elven-glow text-xs animate-rune-glow font-fantasy">
            ᚠᚢᚦᚨᚱᚲ
          </div>
        </div>
      )}
    </button>
  );
};

export default Portal;
