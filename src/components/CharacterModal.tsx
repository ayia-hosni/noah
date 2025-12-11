import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { charactersData, type Character } from '@/data/charactersData';
import { X } from 'lucide-react';

interface CharacterModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CharacterModal = ({ isOpen, onClose }: CharacterModalProps) => {
    const [selectedCharacter, setSelectedCharacter] = useState<Character>(charactersData[0]);
    const [isContentAnimating, setIsContentAnimating] = useState(false);
    const [isEntering, setIsEntering] = useState(false);

    // Handle entrance animation
    useEffect(() => {
        if (isOpen) {
            setIsEntering(true);
        }
    }, [isOpen]);

    // Handle escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    // Smooth crossfade transition when character changes
    const handleCharacterSelect = (character: Character) => {
        if (character.id === selectedCharacter.id) return;

        setIsContentAnimating(true);
        setTimeout(() => {
            setSelectedCharacter(character);
            setTimeout(() => {
                setIsContentAnimating(false);
            }, 50);
        }, 300);
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            onClick={onClose}
            style={{
                animation: isEntering ? 'modal-entrance 0.6s cubic-bezier(0.16, 1, 0.3, 1)' : 'none'
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

            {/* Volumetric Fog Effect - Simplified */}
            <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at 50% 50%, rgba(147, 51, 234, 0.2) 0%, transparent 60%)'
                }}
            />

            {/* Floating Crimson Particles - Reduced count */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-crimson-500/60"
                        style={{
                            left: `${(i * 17) % 100}%`,
                            bottom: '0',
                            animation: `float-particle-crimson ${10 + i * 2}s linear infinite`,
                            animationDelay: `${i * 1.5}s`
                        }}
                    />
                ))}
            </div>

            {/* Modal Content Container */}
            <div
                className="relative w-[95vw] h-[90vh] max-w-[1600px] flex flex-col md:flex-row-reverse rounded-2xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: 'linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0d0015 100%)'
                }}
            >
                {/* Sidebar - Character List (RIGHT SIDE for RTL desktop, TOP for mobile) */}
                <div className="w-full md:w-80 h-[35vh] md:h-full flex-shrink-0 bg-gradient-to-b from-gray-950 via-purple-950/20 to-black border-b md:border-b-0 md:border-l border-crimson-600/20 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-crimson-600/50">
                    <div className="p-4 md:p-5">
                        <h2 className="text-xl md:text-2xl font-bold text-crimson-400 mb-4 md:mb-6 font-arabic text-center drop-shadow-[0_0_10px_rgba(220,20,60,0.5)]">
                            شخصيات القصة
                        </h2>

                        <div className="space-y-3">
                            {charactersData.map((character) => {
                                const isSelected = selectedCharacter.id === character.id;

                                return (
                                    <button
                                        key={character.id}
                                        onClick={() => handleCharacterSelect(character)}
                                        className={cn(
                                            'w-full p-3 md:p-4 rounded-lg transition-all duration-300 relative',
                                            'flex items-center gap-3 group',
                                            'border',
                                            isSelected
                                                ? 'bg-crimson-600/20 border-crimson-500'
                                                : 'bg-gray-900/50 border-gray-800 hover:border-crimson-500/50 hover:bg-gray-900'
                                        )}
                                        style={{
                                            animation: isSelected ? 'crimson-glow-pulse 2s ease-in-out infinite' : 'none'
                                        }}
                                    >
                                        {/* Vertical Crimson Selection Bar */}
                                        {isSelected && (
                                            <div
                                                className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-crimson-500 to-transparent"
                                                style={{
                                                    boxShadow: '0 0 10px rgba(220, 20, 60, 0.8)'
                                                }}
                                            />
                                        )}

                                        {/* Character Thumbnail */}
                                        <div className={cn(
                                            'w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden flex-shrink-0',
                                            'ring-2 transition-all duration-300',
                                            isSelected
                                                ? 'ring-crimson-500 shadow-[0_0_20px_rgba(220,20,60,0.6)]'
                                                : 'ring-gray-700 group-hover:ring-crimson-500/70'
                                        )}>
                                            <img
                                                src={character.image}
                                                alt={character.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        {/* Character Name */}
                                        <div className="flex-1 text-right">
                                            <p className={cn(
                                                'font-arabic font-bold text-sm md:text-base transition-colors',
                                                isSelected
                                                    ? 'text-crimson-300'
                                                    : 'text-gray-300 group-hover:text-crimson-400'
                                            )}>
                                                {character.name}
                                            </p>
                                            <p className="text-[10px] md:text-xs text-gray-500 font-arabic mt-0.5">
                                                {character.realm}
                                            </p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Main Content - Character Details (LEFT SIDE for RTL) */}
                <div className="flex-1 bg-gradient-to-br from-black via-purple-950/10 to-black overflow-y-auto relative h-[55vh] md:h-full">
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 left-4 md:top-6 md:left-6 z-20 p-2 md:p-3 rounded-lg bg-gray-900/80 hover:bg-crimson-600/30 border border-gray-800 hover:border-crimson-500 transition-all duration-300 group backdrop-blur-sm"
                    >
                        <X className="w-5 h-5 md:w-6 md:h-6 text-gray-400 group-hover:text-crimson-400 transition-colors" />
                    </button>

                    {/* Content with Crossfade Animation */}
                    <div
                        className={cn(
                            'p-4 md:p-10 transition-opacity duration-300',
                            isContentAnimating && 'opacity-0'
                        )}
                    >
                        {/* Character Image */}
                        <div className="mb-6 md:mb-10 flex justify-center">
                            <div className="relative group w-full max-w-sm md:max-w-none md:w-auto">
                                {/* Glow Effect */}
                                <div className="absolute inset-0 bg-gradient-to-b from-crimson-600/30 to-purple-600/30 rounded-3xl blur-3xl group-hover:blur-[60px] transition-all duration-700" />
                                <img
                                    src={selectedCharacter.image}
                                    alt={selectedCharacter.name}
                                    className="relative w-full aspect-[3/4] md:w-96 md:h-[480px] object-cover rounded-3xl border-2 border-crimson-500/60 shadow-2xl"
                                />
                            </div>
                        </div>

                        {/* Character Info */}
                        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8 pb-10">
                            {/* Name & Title */}
                            <div className="text-center space-y-2 md:space-y-3 pb-4 md:pb-6 border-b border-crimson-600/30">
                                <h1
                                    className="text-4xl md:text-6xl font-bold font-fantasy drop-shadow-[0_0_20px_rgba(220,20,60,0.7)]"
                                    style={{
                                        color: '#DC143C',
                                        textShadow: '0 0 30px rgba(220, 20, 60, 0.8), 0 0 60px rgba(220, 20, 60, 0.4)'
                                    }}
                                >
                                    {selectedCharacter.name}
                                </h1>
                                <p className="text-purple-300 text-lg md:text-2xl font-arabic">
                                    {selectedCharacter.power}
                                </p>
                            </div>

                            {/* Realm Badge */}
                            <div className="flex justify-center">
                                <span className="px-6 py-2 md:px-8 md:py-3 bg-gradient-to-r from-crimson-600/30 to-purple-600/30 border-2 border-crimson-500/60 rounded-full text-crimson-300 font-arabic text-base md:text-lg shadow-[0_0_20px_rgba(220,20,60,0.4)]">
                                    {selectedCharacter.realm}
                                </span>
                            </div>

                            {/* Scroll-like Info Boxes */}
                            <div className="space-y-4 md:space-y-6">
                                {/* Description */}
                                <div className="scroll-box">
                                    <h3 className="text-xl md:text-2xl font-bold text-crimson-400 mb-3 md:mb-4 font-arabic">
                                        نبذة
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed font-arabic text-right text-base md:text-lg">
                                        {selectedCharacter.description}
                                    </p>
                                </div>

                                {/* Personality - NEW */}
                                <div className="scroll-box">
                                    <h3 className="text-xl md:text-2xl font-bold text-purple-400 mb-3 md:mb-4 font-arabic">
                                        الشخصية
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed font-arabic text-right text-base md:text-lg">
                                        {selectedCharacter.personality}
                                    </p>
                                </div>

                                {/* Lore */}
                                <div className="scroll-box">
                                    <h3 className="text-xl md:text-2xl font-bold text-crimson-400 mb-3 md:mb-4 font-arabic">
                                        القصة
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed font-arabic text-right text-base md:text-lg">
                                        {selectedCharacter.lore}
                                    </p>
                                </div>

                                {/* Role - NEW */}
                                <div className="scroll-box">
                                    <h3 className="text-xl md:text-2xl font-bold text-purple-400 mb-3 md:mb-4 font-arabic">
                                        الدور في الصراع
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed font-arabic text-right text-base md:text-lg">
                                        {selectedCharacter.role}
                                    </p>
                                </div>

                                {/* Abilities */}
                                <div className="scroll-box">
                                    <h3 className="text-xl md:text-2xl font-bold text-crimson-400 mb-4 md:mb-5 font-arabic">
                                        القدرات
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                        {selectedCharacter.abilities.map((ability, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-3 p-3 md:p-4 bg-gray-950/60 rounded-lg border border-gray-800 hover:border-crimson-500/60 transition-all group"
                                            >
                                                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-crimson-500 group-hover:shadow-[0_0_10px_rgba(220,20,60,0.8)] transition-all" />
                                                <span className="text-gray-300 font-arabic text-right flex-1 text-base md:text-lg">
                                                    {ability}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CharacterModal;
