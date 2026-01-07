import { useState, useEffect, useCallback, useRef } from 'react';
import { cn } from '@/lib/utils';
import heroCharacter from '@/assets/hero-character.jpg';

interface Position {
  x: number;
  y: number;
}

interface GameCharacterProps {
  onOpenMap: () => void;
  boundaries: { minX: number; maxX: number; minY: number; maxY: number };
  portalPositions?: { realm: string; x: number; y: number }[];
  onPortalEnter?: (realm: string) => void;
}

const GameCharacter = ({
  onOpenMap,
  boundaries,
  portalPositions = [],
  onPortalEnter
}: GameCharacterProps) => {
  const [position, setPosition] = useState<Position>({ x: 50, y: 70 });
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [isMoving, setIsMoving] = useState(false);
  const moveSpeed = 2;
  const keysPressed = useRef<Set<string>>(new Set());
  const touchStartRef = useRef<Position | null>(null);
  const animationFrameRef = useRef<number>();

  // Check portal collision
  const checkPortalCollision = useCallback((pos: Position) => {
    for (const portal of portalPositions) {
      const distance = Math.sqrt(
        Math.pow(pos.x - portal.x, 2) + Math.pow(pos.y - portal.y, 2)
      );
      if (distance < 8) {
        onPortalEnter?.(portal.realm);
        return true;
      }
    }
    return false;
  }, [portalPositions, onPortalEnter]);

  // Movement logic
  const updatePosition = useCallback(() => {
    const keys = keysPressed.current;
    let dx = 0;
    let dy = 0;

    if (keys.has('ArrowLeft') || keys.has('a')) {
      dx -= moveSpeed;
      setDirection('left');
    }
    if (keys.has('ArrowRight') || keys.has('d')) {
      dx += moveSpeed;
      setDirection('right');
    }
    if (keys.has('ArrowUp') || keys.has('w')) {
      dy -= moveSpeed;
    }
    if (keys.has('ArrowDown') || keys.has('s')) {
      dy += moveSpeed;
    }

    if (dx !== 0 || dy !== 0) {
      setIsMoving(true);
      setPosition(prev => {
        const newX = Math.max(boundaries.minX, Math.min(boundaries.maxX, prev.x + dx));
        const newY = Math.max(boundaries.minY, Math.min(boundaries.maxY, prev.y + dy));
        const newPos = { x: newX, y: newY };
        checkPortalCollision(newPos);
        return newPos;
      });
    } else {
      setIsMoving(false);
    }

    animationFrameRef.current = requestAnimationFrame(updatePosition);
  }, [boundaries, checkPortalCollision]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'a', 'd', 'w', 's'].includes(e.key)) {
        e.preventDefault();
        keysPressed.current.add(e.key);
      }
      if (e.key === 'm' || e.key === 'M' || e.key === ' ') {
        onOpenMap();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.key);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    animationFrameRef.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [onOpenMap, updatePosition]);

  // Touch controls
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;

    const touch = e.touches[0];
    const dx = (touch.clientX - touchStartRef.current.x) * 0.1;
    const dy = (touch.clientY - touchStartRef.current.y) * 0.1;

    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      setIsMoving(true);
      if (dx > 0) setDirection('right');
      if (dx < 0) setDirection('left');

      setPosition(prev => {
        const newX = Math.max(boundaries.minX, Math.min(boundaries.maxX, prev.x + dx));
        const newY = Math.max(boundaries.minY, Math.min(boundaries.maxY, prev.y + dy));
        const newPos = { x: newX, y: newY };
        checkPortalCollision(newPos);
        return newPos;
      });

      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleTouchEnd = () => {
    touchStartRef.current = null;
    setIsMoving(false);
  };

  return (
    <div
      className="absolute z-30 cursor-pointer touch-none select-none"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(-50%, -50%) scaleX(${direction === 'left' ? -1 : 1})`,
        transition: 'transform 0.1s ease-out',
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onClick={onOpenMap}
    >
      {/* Character Shadow */}
      <div
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-black/40 rounded-full blur-sm"
        style={{ transform: `scaleX(${direction === 'left' ? -1 : 1})` }}
      />

      {/* Character */}
      <div
        className={cn(
          'w-20 h-28 md:w-24 md:h-32 rounded-lg overflow-hidden',
          'border-2 border-secondary/50 shadow-glow-purple',
          'transition-all duration-200',
          isMoving && 'animate-bounce'
        )}
      >
        <img
          src={heroCharacter}
          alt="البطل"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top"
          draggable={false}
        />
      </div>

      {/* Glow Effect */}
      <div className={cn(
        'absolute -inset-3 bg-secondary/30 rounded-full blur-xl -z-10',
        isMoving && 'animate-glow-pulse'
      )} />
    </div>
  );
};

export default GameCharacter;
