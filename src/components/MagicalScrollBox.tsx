import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MagicalScrollBoxProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'demon' | 'elven' | 'human';
}

const MagicalScrollBox = ({ 
  children, 
  className,
  variant = 'default' 
}: MagicalScrollBoxProps) => {
  const variantStyles = {
    default: 'before:from-secondary/40 before:via-primary/20 before:to-secondary/40',
    demon: 'before:from-demon-fire/40 before:via-demon-ember/30 before:to-demon-fire/40',
    elven: 'before:from-elven-glow/40 before:via-accent/30 before:to-elven-glow/40',
    human: 'before:from-human-ash/40 before:via-human-smoke/30 before:to-human-ash/40',
  };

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
      <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-primary/40" />
      <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-primary/40" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-primary/40" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-primary/40" />
    </div>
  );
};

export default MagicalScrollBox;
