import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import aboutBg from '@/assets/about-bg.png';
import book3d from '@/assets/book-3d.png';

interface AboutBookProps {
  onBackToRealms: () => void;
}

const AboutBook = ({ onBackToRealms }: AboutBookProps) => {
  const [visibleLines, setVisibleLines] = useState(0);

  const summaryLines = [
    'الكتاب الذي يكشف سرَّ صراعِ العوالم الثلاثة…',
    'التي تقف جميعُها على حافة الانهيار.',
    '',
    'عالم البشر، الغارق في أطماعه وصراعاته التي لا تنتهي.',
    'وعالم الجان، الأسيرُ لماضيه الممزق ودماء أسلافه التي لم تجف بعد.',
    'وأورفالم، حيثُ الشياطين لا تعرف سوى الكراهية والفوضى.',
    '',
    'كل عالم يزعمُ السعي وراء السلام، لكن ما يُسمّى بالسلام لم يكن يومًا سوى كذبة…',
    'قناعٌ هشّ يُخفي وجهًا مشوَّهًا بالحروب والمؤامرات.',
    '',
    'فالتحالفات تنهار قبل أن تكتمل، والدماء تسيل بلا نهاية،',
    'والظلام يتمدّد ليبتلع كل ما يقف في طريقه.',
    '',
    'وفي خضمّ هذه الفوضى يبقى سؤال واحد يطارد الجميع:',
    'هل يمكن أن تولد لحظةُ توازنٍ في عالمٍ لا يعرف سوى الحرب؟',
    'أم أن النهاية كُتبت منذ البداية… منذ لحظة نشأة التاريخ؟',
  ];

  useEffect(() => {
    if (visibleLines < summaryLines.length) {
      const timer = setTimeout(() => {
        setVisibleLines(prev => prev + 1);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [visibleLines, summaryLines.length]);

  return (
    <section 
      id="about-book"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${aboutBg})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Animated Particles */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `radial-gradient(circle, hsl(${280 + Math.random() * 40} 70% 60% / 0.8), transparent)`,
            animation: `floatParticle ${8 + Math.random() * 6}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
      
      {/* Floating Book */}
      <div 
        className="absolute z-10 pointer-events-none"
        style={{
          right: '5%',
          top: '50%',
          transform: 'translateY(-50%)',
          animation: 'bookFloat 6s ease-in-out infinite, bookGlow 3s ease-in-out infinite',
        }}
      >
        <div className="relative">
          {/* Book Glow Effect */}
          <div 
            className="absolute inset-0 blur-3xl opacity-60"
            style={{
              background: 'radial-gradient(circle, hsl(280 60% 50% / 0.6), hsl(320 70% 40% / 0.3), transparent)',
              transform: 'scale(1.5)',
            }}
          />
          <img 
            src={book3d} 
            alt="ابن عالمين - أسطورة العهد والناو"
            className="relative w-64 md:w-80 lg:w-96 drop-shadow-2xl"
            style={{
              filter: 'drop-shadow(0 0 30px hsl(280 60% 50% / 0.5)) drop-shadow(0 0 60px hsl(320 70% 40% / 0.3))',
            }}
          />
        </div>
      </div>

      {/* Summary Content */}
      <div className="relative z-20 max-w-2xl mx-auto px-6 py-12" style={{ marginRight: '35%' }}>
        {/* Decorative Top */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-ancient-gold to-transparent" />
          <span className="text-ancient-gold text-3xl" style={{ animation: 'runeGlow 2s ease-in-out infinite' }}>✦</span>
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-ancient-gold to-transparent" />
        </div>

        {/* Summary Lines */}
        <div className="space-y-3 text-center font-arabic" dir="rtl">
          {summaryLines.map((line, index) => (
            <p
              key={index}
              className={cn(
                'transition-all duration-700 text-lg md:text-xl leading-relaxed',
                line === '' ? 'h-4' : '',
                index === 0 || index === 1 
                  ? 'text-ancient-gold font-bold text-xl md:text-2xl' 
                  : 'text-foreground/90',
                index >= 13 ? 'text-crimson-400 italic' : '',
                visibleLines > index 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-4'
              )}
              style={{
                textShadow: index === 0 || index === 1 
                  ? '0 0 20px hsl(45 80% 50% / 0.5)' 
                  : index >= 13 
                    ? '0 0 15px hsl(0 70% 50% / 0.4)'
                    : 'none',
              }}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Decorative Bottom */}
        <div 
          className={cn(
            'flex items-center justify-center gap-4 mt-10 transition-all duration-700',
            visibleLines >= summaryLines.length ? 'opacity-100' : 'opacity-0'
          )}
        >
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-crimson-500 to-transparent" />
          <span className="text-crimson-400 text-2xl">⚔️</span>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-crimson-500 to-transparent" />
        </div>

        {/* Back Button */}
        <div 
          className={cn(
            'flex justify-center mt-10 transition-all duration-700',
            visibleLines >= summaryLines.length ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          <button
            onClick={onBackToRealms}
            className={cn(
              'px-8 py-4 font-bold rounded-lg font-arabic',
              'bg-secondary/30 border border-ancient-gold/50',
              'text-ancient-gold hover:text-foreground',
              'hover:bg-secondary/50 transition-all duration-300',
              'hover:shadow-[0_0_30px_hsl(45_80%_50%/_0.3)]'
            )}
          >
            العودة للعوالم
          </button>
        </div>
      </div>
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_hsl(260_40%_3%)_100%)] pointer-events-none" />

      {/* Animations */}
      <style>{`
        @keyframes bookFloat {
          0%, 100% { transform: translateY(-50%) translateX(0) rotate(0deg); }
          25% { transform: translateY(-52%) translateX(5px) rotate(1deg); }
          50% { transform: translateY(-48%) translateX(-3px) rotate(-0.5deg); }
          75% { transform: translateY(-51%) translateX(2px) rotate(0.5deg); }
        }
        
        @keyframes bookGlow {
          0%, 100% { filter: drop-shadow(0 0 30px hsl(280 60% 50% / 0.5)) drop-shadow(0 0 60px hsl(320 70% 40% / 0.3)); }
          50% { filter: drop-shadow(0 0 50px hsl(280 60% 60% / 0.7)) drop-shadow(0 0 80px hsl(320 70% 50% / 0.5)); }
        }
        
        @keyframes floatParticle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.6; }
          50% { transform: translateY(-30px) translateX(10px); opacity: 1; }
        }
        
        @keyframes runeGlow {
          0%, 100% { opacity: 0.7; text-shadow: 0 0 10px hsl(45 80% 50% / 0.5); }
          50% { opacity: 1; text-shadow: 0 0 25px hsl(45 80% 60% / 0.8); }
        }
      `}</style>
    </section>
  );
};

export default AboutBook;
