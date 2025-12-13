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
  const thunderOverlayRef = useRef<HTMLDivElement>(null);
  const lightningRef = useRef<SVGSVGElement>(null);
  const darkOverlayRef = useRef<HTMLDivElement>(null);
  // textContainerRef is no longer needed for direct DOM manipulation
  const embersContainerRef = useRef<HTMLDivElement>(null);
  const continueButtonRef = useRef<HTMLButtonElement>(null);

  // Split text into sections for staged reveal
  const summaryParts = useMemo(() => [
    {
      text: 'الكتاب الذي يكشف سرَّ صراعِ العوالم الثلاثة… التي تقف جميعُها على حافة الانهيار.',
      isTitle: true,
    },
    {
      text: 'عالم البشر، الغارق في أطماعه وصراعاته التي لا تنتهي. وعالم الجان، الأسيرُ لماضيه الممزق ودماء أسلافه التي لم تجف بعد. وأورفالم، حيثُ الشياطين لا تعرف سوى الكراهية والفوضى.',
      isTitle: false,
    },
    {
      text: 'كل عالم يزعمُ السعي وراء السلام، لكن ما يُسمّى بالسلام لم يكن يومًا سوى كذبة… قناعٌ هشّ يُخفي وجهًا مشوَّهًا بالحروب والمؤامرات.',
      isTitle: false,
    },
    {
      text: 'فالتحالفات تنهار قبل أن تكتمل، والدماء تسيل بلا نهاية، والظلام يتمدّد ليبتلع كل ما يقف في طريقه.',
      isTitle: false,
    },
    {
      text: 'وفي خضمّ هذه الفوضى يبقى سؤال واحد يطارد الجميع: هل يمكن أن تولد لحظةُ توازنٍ في عالمٍ لا يعرف سوى الحرب؟ أم أن النهاية كُتبت منذ البداية… منذ لحظة نشأة التاريخ؟',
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

  // Create floating embers (red/orange particles) - Optimized count
  useEffect(() => {
    if (!embersContainerRef.current) return;

    const container = embersContainerRef.current;
    const emberCount = 30; // Reduced from 60 for performance

    for (let i = 0; i < emberCount; i++) {
      const ember = document.createElement('div');
      ember.className = 'ember';
      ember.style.left = `${Math.random() * 100}%`;
      ember.style.width = `${2 + Math.random() * 4}px`;
      ember.style.height = ember.style.width;

      // Randomize ember color between orange and red
      const hue = 15 + Math.random() * 25; // 15-40 (orange to red-orange)
      ember.style.background = `radial-gradient(circle, hsl(${hue}, 100%, 60%) 0%, hsl(${hue}, 100%, 50%) 40%, transparent 70%)`;
      ember.style.boxShadow = `0 0 ${4 + Math.random() * 6}px hsl(${hue}, 100%, 50%), 0 0 ${8 + Math.random() * 12}px hsl(${hue}, 80%, 40%)`;

      // Optimization: use will-change
      ember.style.willChange = 'transform, opacity';

      container.appendChild(ember);

      // Animate each ember
      gsap.fromTo(ember,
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
    }

    return () => {
      container.innerHTML = '';
    };
  }, []);

  // Continuous lightning flicker effect
  useEffect(() => {
    const flickerLightning = () => {
      if (lightningRef.current && !isActivated) {
        gsap.to(lightningRef.current, {
          opacity: 0.3 + Math.random() * 0.4,
          duration: 0.05,
          onComplete: () => {
            gsap.to(lightningRef.current, {
              opacity: 0,
              duration: 0.15,
            });
          }
        });
      }
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        flickerLightning();
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isActivated]);

  // Thunder and lightning effect
  const triggerThunder = useCallback(() => {
    const tl = gsap.timeline();

    // Intense flash sequence
    tl.to(thunderOverlayRef.current, {
      opacity: 1,
      duration: 0.05,
    })
      .to(thunderOverlayRef.current, {
        opacity: 0,
        duration: 0.1,
      })
      .to(thunderOverlayRef.current, {
        opacity: 0.9,
        duration: 0.05,
      }, '>0.08')
      .to(thunderOverlayRef.current, {
        opacity: 0,
        duration: 0.15,
      })
      .to(thunderOverlayRef.current, {
        opacity: 0.7,
        duration: 0.05,
      }, '>0.1')
      .to(thunderOverlayRef.current, {
        opacity: 0,
        duration: 0.3,
      });

    // Show all lightning bolts
    tl.to(lightningRef.current, {
      opacity: 1,
      duration: 0.05,
    }, 0)
      .to(lightningRef.current, {
        opacity: 0,
        duration: 0.1,
      })
      .to(lightningRef.current, {
        opacity: 0.9,
        duration: 0.05,
      }, 0.15)
      .to(lightningRef.current, {
        opacity: 0,
        duration: 0.2,
      });

    // Darken background
    tl.to(darkOverlayRef.current, {
      opacity: 0.7,
      duration: 0.1,
    }, 0)
      .to(darkOverlayRef.current, {
        opacity: 0.4,
        duration: 0.8,
      });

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

    // Glow explosion before disappearing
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

    // Trigger thunder effect
    masterTl.add(triggerThunder());

    // Make book disappear
    masterTl.add(disappearBook(), 0.3);

    // Reveal text state trigger
    masterTl.add(() => setTextRevealed(true), 1.0);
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

      {/* Lightning SVG - Fixed */}
      <svg
        ref={lightningRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[3]"
        style={{ opacity: 0 }}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* Main left lightning bolt */}
        <path
          d="M20 0 L22 12 L18 13 L24 28 L19 29 L26 48 L20 49 L28 70 L22 71 L30 100"
          stroke="rgba(220, 150, 255, 1)"
          strokeWidth="0.4"
          fill="none"
          filter="url(#lightning-glow)"
        />
        {/* Branch from left bolt */}
        <path
          d="M24 28 L32 35 L28 36 L38 50"
          stroke="rgba(220, 150, 255, 0.8)"
          strokeWidth="0.25"
          fill="none"
          filter="url(#lightning-glow)"
        />

        {/* Main right lightning bolt */}
        <path
          d="M85 0 L82 15 L88 16 L80 35 L86 36 L78 58 L84 59 L75 85 L82 86 L72 100"
          stroke="rgba(220, 150, 255, 1)"
          strokeWidth="0.4"
          fill="none"
          filter="url(#lightning-glow)"
        />
        {/* Branch from right bolt */}
        <path
          d="M80 35 L70 42 L74 43 L65 55"
          stroke="rgba(220, 150, 255, 0.8)"
          strokeWidth="0.25"
          fill="none"
          filter="url(#lightning-glow)"
        />

        {/* Center lightning bolt - brightest */}
        <path
          d="M50 0 L48 8 L54 9 L46 22 L53 23 L44 40 L52 41 L42 60 L50 61 L40 85"
          stroke="rgba(255, 200, 255, 1)"
          strokeWidth="0.5"
          fill="none"
          filter="url(#lightning-glow)"
        />

        {/* Additional bolt - far right */}
        <path
          d="M95 0 L93 10 L97 11 L92 25 L96 26 L90 45"
          stroke="rgba(200, 130, 255, 0.9)"
          strokeWidth="0.3"
          fill="none"
          filter="url(#lightning-glow)"
        />

        {/* Additional bolt - far left */}
        <path
          d="M5 0 L8 8 L4 9 L10 22 L5 23 L12 40"
          stroke="rgba(200, 130, 255, 0.9)"
          strokeWidth="0.3"
          fill="none"
          filter="url(#lightning-glow)"
        />

        <defs>
          <filter id="lightning-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="0.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Thunder Flash Overlay - Fixed */}
      <div
        ref={thunderOverlayRef}
        className="fixed inset-0 pointer-events-none z-[60]"
        style={{
          opacity: 0,
          background: 'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.95) 0%, rgba(200,150,255,0.6) 50%, rgba(150,100,200,0.3) 100%)',
        }}
      />

      {/* Floating Book (Centered) */}
      {!isActivated && (
        <div
          ref={bookRef}
          className="fixed left-1/2 top-[40%] sm:top-[38%] md:top-[35%] -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer book-container group"
          onClick={handleBookClick}
        >
          <div className="relative">
            {/* Book Glow Effect - Magenta/Purple */}
            <div
              ref={bookGlowRef}
              className="absolute inset-0 blur-2xl sm:blur-3xl transition-all duration-500 group-hover:scale-[2.2] group-hover:opacity-90"
              style={{
                background: 'radial-gradient(circle, rgba(200, 100, 255, 0.7) 0%, rgba(150, 50, 200, 0.5) 30%, rgba(100, 30, 150, 0.3) 60%, transparent 80%)',
                transform: 'scale(1.8)',
                opacity: 0.6,
              }}
            />

            {/* Secondary inner glow */}
            <div
              className="absolute inset-0 blur-lg sm:blur-xl transition-all duration-500 group-hover:scale-[1.6] group-hover:opacity-80"
              style={{
                background: 'radial-gradient(circle, rgba(255, 150, 200, 0.5) 0%, rgba(200, 80, 150, 0.3) 40%, transparent 70%)',
                transform: 'scale(1.3)',
                opacity: 0.6,
              }}
            />

            {/* Pulse ring on hover */}
            <div
              className="absolute inset-0 blur-xl sm:blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255, 200, 255, 0.6) 0%, rgba(220, 150, 255, 0.3) 50%, transparent 70%)',
                transform: 'scale(2)',
                animation: 'pulse-ring 2s ease-in-out infinite',
              }}
            />

            {/* Book with page flip effect */}
            <div className="relative book-flip-container">
              <img
                src={book3d}
                alt="ابن عالمين - أسطورة العهد والنار"
                className="relative w-36 xs:w-44 sm:w-52 md:w-64 lg:w-72 xl:w-80 drop-shadow-2xl transition-all duration-500 group-hover:scale-105"
                style={{
                  filter: 'drop-shadow(0 0 40px rgba(200, 100, 255, 0.7)) drop-shadow(0 0 80px rgba(150, 50, 200, 0.5)) drop-shadow(0 0 120px rgba(100, 30, 150, 0.3))',
                }}
              />
              {/* Animated pages overlay */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="page page-1" />
                <div className="page page-2" />
                <div className="page page-3" />
              </div>
              {/* Page glow on flip */}
              <div className="page-glow" />
            </div>

            {/* Click hint */}
            <div className="absolute -bottom-10 sm:-bottom-12 md:-bottom-14 left-1/2 -translate-x-1/2 text-center w-full">
              <span
                className="text-purple-200/90 text-sm sm:text-base font-arabic animate-pulse whitespace-nowrap"
                style={{ textShadow: '0 0 10px rgba(200, 100, 255, 0.5)' }}
              >
                اضغط على الكتاب
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Summary Text Container - Scrollable */}
      <div
        className="relative w-full max-w-3xl mx-auto px-4 sm:px-6 md:px-8 pt-20 sm:pt-24 md:pt-32 pb-32 sm:pb-40 md:pb-48 z-20 font-arabic flex flex-col items-center text-center"
        dir="rtl"
      >
        {isActivated && summaryParts.map((part, index) => (
          <div
            key={index}
            ref={el => paragraphsRef.current[index] = el}
            className={cn(
              "mb-4 sm:mb-6 md:mb-8 opacity-0 translate-y-8 w-full",
              part.isTitle
                ? "text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl leading-relaxed text-amber-500 font-bold drop-shadow-[0_0_25px_rgba(245,158,11,0.5)]"
                : "text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed sm:leading-loose text-white drop-shadow-[0_0_15px_rgba(180,100,220,0.5)]"
            )}
          >
            {part.text}
          </div>
        ))}
      </div>
      {/* Continue Button with Gradient Fade */}
      <div className={`fixed bottom-0 left-0 right-0 h-24 sm:h-32 md:h-40 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none transition-opacity duration-1000 ${showContinue ? 'opacity-100' : 'opacity-0'} z-30`} />

      {showContinue && (
        <button
          ref={continueButtonRef}
          onClick={onBackToRealms}
          className={cn(
            'fixed bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-40',
            'px-6 sm:px-8 md:px-12 py-3 sm:py-4 font-bold rounded-lg font-arabic text-base sm:text-lg',
            'bg-purple-900/80 border-2 border-purple-400/70',
            'text-purple-100 hover:text-white',
            'hover:bg-purple-700/90 transition-all duration-300',
            'hover:shadow-[0_0_30px_rgba(180,100,220,0.6),0_0_60px_rgba(140,60,180,0.4)]',
            'hover:border-purple-300/90',
            'backdrop-blur-md shadow-xl',
            'w-auto max-w-[90vw] min-w-[160px] sm:min-w-[200px] whitespace-nowrap'
          )}
          style={{ opacity: 0 }}
        >
          متابعة
        </button>
      )}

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

        /* Page flip effect styles */
        .book-flip-container {
          perspective: 1000px;
          transform-style: preserve-3d;
        }

        .page {
          position: absolute;
          top: 8%;
          right: 12%;
          width: 35%;
          height: 84%;
          background: linear-gradient(90deg, 
            rgba(255, 250, 240, 0.9) 0%, 
            rgba(245, 235, 220, 0.85) 50%,
            rgba(235, 225, 210, 0.8) 100%
          );
          transform-origin: left center;
          border-radius: 0 3px 3px 0;
          opacity: 0;
          box-shadow: 
            -2px 0 8px rgba(0, 0, 0, 0.15),
            inset -5px 0 15px rgba(0, 0, 0, 0.05);
          pointer-events: none;
        }

        .page::before {
          content: '';
          position: absolute;
          top: 10%;
          left: 15%;
          right: 10%;
          bottom: 10%;
          background: repeating-linear-gradient(
            transparent 0px,
            transparent 18px,
            rgba(100, 80, 60, 0.08) 18px,
            rgba(100, 80, 60, 0.08) 19px
          );
        }

        .page::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 3px;
          height: 100%;
          background: linear-gradient(90deg,
            rgba(0, 0, 0, 0.1) 0%,
            transparent 100%
          );
        }

        .group:hover .page-1 {
          animation: pageFlip1 1.8s ease-in-out infinite;
        }

        .group:hover .page-2 {
          animation: pageFlip2 1.8s ease-in-out infinite;
          animation-delay: 0.15s;
        }

        .group:hover .page-3 {
          animation: pageFlip3 1.8s ease-in-out infinite;
          animation-delay: 0.3s;
        }

        @keyframes pageFlip1 {
          0% {
            transform: rotateY(0deg);
            opacity: 0;
          }
          5% {
            opacity: 0.9;
          }
          50% {
            transform: rotateY(-160deg);
            opacity: 0.7;
          }
          55% {
            opacity: 0;
          }
          100% {
            transform: rotateY(-180deg);
            opacity: 0;
          }
        }

        @keyframes pageFlip2 {
          0% {
            transform: rotateY(0deg);
            opacity: 0;
          }
          5% {
            opacity: 0.85;
          }
          50% {
            transform: rotateY(-155deg);
            opacity: 0.65;
          }
          55% {
            opacity: 0;
          }
          100% {
            transform: rotateY(-180deg);
            opacity: 0;
          }
        }

        @keyframes pageFlip3 {
          0% {
            transform: rotateY(0deg);
            opacity: 0;
          }
          5% {
            opacity: 0.8;
          }
          50% {
            transform: rotateY(-150deg);
            opacity: 0.6;
          }
          55% {
            opacity: 0;
          }
          100% {
            transform: rotateY(-180deg);
            opacity: 0;
          }
        }

        .page-glow {
          position: absolute;
          top: 50%;
          right: 20%;
          width: 30%;
          height: 60%;
          transform: translateY(-50%);
          background: radial-gradient(ellipse, 
            rgba(255, 220, 180, 0.4) 0%, 
            rgba(255, 200, 150, 0.2) 40%,
            transparent 70%
          );
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .group:hover .page-glow {
          animation: pageGlowPulse 1.8s ease-in-out infinite;
        }

        @keyframes pageGlowPulse {
          0%, 100% {
            opacity: 0;
          }
          25% {
            opacity: 0.6;
          }
          50% {
            opacity: 0.3;
          }
          75% {
            opacity: 0.5;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutBook;
