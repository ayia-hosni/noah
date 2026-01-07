import { useState, useEffect, useMemo, useCallback } from 'react';
import TypewriterText from './TypewriterText';

interface LandingSectionProps {
  onEnter: () => void;
}

// Enhanced floating particle with trails
const FloatingParticle = ({ delay, duration, size, left, type }: {
  delay: number;
  duration: number;
  size: number;
  left: number;
  type: 'ember' | 'magic' | 'dust';
}) => {
  const colors = {
    ember: 'radial-gradient(circle, rgba(139, 0, 0, 0.9) 0%, rgba(255, 0, 0, 0.5) 50%, transparent 100%)', // Blood Red
    magic: 'radial-gradient(circle, rgba(220, 20, 60, 0.8) 0%, rgba(178, 34, 34, 0.4) 50%, transparent 100%)', // Crimson
    dust: 'radial-gradient(circle, rgba(205, 92, 92, 0.6) 0%, rgba(128, 0, 0, 0.3) 50%, transparent 100%)', // Indian Red
  };

  const glows = {
    ember: '0 0 12px rgba(139, 0, 0, 0.8), 0 0 25px rgba(255, 0, 0, 0.4)',
    magic: '0 0 10px rgba(220, 20, 60, 0.7), 0 0 20px rgba(178, 34, 34, 0.4)',
    dust: '0 0 6px rgba(205, 92, 92, 0.5)',
  };

  return (
    <div
      className="absolute rounded-full opacity-0"
      style={{
        width: size,
        height: size,
        left: `${left}%`,
        bottom: '-5%',
        background: colors[type],
        animation: `floatUp ${duration}s ease-out ${delay}s infinite`,
        boxShadow: glows[type],
        // removed will-change
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
      }}
    />
  );
};

// Lightning effect component
const Lightning = ({ active }: { active: boolean }) => {
  if (!active) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-[5]">
      <div
        className="absolute inset-0 bg-white/5"
        style={{ animation: 'lightningFlash 0.15s ease-out' }}
      />
    </div>
  );
};

// Mystical rune floating around
const FloatingRune = ({ index }: { index: number }) => {
  const runes = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ'];
  const angle = (index * 360) / 8;
  const radius = 42 + (index % 3) * 5;

  return (
    <div
      className="absolute text-xs md:text-sm font-bold"
      style={{
        left: `${50 + radius * Math.cos((angle * Math.PI) / 180)}%`,
        top: `${50 + radius * Math.sin((angle * Math.PI) / 180)}%`,
        color: 'rgba(255, 215, 0, 0.8)',
        textShadow: '0 0 10px rgba(255, 215, 0, 0.8)',
        animation: `runeOrbit ${15 + index * 2}s linear infinite, runeGlow 2s ease-in-out infinite`,
        animationDelay: `${index * 0.5}s`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {runes[index]}
    </div>
  );
};

const LandingSection = ({ onEnter }: LandingSectionProps) => {
  const [showButton, setShowButton] = useState(false);
  const [lightning, setLightning] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isMobile, setIsMobile] = useState(false);

  // Dynamic image loading - prevents heavy images from being in initial bundle
  const [images, setImages] = useState<{ heroBg: string; animatedGif: string }>({
    heroBg: '',
    animatedGif: ''
  });

  // Load images dynamically after mount
  useEffect(() => {
    Promise.all([
      import('@/assets/hero-bg.jpg'),
      import('@/assets/output-onlinegiftools.png')
    ]).then(([bg, gif]) => {
      setImages({
        heroBg: bg.default,
        animatedGif: gif.default
      });
    });
  }, []);

  // Safe mobile detection inside useEffect
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Generate particles - only on desktop
  const particles = useMemo(() => {
    if (isMobile) return [];
    return Array.from({ length: 35 }, (_, i) => ({
      id: i,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 8,
      size: 2 + Math.random() * 6,
      left: Math.random() * 100,
      type: ['ember', 'magic', 'dust'][Math.floor(Math.random() * 3)] as 'ember' | 'magic' | 'dust',
    }));
  }, [isMobile]);

  // Random lightning effect
  useEffect(() => {
    // Skip lightning on mobile entirely
    if (isMobile) return;

    const triggerLightning = () => {
      setLightning(true);
      setTimeout(() => setLightning(false), 150);
    };

    const interval = setInterval(() => {
      const chance = 0.7;
      if (Math.random() > chance) triggerLightning();
    }, 5000);

    return () => clearInterval(interval);
  }, [isMobile]);

  // Throttled mouse parallax effect
  const throttledMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({
      x: e.clientX / window.innerWidth,
      y: e.clientY / window.innerHeight,
    });
  }, []);

  // Mouse parallax effect with throttling - Disabled on mobile
  useEffect(() => {
    if (isMobile) return; // Disable parallax on mobile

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
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [throttledMouseMove]);

  const parallaxX = (mousePos.x - 0.5) * 20;
  const parallaxY = (mousePos.y - 0.5) * 20;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[hsl(0_0%_30%)]">
      {/* Background Image with Parallax - Simplified for Mobile */}
      <div
        className="absolute inset-0 z-0"
        style={isMobile ? {} : {
          transform: `translate(${parallaxX * 0.3}px, ${parallaxY * 0.3}px) scale(1.1)`,
          transition: 'transform 0.3s ease-out',
          backfaceVisibility: 'hidden',
        }}
      >
        <img
          src={images.heroBg}
          alt="Background"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
          style={isMobile ? {} : {
            animation: 'slowZoom 40s ease-in-out infinite alternate',
          }}
        />
        {/* Background cleared as requested */}
      </div>

      {/* Animated fog/mist layers - REMOVED ON MOBILE */}
      {!isMobile && (
        <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, hsl(280 60% 40% / 0.25) 30%, hsl(280 60% 40% / 0.25) 70%, transparent 100%)',
              animation: 'fogDriftSlow 25s ease-in-out infinite',
              transform: 'translateZ(0)',
              // removed will-change
            }}
          />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: 'linear-gradient(270deg, transparent 0%, hsl(340 80% 50% / 0.2) 40%, hsl(340 80% 50% / 0.2) 60%, transparent 100%)',
              animation: 'fogDriftSlow 30s ease-in-out infinite reverse',
              animationDelay: '-10s',
              transform: 'translateZ(0)',
              // removed will-change
            }}
          />
          {/* Low ground fog */}
          <div
            className="absolute bottom-0 left-0 right-0 h-1/3 opacity-40"
            style={{
              background: 'linear-gradient(to top, hsl(260 30% 5% / 0.9) 0%, transparent 100%)',
            }}
          />
        </div>
      )}

      {/* Floating particles system - REMOVED ON MOBILE */}
      {!isMobile && (
        <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
          {particles.map((p) => (
            <FloatingParticle key={p.id} {...p} />
          ))}
        </div>
      )}

      {/* Lightning effect - Component handles its own mobile check, but we can safely render */}
      <Lightning active={lightning} />

      {/* Vignette with radial gradient - REMOVED ON MOBILE if heavy, but simple gradient might be okay. Let's keep a simple overlay for readability if needed, or remove for perf */}
      {!isMobile ? (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,_transparent_0%,_hsl(0_0%_60%/0.2)_60%,_hsl(0_0%_10%/0.6)_100%)] pointer-events-none z-[3]" />
      ) : (
        // Simple dark overlay for text readability on mobile without complex gradient composition
        <div className="absolute inset-0 bg-black/30 pointer-events-none z-[3]" />
      )}

      {/* Scanline overlay for cinematic feel */}
      <div
        className="absolute inset-0 z-[6] pointer-events-none opacity-[0.03]"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
        }}
      />

      {/* Content Container with parallax */}
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto"
        style={{
          transform: `translate(${parallaxX * 0.1}px, ${parallaxY * 0.1}px)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        {/* Novel badge - Moved above logo */}
        <div className="relative z-20 mb-[-2rem] md:mb-[-4rem]"> {/* Negative margin to overlap slightly or just sit tight */}
          <div
            className="px-4 py-2 md:px-5 md:py-2.5 rounded-full backdrop-blur-md"
            style={{
              fontFamily: "'SC_REHAN', 'Amiri', serif",
              color: '#ffffff',
              border: '1px solid hsl(0 80% 60% / 0.5)',
              background: 'linear-gradient(135deg, hsl(0 80% 50%) 0%, hsl(10 80% 40%) 100%)', // Red
              textShadow: isMobile ? 'none' : '0 0 12px hsl(0 80% 50% / 0.8)',
              boxShadow: '0 0 20px hsl(0 80% 50% / 0.3), inset 0 0 15px hsl(0 60% 50% / 0.1)',
              fontSize: '1.1rem',
              animation: 'badgePulse 4s ease-in-out infinite',
            }}
          >
            رواية
          </div>
        </div>

        {/* Animated Creature with enhanced magical effects */}
        <div className="relative w-72 h-72 md:w-[24rem] md:h-[24rem] lg:w-[30rem] lg:h-[30rem] mb-8">
          {/* Outer mystical ring - Gold */}
          <div
            className="absolute inset-[-25%] rounded-full"
            style={{
              border: '1px solid rgba(255, 215, 0, 0.3)',
              animation: 'rotateRing 30s linear infinite',
            }}
          />
          <div
            className="absolute inset-[-18%] rounded-full"
            style={{
              border: '1px dashed rgba(255, 215, 0, 0.4)',
              animation: 'rotateRing 25s linear infinite reverse',
            }}
          />

          {/* Cleared background effects as requested - removed pulsing energy, aura, and inner glow */}

          {/* Floating runes removed as requested */}

          {/* Creature image with blend mode - Removed drop shadows */}
          <img
            src={images.animatedGif}
            alt="Dragon Animation"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain relative z-10"
            style={{
              // Removed extensive drop shadows to make it "clear"
              filter: isMobile ? 'none' : 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.2))',
              mixBlendMode: 'normal',
            }}
          />

          {/* Orbiting particles removed as requested */}
        </div>

        {/* Main Title */}

        {/* Subtitle with typewriter */}
        <div className="mb-10 relative">
          <p
            className="text-xl md:text-2xl lg:text-3xl font-semibold"
            style={{
              fontFamily: "'Deco Type Thuluth', 'Amiri', serif",
              color: '#000000ff', // Changed to Black as requested
              letterSpacing: '0.01em',
              // Removed colored shadows to keep it clean, added white glow for readability against any dark spots
              textShadow: isMobile ? 'none' : '0 0 15px rgba(255, 255, 255, 0.4)',
              animation: 'subtitlePulse 4s ease-in-out infinite',
            }}
          >
            <TypewriterText
              text="✦ فلما ساء كل شيء و كَفَر ظهر نوح ✦"
              speed={70}
              onComplete={() => setShowButton(true)}
            />
          </p>
        </div>



        {/* Enter Button with enhanced effects */}
        <div className={`transition-all duration-1000 ease-out ${showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}>
          <button
            onClick={onEnter}
            className="group relative px-10 py-4 md:px-14 md:py-5 text-xl md:text-2xl font-bold rounded-xl overflow-hidden cursor-pointer"
            style={{
              fontFamily: "'SC_REHAN', 'Amiri', serif",
              background: 'linear-gradient(135deg, hsl(45 90% 50%) 0%, hsl(40 80% 45%) 100%)', // Golden
              border: '1px solid hsl(45 90% 60% / 0.6)',
              color: '#ffffff', // White text as requested
              textShadow: isMobile ? 'none' : '0 0 3px rgba(0,0,0,0.5)',
              boxShadow: '0 0 25px hsl(45 90% 50% / 0.4), 0 0 50px hsl(45 60% 50% / 0.2), inset 0 0 25px hsl(45 90% 50% / 0.1)',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 40px hsl(45 90% 50% / 0.6), 0 0 80px hsl(45 60% 50% / 0.4), inset 0 0 35px hsl(45 90% 50% / 0.2)';
              e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
              e.currentTarget.style.borderColor = 'hsl(45 90% 60% / 0.8)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 0 25px hsl(45 90% 50% / 0.4), 0 0 50px hsl(45 60% 50% / 0.2), inset 0 0 25px hsl(45 90% 50% / 0.1)';
              e.currentTarget.style.transform = 'scale(1) translateY(0)';
              e.currentTarget.style.borderColor = 'hsl(45 90% 50% / 0.6)';
            }}
          >
            {/* Shimmer effect */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%)',
                animation: 'shimmer 2s ease-in-out infinite',
              }}
            />
            {/* Button glow on hover */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'radial-gradient(circle at center, hsl(45 90% 50% / 0.2) 0%, transparent 70%)',
              }}
            />
            <span className="relative z-10">✦نبذة الكتاب ✦</span>
          </button>
        </div>
      </div>

      {/* Bottom gradient fade - Grey */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[hsl(0_0%_30%)] via-[hsl(0_0%_30%/0.7)] to-transparent z-[4]" />

      {/* CSS Animations */}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
          5% { opacity: 0.9; }
          80% { opacity: 0.4; }
          100% { transform: translateY(-110vh) translateX(${Math.random() > 0.5 ? '' : '-'}${10 + Math.random() * 20}px) scale(0.2); opacity: 0; }
        }
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
        @keyframes energyPulse {
          0%, 100% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.08); opacity: 0.75; }
        }
        @keyframes rotateAura {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes rotateRing {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes runeOrbit {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes runeGlow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes orbitParticle {
          0% { transform: rotate(0deg) translateX(4px) rotate(0deg); opacity: 0.7; }
          50% { opacity: 1; }
          100% { transform: rotate(360deg) translateX(4px) rotate(-360deg); opacity: 0.7; }
        }
        @keyframes titleGlow {
          0%, 100% { 
            filter: drop-shadow(0 0 15px hsl(0 0% 100% / 0.3)) drop-shadow(0 4px 20px hsl(260 40% 3%)); 
          }
          50% { 
            filter: drop-shadow(0 0 25px hsl(0 0% 100% / 0.5)) drop-shadow(0 0 40px hsl(45 90% 50% / 0.3)) drop-shadow(0 4px 20px hsl(260 40% 3%)); 
          }
        }
        @keyframes subtitlePulse {
          0%, 100% { 
            text-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
          }
          50% { 
            text-shadow: 0 0 25px rgba(255, 255, 255, 0.6), 0 0 10px rgba(255, 215, 0, 0.3);
          }
        }
        @keyframes fogDriftSlow {
          0% { transform: translateX(-25%) skewX(-3deg); }
          50% { transform: translateX(25%) skewX(3deg); }
          100% { transform: translateX(-25%) skewX(-3deg); }
        }
        @keyframes badgePulse {
          0%, 100% { 
            box-shadow: 0 0 20px hsl(0 80% 50% / 0.3), inset 0 0 15px hsl(0 60% 50% / 0.1);
            transform: scale(1);
          }
          50% { 
            box-shadow: 0 0 30px hsl(0 80% 50% / 0.5), inset 0 0 20px hsl(0 60% 50% / 0.2);
            transform: scale(1.03);
          }
        }
        @keyframes slowZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
        @keyframes lightningFlash {
          0% { opacity: 0.3; }
          50% { opacity: 0.15; }
          100% { opacity: 0; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default LandingSection;
