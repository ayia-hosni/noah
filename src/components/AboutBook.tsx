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

  // Refs for GSAP animations
  const bookRef = useRef<HTMLDivElement>(null);
  const bookGlowRef = useRef<HTMLDivElement>(null);
  const thunderOverlayRef = useRef<HTMLDivElement>(null);
  const lightningRef = useRef<SVGSVGElement>(null);
  const darkOverlayRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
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

  // Create floating embers (red/orange particles)
  useEffect(() => {
    if (!embersContainerRef.current) return;

    const container = embersContainerRef.current;
    const emberCount = 60;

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

  // Creative text reveal - sections appearing one by one
  const revealText = useCallback(() => {
    if (!textContainerRef.current) return;

    const container = textContainerRef.current;
    container.innerHTML = '';

    // Create timeline for sequential section reveals
    const masterTl = gsap.timeline();
    let totalDelay = 0;

    summaryParts.forEach((part, partIndex) => {
      // Split section into words
      const words = part.text.split(/\s+/).filter(w => w.length > 0);

      // Create section container
      const sectionDiv = document.createElement('div');
      sectionDiv.className = 'section-reveal mb-6';
      sectionDiv.dir = 'rtl';
      sectionDiv.style.textAlign = 'center';

      const wordElements: HTMLSpanElement[] = [];

      words.forEach((word) => {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'word-reveal inline-block mx-1';
        wordSpan.textContent = word;
        wordSpan.style.opacity = '0';

        // Style based on section type
        if (part.isTitle) {
          wordSpan.style.color = '#f59e0b';
          wordSpan.style.fontWeight = 'bold';
          wordSpan.style.fontSize = '1.8em';
          wordSpan.style.textShadow = '0 0 25px rgba(245, 158, 11, 0.7), 0 0 50px rgba(245, 158, 11, 0.5), 0 0 75px rgba(245, 158, 11, 0.3)';
          wordSpan.className += ' text-xl md:text-2xl lg:text-3xl';
        } else {
          wordSpan.style.color = 'white';
          wordSpan.style.textShadow = '0 0 15px rgba(180, 100, 220, 0.8), 0 0 30px rgba(140, 60, 180, 0.6), 0 0 45px rgba(100, 40, 150, 0.4)';
          wordSpan.className += ' text-base md:text-lg lg:text-xl';
        }

        sectionDiv.appendChild(wordSpan);
        wordElements.push(wordSpan);
      });

      container.appendChild(sectionDiv);

      // Set initial state
      gsap.set(wordElements, {
        opacity: 0,
        y: 30,
        scale: 0.8,
      });

      // Animate this section's words
      masterTl.to(wordElements, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.3, // Faster animation
        stagger: {
          each: 0.04, // Faster word appearance
          from: 'start',
          ease: 'power2.out',
        },
        ease: 'back.out(1.5)',
      }, totalDelay);

      // Calculate duration for this section
      const sectionDuration = wordElements.length * 0.04 + 0.3;

      // Add delay before next section (except for last section)
      if (partIndex < summaryParts.length - 1) {
        totalDelay += sectionDuration + 0.3; // Faster transition between sections
      }
    });

    // Show continue button after all sections are revealed
    masterTl.call(() => {
      setShowContinue(true);
    });

  }, [summaryParts]);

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

    // Reveal text after book disappears
    masterTl.call(revealText, [], 1.5);
  };

  return (
    <section
      id="about-book"
      className="fixed inset-0 w-screen h-screen overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${aboutBookBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Dark Overlay (controlled by animation) */}
      <div
        ref={darkOverlayRef}
        className="absolute inset-0 bg-black pointer-events-none"
        style={{ opacity: 0.2 }}
      />

      {/* Embers Container */}
      <div
        ref={embersContainerRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      />

      {/* Lightning SVG - Bright purple bolts */}
      <svg
        ref={lightningRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0, zIndex: 50 }}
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

      {/* Thunder Flash Overlay */}
      <div
        ref={thunderOverlayRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0,
          zIndex: 60,
          background: 'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.95) 0%, rgba(200,150,255,0.6) 50%, rgba(150,100,200,0.3) 100%)',
        }}
      />

      {/* Floating Book (Centered with tilt) */}
      {!isActivated && (
        <div
          ref={bookRef}
          className="absolute left-1/2 top-[35%] -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer book-container group"
          onClick={handleBookClick}
        >
          <div className="relative">
            {/* Book Glow Effect - Magenta/Purple */}
            <div
              ref={bookGlowRef}
              className="absolute inset-0 blur-3xl transition-all duration-500 group-hover:scale-[2.2] group-hover:opacity-90"
              style={{
                background: 'radial-gradient(circle, rgba(200, 100, 255, 0.7) 0%, rgba(150, 50, 200, 0.5) 30%, rgba(100, 30, 150, 0.3) 60%, transparent 80%)',
                transform: 'scale(1.8)',
                opacity: 0.6,
              }}
            />

            {/* Secondary inner glow */}
            <div
              className="absolute inset-0 blur-xl transition-all duration-500 group-hover:scale-[1.6] group-hover:opacity-80"
              style={{
                background: 'radial-gradient(circle, rgba(255, 150, 200, 0.5) 0%, rgba(200, 80, 150, 0.3) 40%, transparent 70%)',
                transform: 'scale(1.3)',
                opacity: 0.6,
              }}
            />

            {/* Pulse ring on hover */}
            <div
              className="absolute inset-0 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255, 200, 255, 0.6) 0%, rgba(220, 150, 255, 0.3) 50%, transparent 70%)',
                transform: 'scale(2)',
                animation: 'pulse-ring 2s ease-in-out infinite',
              }}
            />

            <img
              src={book3d}
              alt="ابن عالمين - أسطورة العهد والنار"
              className="relative w-52 md:w-72 lg:w-80 drop-shadow-2xl transition-all duration-500 group-hover:scale-110"
              style={{
                filter: 'drop-shadow(0 0 40px rgba(200, 100, 255, 0.7)) drop-shadow(0 0 80px rgba(150, 50, 200, 0.5)) drop-shadow(0 0 120px rgba(100, 30, 150, 0.3))',
              }}
            />

            {/* Click hint */}
            <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 text-center">
              <span
                className="text-purple-200/90 text-base font-arabic animate-pulse"
                style={{ textShadow: '0 0 10px rgba(200, 100, 255, 0.5)' }}
              >
                اضغط على الكتاب
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Summary Text Container */}
      <div
        ref={textContainerRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl px-6 z-20 font-arabic"
        dir="rtl"
      >
        {/* Words will be dynamically inserted here */}
      </div>

      {/* Continue Button */}
      {showContinue && (
        <button
          ref={continueButtonRef}
          onClick={onBackToRealms}
          className={cn(
            'fixed bottom-10 left-1/2 -translate-x-1/2 z-40',
            'px-12 py-4 font-bold rounded-lg font-arabic text-lg',
            'bg-purple-900/60 border-2 border-purple-400/70',
            'text-purple-100 hover:text-white',
            'hover:bg-purple-700/70 transition-all duration-300',
            'hover:shadow-[0_0_30px_rgba(180,100,220,0.6),0_0_60px_rgba(140,60,180,0.4)]',
            'hover:border-purple-300/90',
            'backdrop-blur-sm',
          )}
          style={{ opacity: 0 }}
        >
          متابعة
        </button>
      )}

      {/* Vignette Effect */}
      <div className="absolute inset-0 pointer-events-none" style={{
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
