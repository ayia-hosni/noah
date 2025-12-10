import { useState } from 'react';
import TypewriterText from './TypewriterText';
import MagicalScrollBox from './MagicalScrollBox';
import ParticleBackground from './ParticleBackground';
import { cn } from '@/lib/utils';

interface FateQuestionProps {
  onBackToRealms: () => void;
}

const FateQuestion = ({ onBackToRealms }: FateQuestionProps) => {
  const [showButtons, setShowButtons] = useState(false);
  const [showFate, setShowFate] = useState(false);
  const [fateText, setFateText] = useState('');

  const fates = [
    'في نهاية المطاف، يلتقي الضوء بالظلام… ويولد شيء جديد.',
    'الحرب لا تنتهي… بل تتحول إلى شكل آخر من الصراع.',
    'السلام وهم عابر… والدمار هو القدر المحتوم.',
    'البطل وحده من يملك القرار… لكن الثمن باهظ.',
    'ثلاثة عوالم تتحد… أو تفنى معاً.',
  ];

  const revealFate = () => {
    const randomFate = fates[Math.floor(Math.random() * fates.length)];
    setFateText(randomFate);
    setShowFate(true);
  };

  return (
    <section 
      id="fate-question"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-void" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(280_50%_15%_/_0.3)_0%,_transparent_50%)]" />
      
      {/* Spotlight Effect */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 
                   bg-[radial-gradient(ellipse_at_center,_hsl(45_80%_60%_/_0.1)_0%,_transparent_70%)]
                   animate-glow-pulse"
      />
      
      {/* Particles */}
      <ParticleBackground count={40} type="magic" />
      
      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        {!showFate ? (
          <>
            <MagicalScrollBox className="mb-8">
              <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed font-arabic">
                <TypewriterText 
                  text="هل يمكن أن تُولد لحظة توازن في عالم لا يعرف سوى الحرب؟ أم أن النهاية قد كُتبت منذ البداية؟"
                  speed={50}
                  onComplete={() => setShowButtons(true)}
                />
              </p>
            </MagicalScrollBox>
            
            {/* Buttons */}
            <div className={cn(
              'flex flex-col sm:flex-row gap-4 justify-center',
              'transition-all duration-1000',
              showButtons ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            )}>
              <button
                onClick={revealFate}
                className="btn-mystical rounded-lg text-foreground"
              >
                <span className="font-arabic">اكتشف المصير</span>
              </button>
              
              <button
                onClick={onBackToRealms}
                className={cn(
                  'px-8 py-4 font-bold text-lg rounded-lg',
                  'bg-secondary/30 border border-secondary/50',
                  'text-foreground/80 hover:text-foreground',
                  'hover:bg-secondary/50 transition-all duration-300',
                  'hover:shadow-glow-purple'
                )}
              >
                <span className="font-arabic">العودة للعوالم</span>
              </button>
            </div>
          </>
        ) : (
          <div className="animate-fade-in-up">
            <MagicalScrollBox>
              <div className="text-ancient-gold text-5xl mb-6">✦</div>
              <p className="text-xl md:text-2xl text-foreground leading-relaxed font-arabic mb-8">
                <TypewriterText text={fateText} speed={60} />
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <button
                  onClick={() => {
                    setShowFate(false);
                    setShowButtons(false);
                  }}
                  className="btn-mystical rounded-lg text-foreground"
                >
                  <span className="font-arabic">اسأل مجدداً</span>
                </button>
                
                <button
                  onClick={onBackToRealms}
                  className={cn(
                    'px-8 py-4 font-bold rounded-lg',
                    'bg-secondary/30 border border-secondary/50',
                    'text-foreground/80 hover:text-foreground',
                    'hover:bg-secondary/50 transition-all duration-300'
                  )}
                >
                  <span className="font-arabic">العودة للعوالم</span>
                </button>
              </div>
            </MagicalScrollBox>
          </div>
        )}
      </div>
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_hsl(260_40%_3%)_100%)] pointer-events-none" />
    </section>
  );
};

export default FateQuestion;
