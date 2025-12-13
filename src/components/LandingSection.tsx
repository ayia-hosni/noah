import { useState, useEffect, useMemo, useCallback } from 'react';
import TypewriterText from './TypewriterText';
import heroBg from '@/assets/hero-bg.jpg';
import animatedGif from '@/assets/output-onlinegiftools.gif';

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
    ember: 'radial-gradient(circle, rgba(255, 60, 60, 0.9) 0%, rgba(255, 120, 50, 0.5) 50%, transparent 100%)',
    magic: 'radial-gradient(circle, rgba(180, 100, 255, 0.8) 0%, rgba(255, 20, 147, 0.4) 50%, transparent 100%)',
    dust: 'radial-gradient(circle, rgba(255, 255, 255, 0.6) 0%, rgba(200, 180, 255, 0.3) 50%, transparent 100%)',
  };

  const glows = {
    ember: '0 0 12px rgba(255, 80, 50, 0.8), 0 0 25px rgba(255, 50, 30, 0.4)',
    magic: '0 0 10px rgba(180, 100, 255, 0.7), 0 0 20px rgba(255, 20, 147, 0.4)',
    dust: '0 0 6px rgba(255, 255, 255, 0.5)',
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
        willChange: 'transform, opacity',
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
        color: index % 2 === 0 ? 'rgba(255, 20, 147, 0.7)' : 'rgba(180, 100, 255, 0.6)',
        textShadow: `0 0 10px ${index % 2 === 0 ? 'rgba(255, 20, 147, 0.8)' : 'rgba(180, 100, 255, 0.8)'}`,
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

  // Generate particles with different types
  const particles = useMemo(() =>
    Array.from({ length: 35 }, (_, i) => ({
      id: i,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 8,
      size: 2 + Math.random() * 6,
      left: Math.random() * 100,
      type: ['ember', 'magic', 'dust'][Math.floor(Math.random() * 3)] as 'ember' | 'magic' | 'dust',
    })),
    []);

  // Random lightning effect
  useEffect(() => {
    const triggerLightning = () => {
      setLightning(true);
      setTimeout(() => setLightning(false), 150);
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.7) triggerLightning();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Throttled mouse parallax effect
  const throttledMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({
      x: e.clientX / window.innerWidth,
      y: e.clientY / window.innerHeight,
    });
  }, []);

  // Mouse parallax effect with throttling
  useEffect(() => {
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
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[hsl(var(--void-black))]">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: `translate(${parallaxX * 0.3}px, ${parallaxY * 0.3}px) scale(1.1)`,
          transition: 'transform 0.3s ease-out',
          willChange: 'transform',
          backfaceVisibility: 'hidden',
        }}
      >
        <img
          src={heroBg}
          alt="Background"
          className="w-full h-full object-cover"
          style={{
            animation: 'slowZoom 40s ease-in-out infinite alternate',
            willChange: 'transform',
          }}
        />
        {/* Enhanced multi-layer overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(260_40%_3%/0.8)] via-[hsl(280_50%_8%/0.6)] to-[hsl(260_40%_3%/0.95)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,_hsl(280_60%_30%/0.2)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,_hsl(10_80%_40%/0.15)_0%,_transparent_50%)]" />
      </div>

      {/* Animated fog/mist layers */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, hsl(280 60% 40% / 0.25) 30%, hsl(280 60% 40% / 0.25) 70%, transparent 100%)',
            animation: 'fogDriftSlow 25s ease-in-out infinite',
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'linear-gradient(270deg, transparent 0%, hsl(340 80% 50% / 0.2) 40%, hsl(340 80% 50% / 0.2) 60%, transparent 100%)',
            animation: 'fogDriftSlow 30s ease-in-out infinite reverse',
            animationDelay: '-10s',
            willChange: 'transform',
            transform: 'translateZ(0)',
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

      {/* Floating particles system */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <FloatingParticle key={p.id} {...p} />
        ))}
      </div>

      {/* Lightning effect */}
      <Lightning active={lightning} />

      {/* Vignette with radial gradient for dramatic focus */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,_transparent_0%,_hsl(260_40%_3%/0.5)_60%,_hsl(260_40%_3%/0.9)_100%)] z-[3]" />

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
        {/* Animated Creature with enhanced magical effects */}
        <div className="relative w-72 h-72 md:w-[24rem] md:h-[24rem] lg:w-[30rem] lg:h-[30rem] mb-8">
          {/* Outer mystical ring */}
          <div
            className="absolute inset-[-25%] rounded-full"
            style={{
              border: '1px solid rgba(255, 20, 147, 0.15)',
              animation: 'rotateRing 30s linear infinite',
            }}
          />
          <div
            className="absolute inset-[-18%] rounded-full"
            style={{
              border: '1px dashed rgba(180, 100, 255, 0.2)',
              animation: 'rotateRing 25s linear infinite reverse',
            }}
          />

          {/* Pulsing energy field */}
          <div
            className="absolute inset-[-20%] rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, hsl(340 80% 50% / 0.35) 0%, hsl(280 60% 40% / 0.2) 40%, transparent 70%)',
              animation: 'energyPulse 4s ease-in-out infinite',
            }}
          />

          {/* Rotating conic gradient aura */}
          <div
            className="absolute inset-[-12%] rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0%, hsl(340 80% 50% / 0.25) 10%, transparent 20%, hsl(280 60% 50% / 0.2) 30%, transparent 40%, hsl(340 80% 50% / 0.25) 50%, transparent 60%, hsl(280 60% 50% / 0.2) 70%, transparent 80%, hsl(340 80% 50% / 0.25) 90%, transparent 100%)',
              animation: 'rotateAura 15s linear infinite',
              filter: 'blur(15px)',
            }}
          />

          {/* Inner glow ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, transparent 40%, hsl(340 80% 50% / 0.2) 55%, hsl(280 60% 50% / 0.15) 70%, transparent 85%)',
              animation: 'pulseGlow 3s ease-in-out infinite',
            }}
          />

          {/* Dark vignette center for depth */}
          <div
            className="absolute inset-[10%] rounded-full blur-xl"
            style={{
              background: 'radial-gradient(circle, hsl(260 40% 3% / 0.7) 0%, transparent 70%)',
            }}
          />

          {/* Floating runes around creature - Reduced from 8 to 6 */}
          {[...Array(6)].map((_, i) => (
            <FloatingRune key={i} index={i} />
          ))}

          {/* Creature image with blend mode */}
          <img
            src={animatedGif}
            alt="Dragon Animation"
            className="w-full h-full object-contain relative z-10"
            style={{
              filter: 'drop-shadow(0 0 25px hsl(340 80% 50% / 0.7)) drop-shadow(0 0 50px hsl(280 60% 50% / 0.6)) drop-shadow(0 0 80px hsl(260 40% 3%))',
              mixBlendMode: 'lighten',
            }}
          />

          {/* Orbiting particles - Reduced from 12 to 8 */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 md:w-1.5 md:h-1.5 rounded-full"
                style={{
                  background: i % 3 === 0 ? 'hsl(340 80% 60%)' : i % 3 === 1 ? 'hsl(280 60% 60%)' : 'hsl(45 80% 70%)',
                  left: `${50 + 38 * Math.cos((i * Math.PI * 2) / 8)}%`,
                  top: `${50 + 38 * Math.sin((i * Math.PI * 2) / 8)}%`,
                  boxShadow: `0 0 6px ${i % 3 === 0 ? 'hsl(340 80% 60%)' : i % 3 === 1 ? 'hsl(280 60% 60%)' : 'hsl(45 80% 70%)'}`,
                  animation: `orbitParticle ${8 + i * 0.4}s linear infinite`,
                  animationDelay: `${i * 0.25}s`,
                  willChange: 'transform',
                }}
              />
            ))}
          </div>
        </div>

        {/* Main Title */}
        <div className="mb-5 relative">
          {/* Title glow backdrop */}
          <div
            className="absolute inset-0 blur-2xl -z-10"
            style={{
              background: 'radial-gradient(ellipse at center, hsl(340 80% 50% / 0.2) 0%, transparent 70%)',
            }}
          />
          <h1
            className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-wide"
            style={{
              fontFamily: "'SC_REHAN', 'Amiri', serif",
              background: 'linear-gradient(180deg, hsl(0 0% 100%) 0%, hsl(280 30% 95%) 30%, hsl(340 50% 85%) 60%, hsl(280 40% 75%) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 15px hsl(0 0% 100% / 0.3)) drop-shadow(0 4px 20px hsl(260 40% 3%))',
              letterSpacing: '0.06em',
              animation: 'titleGlow 5s ease-in-out infinite',
            }}
          >
            ابن عالمين
          </h1>
        </div>

        {/* Subtitle with typewriter */}
        <div className="mb-10 relative">
          <p
            className="text-xl md:text-2xl lg:text-3xl font-semibold"
            style={{
              fontFamily: "'SC_REHAN', 'Amiri', serif",
              color: 'hsl(340 80% 65%)',
              letterSpacing: '0.15em',
              textShadow: '0 0 20px hsl(340 80% 50% / 0.7), 0 0 40px hsl(280 60% 50% / 0.5), 0 2px 10px hsl(260 40% 3%)',
              animation: 'subtitlePulse 4s ease-in-out infinite',
            }}
          >
            <TypewriterText
              text="✦ أسطورة العهد والنار ✦"
              speed={70}
              onComplete={() => setShowButton(true)}
            />
          </p>
        </div>

        {/* Novel badge */}
        <div className="absolute top-6 right-6 md:right-12 lg:right-16">
          <div
            className="px-4 py-2 md:px-5 md:py-2.5 rounded-full backdrop-blur-md"
            style={{
              fontFamily: "'SC_REHAN', 'Amiri', serif",
              color: 'hsl(340 80% 70%)',
              border: '1px solid hsl(340 80% 50% / 0.5)',
              background: 'linear-gradient(135deg, hsl(260 40% 8% / 0.8) 0%, hsl(280 30% 12% / 0.8) 100%)',
              textShadow: '0 0 12px hsl(340 80% 50% / 0.8)',
              boxShadow: '0 0 20px hsl(340 80% 50% / 0.3), inset 0 0 15px hsl(280 60% 50% / 0.1)',
              fontSize: '1.1rem',
              animation: 'badgePulse 4s ease-in-out infinite',
            }}
          >
            رواية
          </div>
        </div>

        {/* Enter Button with enhanced effects */}
        <div className={`transition-all duration-1000 ease-out ${showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}>
          <button
            onClick={onEnter}
            className="group relative px-10 py-4 md:px-14 md:py-5 text-xl md:text-2xl font-bold rounded-xl overflow-hidden cursor-pointer"
            style={{
              fontFamily: "'SC_REHAN', 'Amiri', serif",
              background: 'linear-gradient(135deg, hsl(280 40% 12%) 0%, hsl(320 50% 18%) 40%, hsl(340 60% 22%) 100%)',
              border: '1px solid hsl(340 80% 50% / 0.6)',
              color: 'hsl(0 0% 100%)',
              textShadow: '0 0 12px hsl(340 80% 50% / 0.8)',
              boxShadow: '0 0 25px hsl(340 80% 50% / 0.4), 0 0 50px hsl(280 60% 50% / 0.2), inset 0 0 25px hsl(340 80% 50% / 0.1)',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 40px hsl(340 80% 50% / 0.6), 0 0 80px hsl(280 60% 50% / 0.4), inset 0 0 35px hsl(340 80% 50% / 0.2)';
              e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
              e.currentTarget.style.borderColor = 'hsl(340 80% 60% / 0.8)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 0 25px hsl(340 80% 50% / 0.4), 0 0 50px hsl(280 60% 50% / 0.2), inset 0 0 25px hsl(340 80% 50% / 0.1)';
              e.currentTarget.style.transform = 'scale(1) translateY(0)';
              e.currentTarget.style.borderColor = 'hsl(340 80% 50% / 0.6)';
            }}
          >
            {/* Shimmer effect */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, hsl(0 0% 100% / 0.1) 50%, transparent 100%)',
                animation: 'shimmer 2s ease-in-out infinite',
              }}
            />
            {/* Button glow on hover */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'radial-gradient(circle at center, hsl(340 80% 50% / 0.2) 0%, transparent 70%)',
              }}
            />
            <span className="relative z-10">نبذة الكتاب ✦</span>
          </button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[hsl(260_40%_3%)] via-[hsl(260_40%_3%/0.7)] to-transparent z-[4]" />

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
            filter: drop-shadow(0 0 25px hsl(0 0% 100% / 0.5)) drop-shadow(0 0 40px hsl(340 80% 50% / 0.3)) drop-shadow(0 4px 20px hsl(260 40% 3%)); 
          }
        }
        @keyframes subtitlePulse {
          0%, 100% { 
            text-shadow: 0 0 20px hsl(340 80% 50% / 0.7), 0 0 40px hsl(280 60% 50% / 0.5), 0 2px 10px hsl(260 40% 3%);
          }
          50% { 
            text-shadow: 0 0 30px hsl(340 80% 50% / 1), 0 0 60px hsl(280 60% 50% / 0.7), 0 0 80px hsl(340 80% 50% / 0.4), 0 2px 10px hsl(260 40% 3%);
          }
        }
        @keyframes fogDriftSlow {
          0% { transform: translateX(-25%) skewX(-3deg); }
          50% { transform: translateX(25%) skewX(3deg); }
          100% { transform: translateX(-25%) skewX(-3deg); }
        }
        @keyframes badgePulse {
          0%, 100% { 
            box-shadow: 0 0 20px hsl(340 80% 50% / 0.3), inset 0 0 15px hsl(280 60% 50% / 0.1);
            transform: scale(1);
          }
          50% { 
            box-shadow: 0 0 30px hsl(340 80% 50% / 0.5), inset 0 0 20px hsl(280 60% 50% / 0.2);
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
