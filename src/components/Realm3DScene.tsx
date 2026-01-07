import { useState, useEffect, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';
import ParticleBackground from './ParticleBackground';
import MagicalScrollBox from './MagicalScrollBox';
import TypewriterText from './TypewriterText';

interface Realm3DSceneProps {
  realm: 'human' | 'elven' | 'demon' | 'bear';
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
  const [isMobile, setIsMobile] = useState(false);

  // Dynamic animal icon loading - prevents icons from initial bundle
  const [animalIcons, setAnimalIcons] = useState<{
    kushSnake: string;
    kingdomEagle: string;
    kingdomFox: string;
    kingdomBear: string;
  }>({
    kushSnake: '',
    kingdomEagle: '',
    kingdomFox: '',
    kingdomBear: ''
  });

  // Load animal icons dynamically after mount
  useEffect(() => {
    Promise.all([
      import('@/assets/kush-snake.png'),
      import('@/assets/kingdom-eagle.png'),
      import('@/assets/kingdom-fox.png'),
      import('@/assets/kingdom-bear.png')
    ]).then(([snake, eagle, fox, bear]) => {
      setAnimalIcons({
        kushSnake: snake.default,
        kingdomEagle: eagle.default,
        kingdomFox: fox.default,
        kingdomBear: bear.default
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
      // Disable on touch devices or mobile
      if (isMobile) return;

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
      gradient: 'from-amber-900/60 via-transparent to-amber-600/30', // Gold/Royal Theme
      portals: [
        { realm: 'elven', x: 15, y: 40, icon: '🌙', label: 'إلى عالم الجان' },
        { realm: 'demon', x: 85, y: 40, icon: '🦊', label: 'إلى أرض كال' },
      ],
      fogColor: 'bg-amber-600/10',
    },
    elven: {
      variant: 'elven' as const,
      particleType: 'royal' as const,
      gradient: 'from-[#FFFDF7]/90 via-transparent to-[#FBF8E6]/50',
      portals: [
        { realm: 'human', x: 15, y: 40, icon: '🏛️', label: 'إلى عالم البشر' },
        { realm: 'demon', x: 85, y: 40, icon: '🦊', label: 'إلى أرض كال' },
      ],
      fogColor: 'bg-[#FFFDF7]/15',
    },
    demon: {
      variant: 'demon' as const,
      particleType: 'dust' as const, // Desert dust
      gradient: 'from-orange-900/60 via-transparent to-amber-700/40', // Sandy/Copper Theme
      portals: [
        { realm: 'human', x: 15, y: 40, icon: '🏛️', label: 'إلى عالم البشر' },
        { realm: 'elven', x: 85, y: 40, icon: '🌙', label: 'إلى عالم الجان' },
      ],
      fogColor: 'bg-orange-600/10',
    },
    bear: {
      variant: 'bear' as const, // Using dedicated bear variant
      particleType: 'royal' as const, // Royal for snow/ice feel? Or generic dust? Let's stick to dust or use royal for 'snow'
      gradient: 'from-slate-900/60 via-transparent to-cyan-900/30', // Cold Blue Gradient
      portals: [
        { realm: 'human', x: 15, y: 40, icon: '🐍', label: 'إلى أرض كوش' },
        { realm: 'elven', x: 85, y: 40, icon: '🌙', label: 'إلى أرض أرك' },
      ],
      fogColor: 'bg-cyan-100/10', // Cold fog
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
      <div className={cn(
        "absolute inset-0",
        realm === 'elven'
          ? "bg-[radial-gradient(ellipse_at_center,_transparent_40%,_hsl(40_30%_90%_/_0.7)_100%)]" // Soft Royal White Vignette
          : realm === 'demon'
            ? "bg-[radial-gradient(ellipse_at_center,_transparent_30%,_hsl(30_40%_20%_/_0.6)_100%)]" // Sandy Vignette
            : realm === 'bear'
              ? "bg-[radial-gradient(ellipse_at_center,_transparent_30%,_hsl(200_50%_40%_/_0.4)_100%)]" // Cold Light Blue Vignette
              : "bg-[radial-gradient(ellipse_at_center,_transparent_30%,_hsl(260_40%_3%_/_0.8)_100%)]" // Dark Vignette for others
      )} />

      {/* Particles - Foreground */}
      <div
        className="absolute inset-0 transition-transform duration-200 ease-out"
        style={{
          transform: `translate3d(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px, 50px)`,
          willChange: 'transform',
          backfaceVisibility: 'hidden',
        }}
      >
        <ParticleBackground type={config.particleType} count={isMobile ? 0 : 35} />
      </div>





      {/* Story Text Box */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-full max-w-4xl px-2 md:px-4">
        {showText && (
          <MagicalScrollBox
            variant={config.variant}
            className={cn(
              "animate-fade-in-up md:backdrop-blur-md !py-3 md:!py-6 transition-all duration-500", // Removed blur on mobile
              realm !== 'elven' && realm !== 'demon' && realm !== 'bear' && "!bg-black/80 md:!bg-black/50" // Darker opaque bg on mobile
            )
            }
          >
            {realm === 'human' ? (
              <div className="text-center font-arabic">
                {/* Header */}
                <h2 className="title-fantasy text-2xl md:text-4xl mb-1 text-amber-500 md:drop-shadow-[0_0_15px_rgba(245,158,11,0.6)]">
                  {"أرض كوش"}
                </h2>

                {/* Description - 2 Lines on Mobile, 1 on Desktop */}
                <div className="text-xs md:text-lg text-amber-100/90 mb-3 md:mb-4 font-bold leading-relaxed md:leading-normal whitespace-normal md:whitespace-nowrap overflow-hidden text-ellipsis px-1">
                  {"أرض الذهب والماء والموارد - أغنى الأمم الأربعة وأكثرها قوة اقتصادية"}
                </div>

                {/* 3-Column Grid - Horizontal on Mobile too */}
                <div className="grid grid-cols-3 gap-1 md:gap-4 text-amber-50/90 items-start md:items-center divide-x divide-x-reverse divide-amber-500/20 md:divide-none" dir="rtl">

                  {/* Right Column: Wealth Sources */}
                  <div className="flex flex-col items-center gap-1 md:border-l md:border-amber-500/20 md:pl-2">
                    <h3 className="text-[10px] md:text-lg font-bold text-amber-400 mb-0 md:mb-1 whitespace-nowrap">{"مصدر الثروة"}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-1 md:gap-x-4 gap-y-0 md:gap-y-1 text-[9px] md:text-base opacity-90 text-center md:text-right">
                      <div className="whitespace-nowrap">{"الغذاء"}</div>
                      <div className="whitespace-nowrap">{"الحرير"}</div>
                      <div className="whitespace-nowrap">{"الطاقة"}</div>
                      <div className="whitespace-nowrap">{"الذهب"}</div>
                    </div>
                  </div>

                  {/* Center Column: Ruler */}
                  <div className="flex flex-col items-center justify-center gap-1">
                    <h3 className="text-[10px] md:text-lg font-bold text-amber-400 mb-0 md:mb-1 whitespace-nowrap">{"الحاكم الحالي"}</h3>
                    <div className="text-[9px] md:text-lg font-bold whitespace-nowrap">{"الأميرة شارمين"}</div>
                    <div className="text-[8px] md:text-xs opacity-70 whitespace-nowrap scale-90 md:scale-100 origin-top">{"(وصاية القائد نوح)"}</div>
                  </div>

                  {/* Left Column: Symbol */}
                  <div className="flex flex-col items-center gap-1 md:border-r md:border-amber-500/20 md:pr-2">
                    <h3 className="text-[10px] md:text-lg font-bold text-amber-400 mb-0 md:mb-1 whitespace-nowrap">{"الرمز"}</h3>
                    {/* Snake PNG Icon */}
                    <img
                      src={animalIcons.kushSnake}
                      alt="Snake Symbol"
                      loading="lazy"
                      decoding="async"
                      className="w-8 h-8 md:w-16 md:h-16 object-contain drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                    />
                  </div>

                </div>
              </div>
            ) : realm === 'bear' ? (
              <div className="text-center font-arabic">
                {/* Header */}
                <h2
                  className="title-fantasy text-2xl md:text-4xl mb-1 text-[#0891b2] !drop-shadow-none"
                  style={{ textShadow: isMobile ? 'none' : '0 0 15px rgba(34, 211, 238, 0.6)' }}
                >
                  {"أرض توبال"}
                </h2>

                {/* Description */}
                <div className="text-xs md:text-lg text-cyan-800 mb-3 md:mb-4 font-bold leading-relaxed md:leading-normal whitespace-normal md:whitespace-nowrap overflow-hidden text-ellipsis px-1 !drop-shadow-none">
                  {"أرض الجنود والسلاح والثروة البشرية الضخمة."}
                </div>

                {/* 3-Column Grid */}
                <div className="grid grid-cols-3 gap-1 md:gap-4 text-cyan-950 items-start md:items-center divide-x divide-x-reverse divide-cyan-500/30 md:divide-none" dir="rtl">

                  {/* Right Column: Wealth Sources */}
                  <div className="flex flex-col items-center gap-1 md:border-l md:border-cyan-600/30 md:pl-2">
                    <h3 className="text-[10px] md:text-lg font-bold text-[#0891b2] mb-0 md:mb-1 whitespace-nowrap !drop-shadow-none">{"مصدر الثروة"}</h3>
                    <div className="grid grid-cols-1 gap-0 text-[9px] md:text-base font-semibold text-center md:text-right text-cyan-950 !drop-shadow-none">
                      <div className="whitespace-nowrap">{"الجيش"}</div>
                    </div>
                  </div>

                  {/* Center Column: Ruler */}
                  <div className="flex flex-col items-center justify-center gap-1">
                    <h3 className="text-[10px] md:text-lg font-bold text-[#0891b2] mb-0 md:mb-1 whitespace-nowrap !drop-shadow-none">{"الحاكم الحالي"}</h3>
                    <div className="text-[8px] md:text-sm font-bold whitespace-nowrap text-cyan-950 !drop-shadow-none">{"آلبرت وأنستازيا"}</div>
                    <div className="text-[7px] md:text-[10px] opacity-70 whitespace-nowrap scale-90 md:scale-100 origin-top text-cyan-800 !drop-shadow-none">{"(بتفويض من القائد كومر)"}</div>
                  </div>

                  {/* Left Column: Symbol */}
                  <div className="flex flex-col items-center gap-1 md:border-r md:border-cyan-600/30 md:pr-2">
                    <h3 className="text-[10px] md:text-lg font-bold text-[#0891b2] mb-0 md:mb-1 whitespace-nowrap !drop-shadow-none">{"الرمز"}</h3>
                    {isMobile ? (
                      <div
                        className="w-8 h-8 bg-[#376aa3]"
                        style={{
                          maskImage: `url(${animalIcons.kingdomBear})`,
                          WebkitMaskImage: `url(${animalIcons.kingdomBear})`,
                          maskSize: 'contain',
                          WebkitMaskSize: 'contain',
                          maskRepeat: 'no-repeat',
                          WebkitMaskRepeat: 'no-repeat',
                          maskPosition: 'center',
                          WebkitMaskPosition: 'center'
                        }}
                      />
                    ) : (
                      <img
                        src={animalIcons.kingdomBear}
                        alt="Bear Symbol"
                        loading="lazy"
                        decoding="async"
                        className="w-8 h-8 md:w-16 md:h-16 object-contain"
                        style={{ filter: "brightness(0.5) sepia(1) hue-rotate(170deg) saturate(3)" }} // Dark Blue Filter for Symbol
                      />
                    )}
                  </div>

                </div>
              </div>
            ) : realm === 'elven' ? (
              <div className="text-center font-arabic">
                {/* Header - Land of Ark */}
                <h2
                  className="title-fantasy text-2xl md:text-4xl mb-1 text-[#f59e0b]"
                  style={{ textShadow: 'none' }}
                >
                  {"أرض أرك"}
                </h2>

                {/* Description */}
                <div className="text-xs md:text-lg text-slate-600 mb-3 md:mb-4 font-bold leading-relaxed md:leading-normal whitespace-normal md:whitespace-nowrap overflow-hidden text-ellipsis px-1">
                  {"قلب العالم الجديد النابض، ومركز علمه وثقافته وحكمه. مقصد قاطني الأمم الأخرى جميعًا."}
                </div>

                {/* 3-Column Grid */}
                <div className="grid grid-cols-3 gap-1 md:gap-4 text-slate-700 items-start md:items-center divide-x divide-x-reverse divide-amber-500/30 md:divide-none" dir="rtl">

                  {/* Right Column: Wealth Sources */}
                  <div className="flex flex-col items-center gap-1 md:border-l md:border-amber-500/30 md:pl-2">
                    <h3 className="text-[10px] md:text-lg font-bold text-amber-600 mb-0 md:mb-1 whitespace-nowrap">{"مصدر الثروة"}</h3>
                    <div className="grid grid-cols-1 gap-0 md:gap-1 text-[9px] md:text-base font-semibold text-center md:text-right">
                      <div className="whitespace-nowrap">{"العلوم"}</div>
                      <div className="whitespace-nowrap">{"التجارة"}</div>
                    </div>
                  </div>

                  {/* Center Column: Ruler */}
                  <div className="flex flex-col items-center justify-center gap-1">
                    <h3 className="text-[10px] md:text-lg font-bold text-amber-600 mb-0 md:mb-1 whitespace-nowrap">{"الحاكم الحالي"}</h3>
                    <div className="text-[9px] md:text-lg font-bold whitespace-nowrap text-slate-800">{"القائد الأعلى نوح"}</div>
                  </div>

                  {/* Left Column: Symbol */}
                  <div className="flex flex-col items-center gap-1 md:border-r md:border-amber-500/30 md:pr-2">
                    <h3 className="text-[10px] md:text-lg font-bold text-amber-600 mb-0 md:mb-1 whitespace-nowrap">{"الرمز"}</h3>
                    {/* Eagle PNG Icon */}
                    <img
                      src={animalIcons.kingdomEagle}
                      alt="Eagle Symbol"
                      loading="lazy"
                      decoding="async"
                      className="w-8 h-8 md:w-16 md:h-16 object-contain drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                    />
                  </div>

                </div>
              </div>
            ) : realm === 'demon' ? (
              <div className="text-center font-arabic">
                {/* Header - Land of Kal */}
                <h2
                  className="title-fantasy text-2xl md:text-4xl mb-1 text-[#D4AF37] !drop-shadow-none"
                  style={{ textShadow: 'none' }}
                >
                  {"أرض كال"}
                </h2>

                {/* Description */}
                <div className="text-xs md:text-lg text-[#3B2A12] mb-3 md:mb-4 font-bold leading-relaxed md:leading-normal whitespace-normal md:whitespace-nowrap overflow-hidden text-ellipsis px-1">
                  {"أرض شديدة الجفاف، قليلة الموارد، شديدة القرب من بوابات الجوج."}
                </div>

                {/* 3-Column Grid */}
                <div className="grid grid-cols-3 gap-1 md:gap-4 text-[#3B2A12] items-start md:items-center divide-x divide-x-reverse divide-[#D4AF37]/50 md:divide-none" dir="rtl">

                  {/* Right Column: Wealth Sources */}
                  <div className="flex flex-col items-center gap-1 md:border-l md:border-[#D4AF37]/50 md:pl-2">
                    <h3 className="text-[10px] md:text-lg font-bold text-[#A77C2D] mb-0 md:mb-1 whitespace-nowrap">{"مصدر الثروة"}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-1 md:gap-x-4 gap-y-0 md:gap-y-1 text-[9px] md:text-base font-semibold text-center md:text-right">
                      <div className="whitespace-nowrap">{"الدعارة"}</div>
                      <div className="whitespace-nowrap">{"العبيد"}</div>
                      <div className="whitespace-nowrap col-span-1 md:col-span-2 text-center">{"الموظفين الكفء"}</div>
                    </div>
                  </div>

                  {/* Center Column: Ruler */}
                  <div className="flex flex-col items-center justify-center gap-1">
                    <h3 className="text-[10px] md:text-lg font-bold text-[#A77C2D] mb-0 md:mb-1 whitespace-nowrap">{"الحاكم الحالي"}</h3>
                    <div className="text-[9px] md:text-lg font-bold whitespace-nowrap">{"الأمير جون"}</div>
                    <div className="text-[8px] md:text-xs opacity-80 whitespace-nowrap scale-90 md:scale-100 origin-top">
                      {"(تحت وصاية القائد نوح)"}
                    </div>
                  </div>

                  {/* Left Column: Symbol */}
                  <div className="flex flex-col items-center gap-1 md:border-r md:border-[#D4AF37]/50 md:pr-2">
                    <h3 className="text-[10px] md:text-lg font-bold text-[#A77C2D] mb-0 md:mb-1 whitespace-nowrap">{"الرمز"}</h3>
                    {/* Fox Icon - Flat Gold Color */}
                    <div
                      className="w-8 h-8 md:w-16 md:h-16 bg-[#D4AF37]"
                      style={{
                        maskImage: `url(${animalIcons.kingdomFox})`,
                        WebkitMaskImage: `url(${animalIcons.kingdomFox})`,
                        maskSize: 'contain',
                        WebkitMaskSize: 'contain',
                        maskRepeat: 'no-repeat',
                        WebkitMaskRepeat: 'no-repeat',
                        maskPosition: 'center',
                        WebkitMaskPosition: 'center'
                      }}
                    />
                  </div>

                </div>
              </div>
            ) : (
              // Generic layout for other realms
              <>
                <h2 className={cn(
                  'title-fantasy text-2xl md:text-3xl mb-4 text-center',
                  realm === 'demon' && 'text-demon-fire',
                )}>
                  {title}
                </h2>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed text-center font-arabic">
                  <TypewriterText text={description} speed={30} />
                </p>
              </>
            )}
          </MagicalScrollBox>
        )}
      </div>

      {/* Top Navigation Bar - Fixed 4 Kingdoms */}
      <div className={cn(
        "absolute top-24 md:top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center gap-4 md:gap-8 px-6 py-3 rounded-full md:backdrop-blur-md transition-all duration-300", // Moved down on mobile (top-28 -> top-24), removed blur on mobile
        realm === 'elven'
          ? "bg-[#FFFDF7]/90 border border-[#D4AF37]/50 shadow-[0_0_20px_rgba(212,175,55,0.4)]" // Ark Theme: Ivory + Gold
          : realm === 'demon'
            ? "bg-[#FFFBF2] border border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.2)]" // Desert Royal Theme: Ivory + Gold
            : realm === 'bear'
              ? "bg-white border border-cyan-100 shadow-[0_0_20px_rgba(173,216,230,0.5)]" // Tobal: Pure White + Ice Blue
              : "bg-black/40 border border-amber-500/30 shadow-[0_0_30px_rgba(0,0,0,0.5)]" // Default Dark Theme
      )}>
        {/* Kush (Snake) */}
        <button
          onClick={() => onPortalEnter('human')}
          className={cn(
            "relative group transition-all duration-300",
            realm === 'human'
              ? "scale-125 opacity-100"
              : realm === 'bear'
                ? "scale-100 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-110 md:hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" // Light Blue Hover
                : realm === 'demon'
                  ? "scale-100 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-110"
                  : "scale-100 opacity-50 hover:opacity-90 hover:scale-110"
          )}
        >
          <div className={cn("absolute -inset-2 bg-amber-500/20 rounded-full blur-md transition-opacity duration-300",
            realm === 'human' ? "opacity-100" : "opacity-0 group-hover:opacity-50"
          )} />
          <img
            src={animalIcons.kushSnake}
            alt="Land of Kush"
            loading="lazy"
            decoding="async"
            className={cn(
              "w-11 h-11 md:w-10 md:h-10 object-contain md:drop-shadow-[0_0_5px_rgba(245,158,11,0.8)]", // Shadow only on desktop
              (realm === 'demon' || realm === 'bear') && "sepia-[.3]" // Slight sepia for remaining color
            )}
          />
        </button>

        {/* Elven (Eagle) */}
        <button
          onClick={() => onPortalEnter('elven')}
          className={cn(
            "relative group transition-all duration-300",
            realm === 'elven'
              ? "scale-125 opacity-100"
              : realm === 'bear'
                ? "scale-100 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-110 md:hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" // Light Blue Hover
                : realm === 'demon'
                  ? "scale-100 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-110"
                  : "scale-100 opacity-50 hover:opacity-90 hover:scale-110"
          )}
        >
          <div className={cn("absolute -inset-2 bg-amber-500/20 rounded-full blur-md transition-opacity duration-300",
            realm === 'elven' ? "opacity-100" : "opacity-0 group-hover:opacity-50"
          )} />
          <img
            src={animalIcons.kingdomEagle}
            alt="Elven Realm"
            loading="lazy"
            decoding="async"
            className={cn(
              "w-11 h-11 md:w-10 md:h-10 object-contain md:drop-shadow-[0_0_5px_rgba(245,158,11,0.8)]", // Shadow only on desktop
              (realm === 'demon' || realm === 'bear') && "sepia-[.3]"
            )}
          />
        </button>

        {/* Demon (Fox) */}
        <button
          onClick={() => onPortalEnter('demon')}
          className={cn(
            "relative group transition-all duration-300",
            realm === 'demon'
              ? "scale-125 opacity-100"
              : realm === 'bear'
                ? "scale-100 opacity-50 hover:opacity-90 hover:scale-110 grayscale md:hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" // Light Blue Hover
                : "scale-100 opacity-50 hover:opacity-90 hover:scale-110"
          )}
        >
          <div className={cn("absolute -inset-2 bg-[#D4AF37]/30 rounded-full blur-md transition-opacity duration-300",
            realm === 'demon' ? "opacity-100" : "opacity-0 group-hover:opacity-50"
          )} />

          {realm === 'demon' ? (
            /* Flat Gold Fox Icon using Mask */
            <div
              className="w-11 h-11 md:w-10 md:h-10 bg-[#D4AF37]"
              style={{
                maskImage: `url(${animalIcons.kingdomFox})`,
                WebkitMaskImage: `url(${animalIcons.kingdomFox})`,
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskPosition: 'center'
              }}
            />
          ) : (
            <img
              src={animalIcons.kingdomFox}
              alt="Demon Realm"
              loading="lazy"
              decoding="async"
              className="w-11 h-11 md:w-10 md:h-10 object-contain md:drop-shadow-[0_0_5px_rgba(245,158,11,0.8)]"
            />
          )}
        </button>

        {/* Bear (Active) */}
        <button
          onClick={() => onPortalEnter('bear')}
          className={cn(
            "relative group transition-all duration-300",
            realm === 'bear'
              ? "scale-125 opacity-100"
              : realm === 'demon'
                ? "scale-100 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-110"
                : "scale-100 opacity-50 hover:opacity-90 hover:scale-110"
          )}
        >
          <div className={cn("absolute -inset-2 bg-cyan-400/30 rounded-full blur-md transition-opacity duration-300",
            realm === 'bear' ? "opacity-100" : "opacity-0 group-hover:opacity-50"
          )} />

          {realm === 'bear' ? (
            /* Flat Ice Blue Bear Icon using Mask */
            <div
              className="w-11 h-11 md:w-10 md:h-10 bg-[#376aa3]"
              style={{
                maskImage: `url(${animalIcons.kingdomBear})`,
                WebkitMaskImage: `url(${animalIcons.kingdomBear})`,
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskPosition: 'center'
              }}
            />
          ) : (
            <img
              src={animalIcons.kingdomBear}
              alt="Kingdom of Bear"
              loading="lazy"
              decoding="async"
              className={cn(
                "w-11 h-11 md:w-10 md:h-10 object-contain md:drop-shadow-[0_0_5px_rgba(245,158,11,0.8)]",
                realm === 'demon' && "sepia-[.3]"
              )}
            />
          )}
        </button>
      </div>
    </section >
  );
};

export default Realm3DScene;
