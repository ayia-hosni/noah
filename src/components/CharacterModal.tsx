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
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

            {/* Background Effects */}
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle at 50% 50%, rgba(147, 51, 234, 0.15) 0%, transparent 70%)'
                }}
            />

            {/* Modal Content Container */}
            <div
                className="relative w-[95vw] h-[90vh] max-w-[1400px] flex flex-col md:flex-row rounded-3xl overflow-hidden shadow-2xl border border-white/10"
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: 'linear-gradient(135deg, rgba(10,5,10,0.95) 0%, rgba(20,5,15,0.98) 100%)',
                    boxShadow: '0 20px 60px -10px rgba(0,0,0,0.8), 0 0 40px rgba(220, 20, 60, 0.1)'
                }}
            >
                {/* Mobile close button moved into the sidebar header for better mobile layout */}


                {/* Sidebar - Character List */}
                <div className="w-full md:w-[320px] flex-shrink-0 bg-black/40 border-b md:border-b-0 md:border-r border-white/5 md:flex md:flex-col relative overflow-hidden">

                    {/* Decorative Top/Side Glow */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-crimson-500/50 to-transparent md:h-full md:w-1 md:bg-gradient-to-b opacity-50" />

                    <div className="p-4 md:p-6 h-full flex flex-col">
                        {/* Header */}
                        <div className="flex flex-col md:flex-row items-start md:items-center mb-4 md:mb-8 px-2 md:px-0">
                            <button
                                onClick={onClose}
                                className="md:hidden self-start mb-2 p-2 rounded-full bg-black/40 hover:bg-crimson-600/40 border border-white/10 hover:border-crimson-500/50 transition-all duration-300"
                                aria-label="Close"
                            >
                                <X className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                            </button>

                            <h2 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-crimson-400 to-purple-400 font-arabic drop-shadow-sm">
                                شخصيات القصة
                            </h2>
                        </div>

                        {/* List Container */}
                        <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-y-auto pb-2 md:pb-0 scrollbar-hide md:pr-2">
                            {charactersData.map((character) => {
                                const isSelected = selectedCharacter.id === character.id;

                                return (
                                    <button
                                        key={character.id}
                                        onClick={() => handleCharacterSelect(character)}
                                        className={cn(
                                            'flex-shrink-0 w-20 md:w-full group relative overflow-hidden transition-all duration-500',
                                            'rounded-2xl border',
                                            isSelected
                                                ? 'bg-gradient-to-r from-crimson-900/30 to-purple-900/10 border-crimson-500/50'
                                                : 'bg-white/5 border-transparent hover:border-white/10 hover:bg-white/10'
                                        )}
                                    >

                                        {/* Mobile View: Vertical Icon + Name */}
                                        <div className="md:hidden flex flex-col items-center p-2 gap-2">
                                            <div className={cn(
                                                "w-14 h-14 rounded-full overflow-hidden border-2 transition-all duration-300",
                                                isSelected ? "border-crimson-500 shadow-[0_0_15px_rgba(220,20,60,0.5)]" : "border-gray-600 opacity-70"
                                            )}>
                                                <img src={character.image} alt={character.name} className="w-full h-full object-cover object-top" />
                                            </div>
                                            <span className={cn(
                                                "text-[10px] font-arabic line-clamp-1",
                                                isSelected ? "text-white" : "text-gray-400"
                                            )}>{character.name}</span>
                                        </div>

                                        {/* Desktop View: Horizontal Card */}
                                        <div className="hidden md:flex items-center gap-4 p-3">
                                            <div className={cn(
                                                "relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all duration-500",
                                                isSelected
                                                    ? "border-crimson-500 shadow-[0_0_20px_rgba(220,20,60,0.4)] scale-105"
                                                    : "border-gray-700 gray-0 hover:border-gray-500"
                                            )}>
                                                <img
                                                    src={character.image}
                                                    alt={character.name}
                                                    className={cn(
                                                        "w-full h-full object-cover object-top transition-transform duration-700",
                                                        isSelected ? "scale-110" : "scale-100 group-hover:scale-110"
                                                    )}
                                                />
                                            </div>

                                            <div className="flex-1 text-right">
                                                <h3 className={cn(
                                                    "font-arabic font-bold text-lg leading-tight transition-colors duration-300",
                                                    isSelected ? "text-crimson-300" : "text-gray-400 group-hover:text-gray-200"
                                                )}>
                                                    {character.name}
                                                </h3>
                                                <p className="text-xs text-gray-500 font-arabic mt-1">{character.realm}</p>
                                            </div>

                                            {/* Active Indicator Arrow */}
                                            {isSelected && (
                                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/4 bg-crimson-500 rounded-r-full shadow-[0_0_10px_rgba(220,20,60,0.8)]" />
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 relative overflow-hidden flex flex-col">
                    {/* Top Right Close Button (Desktop) */}
                    <button
                        onClick={onClose}
                        className="hidden md:flex absolute top-6 right-6 z-20 w-10 h-10 items-center justify-center rounded-full bg-black/20 hover:bg-crimson-600/20 border border-white/5 hover:border-crimson-500/50 transition-all duration-300 group backdrop-blur-md"
                    >
                        <X className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                    </button>

                    {/* Content Scroll Area */}
                    <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                        <div
                            className={cn(
                                "flex flex-col md:flex-row items-center md:items-start gap-8 p-6 md:p-12 transition-all duration-500",
                                isContentAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                            )}
                        >
                            {/* Character Image (Hero) */}
                            <div className="w-full md:w-1/3 flex justify-center md:sticky md:top-0">
                                <div className="relative group perspective-1000">
                                    {/* Back Glow */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-crimson-600/30 to-purple-600/30 rounded-[30px] blur-2xl transform scale-90 group-hover:scale-100 transition-transform duration-700" />

                                    <div className="relative w-64 md:w-full max-w-sm aspect-[3/4] rounded-[30px] overflow-hidden border border-white/10 shadow-2xl">
                                        <img
                                            src={selectedCharacter.image}
                                            alt={selectedCharacter.name}
                                            className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                                        />

                                        {/* Overlay Gradient */}
                                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                    </div>
                                </div>
                            </div>

                            {/* Details (RTL Text) */}
                            <div className="w-full md:w-2/3 text-right space-y-8" dir="rtl">
                                {/* Title Section */}
                                <div className="space-y-4 border-b border-white/5 pb-6">
                                    <div className="inline-flex flex-col items-end">
                                        <h1 className="text-4xl md:text-6xl font-bold text-white font-arabic drop-shadow-lg leading-tight">
                                            {selectedCharacter.name}
                                        </h1>
                                        <div className="h-1 w-24 bg-gradient-to-l from-crimson-500 to-transparent mt-2 rounded-full" />
                                    </div>

                                    <div className="flex flex-wrap gap-3 justify-end items-center">
                                        <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-purple-200 font-arabic">
                                            {selectedCharacter.type}
                                        </span>
                                        <span className="text-crimson-500 text-lg">•</span>
                                        <span className="text-gray-400 font-arabic text-lg">
                                            {selectedCharacter.realm}
                                        </span>
                                    </div>
                                </div>

                                {/* Info Section - Clean Inlined */}
                                <div className="space-y-6">
                                    {/* Description */}
                                    <div className="group">
                                        <div className="flex gap-3 text-lg leading-relaxed text-gray-300 font-arabic">
                                            <span className="font-bold text-crimson-400 flex-shrink-0">
                                                الوصف:
                                            </span>
                                            <span className="font-light">
                                                {selectedCharacter.description}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Profession */}
                                    <div className="group">
                                        <div className="flex gap-3 text-lg leading-relaxed text-gray-300 font-arabic">
                                            <span className="font-bold text-crimson-400 flex-shrink-0">
                                                المهنة:
                                            </span>
                                            <span className="font-light">
                                                {selectedCharacter.profession}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Role */}
                                    <div className="group">
                                        <div className="flex gap-3 text-lg leading-relaxed text-gray-300 font-arabic">
                                            <span className="font-bold text-crimson-400 flex-shrink-0">
                                                الدور:
                                            </span>
                                            <span className="font-light">
                                                {selectedCharacter.role}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Decorative "Signature" or Bottom Element */}
                                <div className="pt-8 opacity-40">
                                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default CharacterModal;
