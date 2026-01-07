import { useState, useEffect, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';
import gsap from 'gsap';
import aboutBookBg from '@/assets/hero-bg.jpg';
import authorImage from '@/assets/author-image.jpg';

interface AboutAuthorProps {
    onBackToRealms: () => void;
}

const AboutAuthor = ({ onBackToRealms }: AboutAuthorProps) => {
    const [showContinue, setShowContinue] = useState(false);

    // Refs for animations
    const contentRef = useRef<HTMLDivElement>(null);
    const continueButtonRef = useRef<HTMLButtonElement>(null);
    const darkOverlayRef = useRef<HTMLDivElement>(null);
    const embersContainerRef = useRef<HTMLDivElement>(null);

    // Create floating embers - DISABLED ON MOBILE
    useEffect(() => {
        // Skip heavy animations on mobile to prevent freeze
        const isMobile = window.innerWidth < 768;
        if (isMobile) return;

        if (!embersContainerRef.current) return;

        const container = embersContainerRef.current;
        const emberCount = 30;
        const tweens: gsap.core.Tween[] = [];

        for (let i = 0; i < emberCount; i++) {
            const ember = document.createElement('div');
            ember.className = 'ember';
            ember.style.left = `${Math.random() * 100}%`;
            ember.style.width = `${2 + Math.random() * 4}px`;
            ember.style.height = ember.style.width;

            const hue = 0 + Math.random() * 30;
            ember.style.background = `radial-gradient(circle, hsl(${hue}, 100%, 70%) 0%, hsl(${hue}, 100%, 60%) 40%, transparent 70%)`;
            ember.style.boxShadow = `0 0 ${4 + Math.random() * 6}px hsl(${hue}, 100%, 60%), 0 0 ${8 + Math.random() * 12}px hsl(${hue}, 80%, 50%)`;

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

    // Animate content in
    useEffect(() => {
        const tl = gsap.timeline();

        if (contentRef.current) {
            tl.fromTo(contentRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.5 }
            );
        }

        // Show continue button after text
        tl.add(() => setShowContinue(true), '+=0.5');

    }, []);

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

    return (
        <section
            id="about-author"
            className="fixed inset-0 w-full h-[100dvh] overflow-y-auto overflow-x-hidden bg-black/90 flex flex-col items-center justify-center"
        >
            {/* Background Image */}
            <div
                className="fixed inset-0 bg-cover bg-center z-0"
                style={{
                    backgroundImage: `url(${aboutBookBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat',
                }}
            />

            {/* Dark Overlay */}
            <div
                ref={darkOverlayRef}
                className="fixed inset-0 bg-black pointer-events-none z-[1]"
                style={{ opacity: 0.4 }}
            />

            {/* Embers Container */}
            <div
                ref={embersContainerRef}
                className="fixed inset-0 pointer-events-none overflow-hidden z-[2]"
            />

            {/* Content Container */}
            <div
                ref={contentRef}
                className="relative z-20 w-full max-w-4xl mx-auto px-6 py-12 flex flex-col items-center text-center rtl opacity-0"
                dir="rtl"
            >
                {/* Author Image with styled frame */}
                <div className="relative mb-8 group">
                    <div className="absolute inset-0 bg-red-600/20 blur-xl rounded-full transform scale-110 group-hover:scale-125 transition-transform duration-700" />
                    <div className="relative p-2 rounded-2xl border border-red-500/50 bg-black/40 backdrop-blur-sm">
                        <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-60" />
                            <img
                                src={authorImage}
                                alt="احمد إكرامي"
                                loading="lazy"
                                decoding="async"
                                className="w-48 h-64 object-cover object-top transform group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                        </div>
                        {/* Corner accents */}
                        <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-red-500 rounded-tl-lg" />
                        <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-red-500 rounded-tr-lg" />
                        <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-red-500 rounded-bl-lg" />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-red-500 rounded-br-lg" />
                    </div>
                </div>

                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-amber-500 font-arabic drop-shadow-[0_0_25px_rgba(245,158,11,0.5)]">
                    عن الكاتب
                </h2>

                <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed md:leading-loose text-white font-arabic drop-shadow-[0_0_15px_rgba(220,50,50,0.5)] max-w-3xl">
                    أحمد حسام الصاوي اخصائي علاج طبيعي و كاتب و روائي وناشر وممثل صوتي وصانع محتوى مصري ولد بمدينة كفر الشيخ. له خمس مؤلفات منشورة (ثأر أنوبيس) جزئي مصور داموس (الكابوس) (أرض العهد) و جزئي نوح. يقدم محتوى أكاديمي في الكتابة و صناعة الأعمال الأدبية باسم نوح على حسابات فيس بوك و تيكتوك... </p>

                {showContinue && (
                    <button
                        ref={continueButtonRef}
                        onClick={onBackToRealms}
                        className={cn(
                            'mt-12 z-40',
                            'px-12 py-4 font-bold rounded-lg font-arabic text-lg',
                            'bg-red-900/90 border-2 border-red-500',
                            'text-red-50 hover:text-white',
                            'hover:bg-red-700/90 transition-all duration-300',
                            'hover:shadow-[0_0_30px_rgba(220,20,60,0.6),0_0_60px_rgba(180,0,0,0.4)]',
                            'hover:border-red-400/90',
                            'backdrop-blur-md shadow-xl'
                        )}
                        style={{ opacity: 0 }}
                    >
                        عودة
                    </button>
                )}
            </div>

            {/* Vignette Effect */}
            <div className="fixed inset-0 pointer-events-none z-[4]" style={{
                background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10, 5, 20, 0.6) 70%, rgba(5, 2, 10, 0.95) 100%)',
            }} />

            {/* Custom Styles */}
            <style>{`
        .ember {
          position: absolute;
          bottom: -20px;
          border-radius: 50%;
          pointer-events: none;
        }
        .font-arabic {
          font-family: 'SC_REHAN', 'Amiri', 'Traditional Arabic', serif;
        }
      `}</style>
        </section>
    );
};

export default AboutAuthor;
