import { useState, useEffect } from 'react';
import TypewriterText from './TypewriterText';
import ParticleBackground from './ParticleBackground';
import MagicalScrollBox from './MagicalScrollBox';

interface LandingSectionProps {
  onEnter: () => void;
}

const LandingSection = ({ onEnter }: LandingSectionProps) => {
  const [showButton, setShowButton] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-void">
      {/* Background Blur Layer */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(280_40%_10%_/_0.4)_0%,_transparent_70%)]" />
      
      {/* Smoke/Fog Animation */}
      <div className="absolute inset-0 opacity-30">
        <div 
          className="absolute inset-0 bg-gradient-to-t from-transparent via-secondary/10 to-transparent smoke-layer"
          style={{ filter: 'blur(40px)' }}
        />
      </div>
      
      {/* Floating Particles */}
      <ParticleBackground count={60} type="dust" />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(260_40%_3%)_100%)]" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <MagicalScrollBox className="mb-8">
          <h1 className="title-fantasy text-4xl md:text-6xl lg:text-7xl mb-8 text-foreground">
            <span className="text-primary">ابن</span>{' '}
            <span className="text-secondary-glow">عالَمَين</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed font-arabic">
            <TypewriterText 
              text="ثلاثة عوالم تقف جميعُها على حافة الانهيار…"
              speed={60}
              onComplete={() => setShowButton(true)}
            />
          </p>
        </MagicalScrollBox>
        
        {/* Enter Button */}
        <div className={`transition-all duration-1000 ${showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button
            onClick={onEnter}
            className="btn-mystical rounded-lg text-foreground transition-all duration-300"
          >
            <span className="relative z-10 font-arabic">ادخل العالم</span>
          </button>
        </div>
      </div>
      
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default LandingSection;
