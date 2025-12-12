import { useState, useEffect } from 'react';
import TypewriterText from './TypewriterText';
import heroBg from '@/assets/hero-bg.jpg';
import animatedGif from '@/assets/output-onlinegiftools.gif';

interface LandingSectionProps {
  onEnter: () => void;
}

// Floating particle component
const FloatingParticle = ({ delay, duration, size, left }: { delay: number; duration: number; size: number; left: number }) => (
  <div
    className="absolute rounded-full opacity-0"
    style={{
      width: size,
      height: size,
      left: `${left}%`,
      bottom: '-10%',
      background: `radial-gradient(circle, rgba(255, 20, 147, 0.8) 0%, rgba(138, 43, 226, 0.4) 50%, transparent 100%)`,
      animation: `floatUp ${duration}s ease-in-out ${delay}s infinite`,
      boxShadow: '0 0 10px rgba(255, 20, 147, 0.6)',
    }}
  />
);

const LandingSection = ({ onEnter }: LandingSectionProps) => {
  const [showButton, setShowButton] = useState(false);
  const [particles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 6,
      size: 4 + Math.random() * 8,
      left: Math.random() * 100,
    }))
  );

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Background"
          className="w-full h-full object-cover"
          style={{ animation: 'slowZoom 30s ease-in-out infinite alternate' }}
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-purple-950/50 to-black/90" />
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-purple-900/20 to-black/60" />
      </div>

      {/* Animated fog layers */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(138, 43, 226, 0.3), transparent)',
            animation: 'fogDrift 15s ease-in-out infinite',
          }}
        />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            background: 'linear-gradient(270deg, transparent, rgba(255, 20, 147, 0.2), transparent)',
            animation: 'fogDrift 20s ease-in-out infinite reverse',
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <FloatingParticle key={p.id} {...p} />
        ))}
      </div>

      {/* Vignette for focus */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_rgba(0,0,0,0.8)_100%)] z-[3]" />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">

        {/* Animated Creature with enhanced effects */}
        <div className="relative w-80 h-80 md:w-[26rem] md:h-[26rem] lg:w-[32rem] lg:h-[32rem] mb-10">
          {/* Pulsing energy field */}
          <div
            className="absolute inset-[-20%] rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(255, 20, 147, 0.4) 0%, rgba(138, 43, 226, 0.2) 40%, transparent 70%)',
              animation: 'energyPulse 4s ease-in-out infinite',
            }}
          />
          {/* Rotating outer aura */}
          <div
            className="absolute inset-[-10%] rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, transparent, rgba(255, 20, 147, 0.3), transparent, rgba(138, 43, 226, 0.3), transparent)',
              animation: 'rotateAura 12s linear infinite',
              filter: 'blur(20px)',
            }}
          />
          {/* Inner glow ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, transparent 45%, rgba(255, 20, 147, 0.25) 55%, rgba(138, 43, 226, 0.15) 70%, transparent 85%)',
              animation: 'pulseGlow 3s ease-in-out infinite',
            }}
          />
          {/* Dark center blend */}
          <div
            className="absolute inset-[15%] rounded-full blur-xl"
            style={{
              background: 'radial-gradient(circle, rgba(0,0,0,0.6) 0%, transparent 70%)',
            }}
          />
          {/* Creature image with blend mode to remove white edges */}
          <img
            src={animatedGif}
            alt="Dragon Animation"
            className="w-full h-full object-contain relative z-10"
            style={{
              filter: 'drop-shadow(0 0 30px rgba(255, 20, 147, 0.8)) drop-shadow(0 0 60px rgba(138, 43, 226, 0.7)) drop-shadow(0 0 100px rgba(0, 0, 0, 0.9))',
              mixBlendMode: 'lighten',
            }}
          />
          {/* Ember particles around creature */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{
                  background: i % 2 === 0 ? '#ff1493' : '#8a2be2',
                  left: `${50 + 35 * Math.cos((i * Math.PI * 2) / 8)}%`,
                  top: `${50 + 35 * Math.sin((i * Math.PI * 2) / 8)}%`,
                  boxShadow: `0 0 8px ${i % 2 === 0 ? 'rgba(255, 20, 147, 0.8)' : 'rgba(138, 43, 226, 0.8)'}`,
                  animation: `orbitParticle ${6 + i * 0.5}s linear infinite`,
                  animationDelay: `${i * 0.3}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Main Title - "ابن عالمين" */}
        <div className="mb-6">
          <h1
            className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-wide"
            style={{
              fontFamily: "'SC_REHAN', 'Amiri', serif",
              background: 'linear-gradient(180deg, #ffffff 0%, #f0e6ff 40%, #e6b3ff 70%, #d8bfd8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.4)) drop-shadow(0 6px 25px rgba(0, 0, 0, 0.9))',
              letterSpacing: '0.08em',
              animation: 'titleGlow 4s ease-in-out infinite',
            }}
          >
            ابن عالمين
          </h1>
        </div>

        {/* Subtitle - "أسطورة العهد والنار" */}
        <div className="mb-12">
          <p
            className="text-2xl md:text-3xl lg:text-4xl font-semibold"
            style={{
              fontFamily: "'SC_REHAN', 'Amiri', serif",
              color: '#ff1493',
              letterSpacing: '0.18em',
              animation: 'subtitleGlow 3s ease-in-out infinite',
            }}
          >
            <TypewriterText
              text="✦ أسطورة العهد والنار ✦"
              speed={70}
              onComplete={() => setShowButton(true)}
            />
          </p>
        </div>

        {/* Decorative Text - "رواية" */}
        <div className="absolute top-8 right-8 md:right-16">
          <div
            className="px-5 py-2.5 rounded-full border-2 backdrop-blur-sm"
            style={{
              fontFamily: "'SC_REHAN', 'Amiri', serif",
              color: '#ff1493',
              borderColor: 'rgba(255, 20, 147, 0.7)',
              background: 'rgba(0, 0, 0, 0.3)',
              textShadow: '0 0 15px rgba(255, 20, 147, 0.8)',
              boxShadow: '0 0 25px rgba(255, 20, 147, 0.5), inset 0 0 20px rgba(138, 43, 226, 0.2)',
              fontSize: '1.25rem',
              animation: 'badgePulse 3s ease-in-out infinite',
            }}
          >
            رواية
          </div>
        </div>

        {/* Enter Button */}
        <div className={`transition-all duration-1000 ${showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button
            onClick={onEnter}
            className="group relative px-12 py-5 text-2xl font-bold rounded-xl overflow-hidden cursor-pointer"
            style={{
              fontFamily: "'SC_REHAN', 'Amiri', serif",
              background: 'linear-gradient(135deg, #2d0a30 0%, #5c1a5c 30%, #8b008b 60%, #a020f0 100%)',
              border: '2px solid rgba(255, 20, 147, 0.8)',
              color: '#ffffff',
              textShadow: '0 0 15px rgba(255, 20, 147, 0.9)',
              boxShadow: '0 0 30px rgba(255, 20, 147, 0.6), 0 0 60px rgba(138, 43, 226, 0.4), inset 0 0 30px rgba(255, 20, 147, 0.1)',
              transition: 'all 0.4s ease',
            }}
          >
            <span className="relative z-10">ادخل العالم ✦</span>
            <div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'radial-gradient(circle at center, rgba(255, 20, 147, 0.3) 0%, transparent 70%)',
              }}
            />
          </button>
        </div>

      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/80 to-transparent z-[4]" />

      {/* CSS Animations */}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          10% { opacity: 0.8; }
          90% { opacity: 0.3; }
          100% { transform: translateY(-120vh) scale(0.3); opacity: 0; }
        }
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes energyPulse {
          0%, 100% { transform: scale(0.9); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
        @keyframes rotateAura {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes orbitParticle {
          0% { transform: rotate(0deg) translateX(5px) rotate(0deg); opacity: 0.8; }
          50% { opacity: 1; }
          100% { transform: rotate(360deg) translateX(5px) rotate(-360deg); opacity: 0.8; }
        }
        @keyframes titleGlow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.4)) drop-shadow(0 6px 25px rgba(0, 0, 0, 0.9)); }
          50% { filter: drop-shadow(0 0 40px rgba(255, 255, 255, 0.7)) drop-shadow(0 0 60px rgba(255, 20, 147, 0.4)) drop-shadow(0 6px 25px rgba(0, 0, 0, 0.9)); }
        }
        @keyframes fogDrift {
          0% { transform: translateX(-30%) skewX(-5deg); }
          50% { transform: translateX(30%) skewX(5deg); }
          100% { transform: translateX(-30%) skewX(-5deg); }
        }
        @keyframes badgePulse {
          0%, 100% { box-shadow: 0 0 25px rgba(255, 20, 147, 0.5), inset 0 0 20px rgba(138, 43, 226, 0.2); transform: scale(1); }
          50% { box-shadow: 0 0 40px rgba(255, 20, 147, 0.8), inset 0 0 30px rgba(138, 43, 226, 0.4); transform: scale(1.05); }
        }
        @keyframes slowZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        @keyframes subtitleGlow {
          0%, 100% { text-shadow: 0 0 20px rgba(255, 20, 147, 0.8), 0 0 40px rgba(138, 43, 226, 0.6), 0 3px 15px rgba(0, 0, 0, 0.9); }
          50% { text-shadow: 0 0 30px rgba(255, 20, 147, 1), 0 0 60px rgba(138, 43, 226, 0.8), 0 0 80px rgba(255, 20, 147, 0.5), 0 3px 15px rgba(0, 0, 0, 0.9); }
        }
      `}</style>
    </section>
  );
};

export default LandingSection;
