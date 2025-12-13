import { useState, useEffect, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';
import ParticleBackground from './ParticleBackground';
import MagicalScrollBox from './MagicalScrollBox';
import TypewriterText from './TypewriterText';
import gateClosed from '@/assets/gate-closed.png';
import gateOpen from '@/assets/gate-open.png';
import demonGateClosed from '@/assets/demon-gate-closed.png';
import demonGateOpen from '@/assets/demon-gate-open.png';
import humanGateClosed from '@/assets/human-gate-closed.png';
import humanGateOpen from '@/assets/human-gate-open.png';

interface Portal {
  realm: string;
  x: number;
  y: number;
  icon: string;
  label: string;
}

const GatePortal = ({
  portal,
  onClick,
  closedImg,
  openImg
}: {
  portal: Portal;
  onClick: () => void;
  closedImg: string;
  openImg: string;
}) => {
  const [isGateOpen, setIsGateOpen] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsGateOpen(true);
    // Delay navigation slightly to show opening animation
    setTimeout(() => {
      onClick();
    }, 400);
  };

  return (
    <div
      className="absolute z-30 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group flex flex-col items-center gap-2 transition-transform duration-300 hover:scale-110"
      style={{ left: `${portal.x}%`, top: `${portal.y}%` }}
      onClick={handleClick}
      onMouseEnter={() => setIsGateOpen(true)}
      onMouseLeave={() => setIsGateOpen(false)}
    >
      <div className="relative w-24 h-24 md:w-32 md:h-32">
        <img
          src={closedImg}
          alt="Gate Closed"
          className={cn(
            "absolute inset-0 w-full h-full object-contain transition-opacity duration-300",
            isGateOpen ? "opacity-0" : "opacity-100"
          )}
          style={{
            filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.4))'
          }}
        />
        <img
          src={openImg}
          alt="Gate Open"
          className={cn(
            "absolute inset-0 w-full h-full object-contain transition-opacity duration-300",
            isGateOpen ? "opacity-100" : "opacity-0"
          )}
          style={{
            filter: 'drop-shadow(0 0 25px rgba(255, 215, 0, 0.8))'
          }}
        />
      </div>
      <span
        className={cn(
          "text-amber-400 font-arabic text-sm md:text-base font-bold transition-all duration-300 whitespace-nowrap mt-2",
          isGateOpen ? "text-amber-200 scale-105 drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]" : "drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
        )}
      >
        {portal.label}
      </span>
    </div>
  );
};

interface Realm3DSceneProps {
  realm: 'human' | 'elven' | 'demon';
  backgroundImage: string;
  title: string;
  description: string;
  onOpenMap: () => void;
  onPortalEnter: (realm: string) => void;
  isActive: boolean;
}

const Realm3DScene = ({
  realm,
  backgroundImage,
  title,
  description,
  onOpenMap,
  onPortalEnter,
  isActive
}: Realm3DSceneProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showText, setShowText] = useState(false);

  // Throttled mouse handler for better performance
  const throttledMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;

    setMousePosition({ x: x * 20, y: y * 20 });
  }, []);

  // 3D parallax effect on mouse move
  useEffect(() => {
    if (!isActive) return;

    let rafId: number;
    let lastTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastTime < 16) return; // Throttle to ~60fps
      lastTime = now;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => throttledMouseMove(e));
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Show text after a delay
    const timer = setTimeout(() => setShowText(true), 500);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
  }, [isActive, throttledMouseMove]);

  const realmConfig = {
    human: {
      variant: 'human' as const,
      particleType: 'dust' as const,
      gradient: 'from-human-smoke/80 via-transparent to-human-ash/60',
      portals: [
        { realm: 'elven', x: 15, y: 40, icon: '🌙', label: 'إلى عالم الجان' },
        { realm: 'demon', x: 85, y: 40, icon: '🔥', label: 'إلى أورفالم' },
      ],
      fogColor: 'bg-human-smoke/20',
    },
    elven: {
      variant: 'elven' as const,
      particleType: 'magic' as const,
      gradient: 'from-elven-mist/80 via-transparent to-elven-glow/40',
      portals: [
        { realm: 'human', x: 15, y: 40, icon: '🏛️', label: 'إلى عالم البشر' },
        { realm: 'demon', x: 85, y: 40, icon: '🔥', label: 'إلى أورفالم' },
      ],
      fogColor: 'bg-elven-mist/20',
    },
    demon: {
      variant: 'demon' as const,
      particleType: 'ember' as const,
      gradient: 'from-demon-fire/60 via-transparent to-demon-ember/40',
      portals: [
        { realm: 'human', x: 15, y: 40, icon: '🏛️', label: 'إلى عالم البشر' },
        { realm: 'elven', x: 85, y: 40, icon: '🌙', label: 'إلى عالم الجان' },
      ],
      fogColor: 'bg-demon-fire/10',
    },
  };

  const config = realmConfig[realm];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden perspective-1000"
      style={{ perspective: '1000px' }}
    >
      {/* 3D Background Layers */}
      <div
        className="absolute inset-0 transition-transform duration-100 ease-out"
        style={{
          transform: `translate3d(${mousePosition.x * -1.5}px, ${mousePosition.y * -1.5}px, -100px) scale(1.2)`,
          willChange: 'transform',
          backfaceVisibility: 'hidden',
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-125"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        />
      </div>

      {/* Middle Layer - Fog/Mist */}
      <div
        className={cn(
          'absolute inset-0 transition-transform duration-150 ease-out',
          config.fogColor
        )}
        style={{
          transform: `translate3d(${mousePosition.x * -0.5}px, ${mousePosition.y * -0.5}px, -50px)`,
          willChange: 'transform',
          backfaceVisibility: 'hidden',
        }}
      />

      {/* Gradient Overlay */}
      <div className={cn(
        'absolute inset-0 bg-gradient-to-b',
        config.gradient
      )} />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_hsl(260_40%_3%_/_0.8)_100%)]" />

      {/* Particles - Foreground */}
      <div
        className="absolute inset-0 transition-transform duration-200 ease-out"
        style={{
          transform: `translate3d(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px, 50px)`,
          willChange: 'transform',
          backfaceVisibility: 'hidden',
        }}
      >
        <ParticleBackground type={config.particleType} count={35} />
      </div>

      {/* Portal Markers */}
      {config.portals.map((portal) => {
        if (portal.realm === 'elven') {
          return (
            <GatePortal
              key={portal.realm}
              portal={portal}
              onClick={() => onPortalEnter(portal.realm)}
              closedImg={gateClosed}
              openImg={gateOpen}
            />
          );
        }
        if (portal.realm === 'demon') {
          return (
            <GatePortal
              key={portal.realm}
              portal={portal}
              onClick={() => onPortalEnter(portal.realm)}
              closedImg={demonGateClosed}
              openImg={demonGateOpen}
            />
          );
        }
        if (portal.realm === 'human') {
          return (
            <GatePortal
              key={portal.realm}
              portal={portal}
              onClick={() => onPortalEnter(portal.realm)}
              closedImg={humanGateClosed}
              openImg={humanGateOpen}
            />
          );
        }
        return (
          <button
            key={portal.realm}
            className={cn(
              'absolute z-20 transform -translate-x-1/2 -translate-y-1/2',
              'w-20 h-20 md:w-24 md:h-24 rounded-full',
              'flex flex-col items-center justify-center gap-1',
              'transition-all duration-300 cursor-pointer',
              'bg-black/30 backdrop-blur-sm border-2',
              'hover:scale-125 hover:bg-black/50',
              portal.realm === 'demon' && 'border-demon-fire/50 hover:border-demon-fire shadow-demon',
              portal.realm === 'elven' && 'border-elven-glow/50 hover:border-elven-glow shadow-elven',
              portal.realm === 'human' && 'border-human-ash/50 hover:border-human-ash shadow-human',
            )}
            style={{ left: `${portal.x}%`, top: `${portal.y}%` }}
            onClick={() => onPortalEnter(portal.realm)}
          >
            <span className="text-3xl">{portal.icon}</span>
            <span className="text-xs text-foreground/80 text-center px-1">{portal.label}</span>

            {/* Portal glow */}
            <div className={cn(
              'absolute inset-0 rounded-full animate-ping opacity-20',
              portal.realm === 'demon' && 'bg-demon-fire',
              portal.realm === 'elven' && 'bg-elven-glow',
              portal.realm === 'human' && 'bg-human-smoke',
            )} />
          </button>
        );
      })}

      {/* Story Text Box */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 w-full max-w-2xl px-4">
        {showText && (
          <MagicalScrollBox variant={config.variant} className="animate-fade-in-up">
            <h2 className={cn(
              'title-fantasy text-2xl md:text-3xl mb-4 text-center',
              realm === 'demon' && 'text-demon-fire',
              realm === 'elven' && 'text-elven-glow',
              realm === 'human' && 'text-human-ash',
            )}>
              {title}
            </h2>
            <p className="text-base md:text-lg text-foreground/90 leading-relaxed text-center font-arabic">
              <TypewriterText text={description} speed={30} />
            </p>
          </MagicalScrollBox>
        )}
      </div>

      {/* Map hint - Desktop only */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <div className="scroll-box px-4 py-2 animate-fade-in">
          <p className="text-sm text-muted-foreground text-center">
            اضغط <kbd className="px-1 bg-secondary/30 rounded mx-1">M</kbd> لفتح الخريطة
          </p>
        </div>
      </div>

    </section>
  );
};

export default Realm3DScene;
