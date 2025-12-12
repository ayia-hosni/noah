import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  color: string;
}

interface ParticleBackgroundProps {
  count?: number;
  type?: 'dust' | 'ember' | 'magic';
  className?: string;
}

const ParticleBackground = ({
  count = 30, // Reduced from 50 for better performance
  type = 'dust',
  className = ''
}: ParticleBackgroundProps) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const colors = {
      dust: ['hsl(45 20% 70% / 0.3)', 'hsl(280 30% 60% / 0.2)', 'hsl(0 0% 80% / 0.2)'],
      ember: ['hsl(10 90% 50% / 0.6)', 'hsl(25 100% 50% / 0.5)', 'hsl(40 100% 50% / 0.4)'],
      magic: ['hsl(180 70% 50% / 0.4)', 'hsl(280 60% 60% / 0.3)', 'hsl(160 60% 50% / 0.3)'],
    };

    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      opacity: Math.random() * 0.5 + 0.2,
      duration: Math.random() * 10 + 5,
      delay: Math.random() * 5,
      color: colors[type][Math.floor(Math.random() * colors[type].length)],
    }));

    setParticles(newParticles);
  }, [count, type]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            filter: type === 'ember' ? 'blur(1px)' : 'none',
            boxShadow: type === 'ember'
              ? `0 0 ${particle.size * 2}px ${particle.color}`
              : type === 'magic'
                ? `0 0 ${particle.size}px ${particle.color}`
                : 'none',
            willChange: 'transform, opacity',
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
          }}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;
