import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { cn } from '@/lib/utils';
import gsap from 'gsap';
import book3d from '@/assets/book-3d.png';
import aboutBookBg from '@/assets/about-book-bg.png';

interface AboutBookProps {
  onBackToRealms: () => void;
}

const AboutBook = ({ onBackToRealms }: AboutBookProps) => {
  const [isActivated, setIsActivated] = useState(false);
  const [showContinue, setShowContinue] = useState(false);

  const [textRevealed, setTextRevealed] = useState(false);
  const paragraphsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Refs for GSAP animations
  const bookRef = useRef<HTMLDivElement>(null);
  const bookGlowRef = useRef<HTMLDivElement>(null);
  const dustContainerRef = useRef<HTMLDivElement>(null); // Replaced thunderOverlayRef
  const darkOverlayRef = useRef<HTMLDivElement>(null);
  const embersContainerRef = useRef<HTMLDivElement>(null);
  const continueButtonRef = useRef<HTMLButtonElement>(null);

  // Split text into sections for staged reveal
  const summaryParts = useMemo(() => [
    {
      content: <span className="text-red-500 font-bold drop-shadow-[0_0_15px_rgba(220,20,60,0.8)]">الكتاب الذي يروي قصة العالم بعد انهياره</span>,
      isTitle: true,
    },
    {
      content: (
        <>
          بدأ كل شيء حين اجتاح فيروس مظلم عالم البشر، وحول أغلب الكائنات الحيةعلى الأرض إلى وحوش <span className="text-red-500 font-bold drop-shadow-[0_0_10px_rgba(220,20,60,0.6)]">«الجوج»</span> .. سمّاه العلماء بـ <span className="text-red-500 font-bold drop-shadow-[0_0_10px_rgba(220,20,60,0.6)]">«فيروس نهاية البشرية»</span> ...
        </>
      ),
      isTitle: false,
    },
    {
      content: 'وحين اكتشفوا أن مصدر هذا الوباء كان الغطاء النباتي للأرض، اقترفوا خطيئتهم الكبرى.. أزالوا كلَّ ما هو أخضر على وجه الأرض.. وكان هذا آخر ما نعرفه عن العالم القديم قبل أن يفنى.',
      isTitle: false,
    },
    {
      content: 'لكن بعد ظلامٍ دام لنصف قرن، ولدت أربع قارّات وبشر حاولوا النجاة، وإنقاذ ما تبقّى من الحياة، لكن الإنسان يظل إنسان، يسعى إلى السيطرة، لنفوذ، الشاطة .. عادت الفوضى من جديد، وكثُرت المؤامرات ، وزاد خطر وحوش الجوج، وصارت الأرض على مشارف فناءٍ مؤكّد.',
      isTitle: false,
    },
    {
      content: <span className="text-red-500 font-bold text-2xl md:text-3xl drop-shadow-[0_0_15px_rgba(220,20,60,0.8)]">حتّى ظهر نوح ..</span>,
      isTitle: false,
    },
  ], []);

  // Initialize idle floating animation for the book with tilt
  useEffect(() => {
    if (bookRef.current) {
      // Set initial tilt
      gsap.set(bookRef.current, { rotation: -8 });

      gsap.to(bookRef.current, {
        y: -20,
        rotation: -5,
        duration: 3.5,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
      });
    }
  }, []);

  // Create floating embers (red/orange particles) - DISABLED ON MOBILE
  useEffect(() => {
    // Skip heavy animations on mobile to prevent freeze
    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    if (!embersContainerRef.current) return;

    const container = embersContainerRef.current;
    const emberCount = 20;
    const tweens: gsap.core.Tween[] = [];

    for (let i = 0; i < emberCount; i++) {
      const ember = document.createElement('div');
      ember.className = 'ember';
      ember.style.left = `${Math.random() * 100}%`;
      ember.style.width = `${2 + Math.random() * 4}px`;
      ember.style.height = ember.style.width;

      const hue = 15 + Math.random() * 25;
      ember.style.background = `radial-gradient(circle, hsl(${hue}, 100%, 60%) 0%, hsl(${hue}, 100%, 50%) 40%, transparent 70%)`;
      ember.style.boxShadow = `0 0 ${4 + Math.random() * 6}px hsl(${hue}, 100%, 50%), 0 0 ${8 + Math.random() * 12}px hsl(${hue}, 80%, 40%)`;

      container.appendChild(ember);

      const tween = gsap.fromTo(ember,
        {
          y: window.innerHeight + 50,
          x: 0,
          opacity: 0,
        },
        {
          y: -100,
          x: () => (Math.random() - 0.5) * 150,
          opacity: () => 0.4 + Math.random() * 0.6,
          duration: 8 + Math.random() * 8,
          repeat: -1,
          delay: Math.random() * 10,
          ease: 'none',
        }
      );
      tweens.push(tween);
    }

    return () => {
      tweens.forEach(t => t.kill());
      container.innerHTML = '';
    };
  }, []);

  // Dust Storm Effect Logic
  const triggerDustStorm = useCallback(() => {
    const tl = gsap.timeline();

    if (!dustContainerRef.current) return tl;

    // Create dust particles
    const dustParticles: HTMLDivElement[] = [];
    const particleCount = 15;

    // Clear previous
    dustContainerRef.current.innerHTML = '';

    for (let i = 0; i < particleCount; i++) {
      const p = document.createElement('div');
      const size = 100 + Math.random() * 300;
      p.style.position = 'absolute';
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.background = 'radial-gradient(circle, rgba(100, 80, 70, 0.8) 0%, rgba(60, 50, 40, 0.4) 60%, transparent 100%)';
      p.style.filter = 'blur(20px)';
      p.style.borderRadius = '50%';
      p.style.opacity = '0';
      p.style.left = `${50 + (Math.random() - 0.5) * 60}%`;
      p.style.top = `${50 + (Math.random() - 0.5) * 60}%`;
      p.style.transform = 'translate(-50%, -50%) scale(0.5)';

      dustContainerRef.current.appendChild(p);
      dustParticles.push(p);
    }

    // Animate dust to cover center
    tl.to(dustParticles, {
      opacity: 0.9,
      scale: 2.5,
      duration: 2.5,
      stagger: 0.1,
      ease: 'power2.out',
    }, 0);

    // Add some rotation and slight movement
    tl.to(dustParticles, {
      x: () => (Math.random() - 0.5) * 200,
      y: () => (Math.random() - 0.5) * 200,
      rotation: () => (Math.random() - 0.5) * 90,
      duration: 3,
      ease: 'sine.inOut',
    }, 0);

    // Fade out dust slowly after covering
    tl.to(dustParticles, {
      opacity: 0,
      scale: 3,
      duration: 1.5,
      stagger: 0.05,
    }, '+=0.5');

    // Darken background
    tl.to(darkOverlayRef.current, {
      opacity: 0.8,
      duration: 1,
    }, 0);

    return tl;
  }, []);

  // Book disappear animation
  const disappearBook = useCallback(() => {
    const tl = gsap.timeline();

    // Scale down and fade out
    tl.to(bookRef.current, {
      scale: 0,
      opacity: 0,
      rotation: -180,
      duration: 1.2,
      ease: 'power2.in',
    });

    // Glow explosion before disappearing - RED
    tl.to(bookGlowRef.current, {
      scale: 4,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
    }, 0);

    return tl;
  }, []);

  // Optimized Text Reveal - Animates Paragraphs instead of Words
  useEffect(() => {
    if (textRevealed && paragraphsRef.current.length > 0) {
      const validParagraphs = paragraphsRef.current.filter(p => p !== null) as HTMLDivElement[];

      gsap.fromTo(validParagraphs,
        {
          y: 40,
          opacity: 0,
          scale: 0.95
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.6, // Slower stagger for readability
          ease: 'power3.out',
          onComplete: () => {
            setShowContinue(true);
          }
        }
      );
    }
  }, [textRevealed]);

  // Continue button fade in
  useEffect(() => {
    if (showContinue && continueButtonRef.current) {
      gsap.fromTo(continueButtonRef.current,
        {
          opacity: 0,
          scale: 0.8,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: 'elastic.out(1, 0.6)',
        }
      );
    }
  }, [showContinue]);

  // Handle book click
  const handleBookClick = () => {
    if (isActivated) return;
    setIsActivated(true);

    const masterTl = gsap.timeline();

    // Trigger dust storm effect
    masterTl.add(triggerDustStorm());

    // Make book disappear
    masterTl.add(disappearBook(), 0.5);

    // Reveal text state trigger
    masterTl.add(() => setTextRevealed(true), 2.5);
  };

  return (
    <section
      id="about-book"
      className="fixed inset-0 w-full h-[100dvh] overflow-y-auto overflow-x-hidden bg-black/90"
    >
      {/* Background Image - Fixed */}
      <div
        className="fixed inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: `url(${aboutBookBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Dark Overlay - Fixed */}
      <div
        ref={darkOverlayRef}
        className="fixed inset-0 bg-black pointer-events-none z-[1]"
        style={{ opacity: 0.2 }}
      />

      {/* Embers Container - Fixed */}
      <div
        ref={embersContainerRef}
        className="fixed inset-0 pointer-events-none overflow-hidden z-[2]"
      />

      {/* Dust Storm Container - Replaces Lightning */}
      <div
        ref={dustContainerRef}
        className="fixed inset-0 pointer-events-none z-[50] overflow-hidden"
      />

      {/* Floating Book (Centered) */}
      {!isActivated && (
        <div
          ref={bookRef}
          className="fixed left-1/2 top-[35%] -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer book-container group"
          onClick={handleBookClick}
        >
          <div className="relative">
            {/* Book Glow Effect - Blood Red */}
            <div
              ref={bookGlowRef}
              className="absolute inset-0 blur-3xl transition-all duration-500 group-hover:scale-[2.2] group-hover:opacity-90"
              style={{
                background: 'radial-gradient(circle, rgba(220, 20, 60, 0.7) 0%, rgba(178, 34, 34, 0.5) 30%, rgba(139, 0, 0, 0.3) 60%, transparent 80%)',
                transform: 'scale(1.8)',
                opacity: 0.6,
              }}
            />

            {/* Secondary inner glow - Red */}
            <div
              className="absolute inset-0 blur-xl transition-all duration-500 group-hover:scale-[1.6] group-hover:opacity-80"
              style={{
                background: 'radial-gradient(circle, rgba(255, 69, 0, 0.5) 0%, rgba(220, 20, 60, 0.3) 40%, transparent 70%)',
                transform: 'scale(1.3)',
                opacity: 0.6,
              }}
            />

            {/* Pulse ring on hover - Red */}
            <div
              className="absolute inset-0 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255, 69, 0, 0.6) 0%, rgba(220, 20, 60, 0.3) 50%, transparent 70%)',
                transform: 'scale(2)',
                animation: 'pulse-ring 2s ease-in-out infinite',
              }}
            />

            <img
              src={book3d}
              alt="ابن عالمين - أسطورة العهد والنار"
              loading="lazy"
              decoding="async"
              className="relative w-52 md:w-72 lg:w-80 drop-shadow-2xl transition-all duration-500 group-hover:scale-110"
              style={{
                filter: 'drop-shadow(0 0 40px rgba(220, 20, 60, 0.7)) drop-shadow(0 0 80px rgba(178, 34, 34, 0.5)) drop-shadow(0 0 120px rgba(139, 0, 0, 0.3))',
              }}
            />

            {/* Click hint */}
            <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 text-center w-full">
              <span
                className="text-red-200/90 text-base font-arabic animate-pulse"
                style={{ textShadow: '0 0 10px rgba(220, 20, 60, 0.5)' }}
              >
                اضغط على الكتاب
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Summary Text Container - Scrollable */}
      <div
        className="relative w-full max-w-4xl mx-auto px-3 sm:px-6 pt-20 md:pt-32 pb-24 z-20 font-arabic flex flex-col items-center text-center"
        dir="rtl"
      >
        {isActivated && summaryParts.map((part, index) => (
          <div
            key={index}
            ref={el => paragraphsRef.current[index] = el}
            className={cn(
              "mb-6 md:mb-10 opacity-0 translate-y-8 w-full max-w-3xl mx-auto",
              part.isTitle
                ? "text-xl md:text-3xl lg:text-4xl leading-relaxed text-amber-500 font-bold drop-shadow-[0_0_25px_rgba(245,158,11,0.5)]"
                : "text-base md:text-xl lg:text-2xl leading-relaxed md:leading-loose text-white drop-shadow-[0_0_15px_rgba(180,100,220,0.5)]"
            )}
            style={{ textWrap: 'balance' }}
          >
            {part.content}
          </div>
        ))}

        {showContinue && (
          <button
            ref={continueButtonRef}
            onClick={onBackToRealms}
            className={cn(
              'mt-8 md:mt-12 z-40',
              'px-12 py-4 font-bold rounded-lg font-arabic text-lg',
              'bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600', // Golden Gradient
              'border-2 border-yellow-300/70',
              'text-white hover:text-white', // white text for contrast on Gold
              'hover:from-amber-500 hover:via-yellow-400 hover:to-amber-500 transition-all duration-300',
              'hover:shadow-[0_0_30px_rgba(255,215,0,0.6),0_0_60px_rgba(255,140,0,0.4)]',
              'hover:border-yellow-200/90',
              'backdrop-blur-md shadow-xl',
              'w-full md:w-auto min-w-[200px] whitespace-nowrap'
            )}
            style={{ opacity: 0 }}
          >
            متابعة
          </button>
        )}
      </div>

      {/* Vignette Effect - Fixed */}
      <div className="fixed inset-0 pointer-events-none z-[4]" style={{
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10, 5, 20, 0.5) 70%, rgba(5, 2, 10, 0.9) 100%)',
      }} />

      {/* Custom Styles */}
      <style>{`
        .ember {
          position: absolute;
          bottom: -20px;
          border-radius: 50%;
          pointer-events: none;
        }

        @keyframes pulse-ring {
          0%, 100% {
            transform: scale(2);
            opacity: 0.6;
          }
          50% {
            transform: scale(2.3);
            opacity: 0.3;
          }
        }

        .font-arabic {
          font-family: 'SC_REHAN', 'Amiri', 'Traditional Arabic', serif;
        }

        .word-reveal {
          display: inline-block;
          transform-origin: center;
        }
      `}</style>
    </section>
  );
};

export default AboutBook;
