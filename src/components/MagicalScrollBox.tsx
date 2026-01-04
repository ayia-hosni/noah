import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MagicalScrollBoxProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'demon' | 'elven' | 'human' | 'bear';
}

const MagicalScrollBox = ({
  children,
  className,
  variant = 'default'
}: MagicalScrollBoxProps) => {
  const variantStyles = {
    // Global Royal Gold Theme for all frames
    default: 'before:from-amber-900/40 before:via-amber-600/30 before:to-amber-900/40 border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.2)]',
    demon: '!bg-none !bg-[#FFFBF2] !border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.2)] !text-[#3B2A12] !backdrop-blur-none before:!hidden', // Kal: Forced Ivory/Sand
    elven: 'bg-gradient-to-br from-slate-50/95 via-amber-50/90 to-slate-50/95 border-amber-400/60 shadow-[0_0_40px_rgba(251,191,36,0.3)] text-slate-800 backdrop-blur-xl', // Ark: Ivory/White + Gold
    human: 'before:from-amber-900/40 before:via-amber-600/30 before:to-amber-900/40 border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.2)]',
    bear: '!bg-none !bg-[#F0F8FF]/95 !border-amber-200/60 shadow-[0_0_20px_rgba(173,216,230,0.4)] text-cyan-900 backdrop-blur-none before:!hidden', // Tobal: Snow White + Ice Blue + Gold Border
  };

  const cornerColor = {
    default: 'border-primary/40',
    demon: 'border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)]', // Kal: Gold
    elven: 'border-amber-400/60 shadow-[0_0_15px_rgba(251,191,36,0.5)]', // Ark: Gold
    human: 'border-amber-500/60 shadow-[0_0_10px_rgba(245,158,11,0.4)]', // Gold/Royal for Kush
    bear: 'border-amber-200/60 shadow-[0_0_10px_rgba(173,216,230,0.4)]', // Tobal: Light Gold
  };

  const cornerClass = cornerColor[variant] || cornerColor.default;

  return (
    <div
      className={cn(
        'scroll-box rounded-lg animate-fade-in',
        variantStyles[variant],
        className
      )}
    >
      <div className="relative z-10">
        {children}
      </div>

      {/* Corner decorations */}
      <div className={cn("absolute top-2 right-2 w-4 h-4 border-t border-r", cornerClass)} />
      <div className={cn("absolute top-2 left-2 w-4 h-4 border-t border-l", cornerClass)} />
      <div className={cn("absolute bottom-2 right-2 w-4 h-4 border-b border-r", cornerClass)} />
      <div className={cn("absolute bottom-2 left-2 w-4 h-4 border-b border-l", cornerClass)} />
    </div>
  );
};

export default MagicalScrollBox;
