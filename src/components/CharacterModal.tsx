import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { charactersData, type Character } from '@/data/charactersData';
import { X } from 'lucide-react';

interface CharacterModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const landMap: Record<string, string> = {
    ark: 'من أرض آرك',
    koush: 'من أرض كوش',
    tobal: 'من أرض توبال',
    kal: 'من أرض كال',


    // We can add other lands here later
};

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
                animation: isEntering ? 'modal-entrance 0.5s ease-out' : 'none'
            }}
        >
            {/* Simple Dark Overlay */}
            <div className="absolute inset-0 bg-black/95" />

            {/* Modal Content Container */}
            <div
                className="relative w-[95vw] h-[90vh] max-w-[1400px] flex flex-col md:flex-row rounded-3xl overflow-hidden shadow-2xl border border-red-900/30"
                onClick={(e) => e.stopPropagation()}
                style={{
                    // Dark Charcoal Gray to Deep Blood Red
                    background: 'linear-gradient(135deg, #121212 0%, #1a0808 60%, #0a0000 100%)',
                    boxShadow: '0 0 50px rgba(139, 0, 0, 0.15)'
                }}
            >

                {/* Sidebar - Character List */}
                <div className="w-full md:w-[320px] flex-shrink-0 bg-[#0a0a0a]/90 border-b md:border-b-0 md:border-r border-red-900/20 md:flex md:flex-col relative overflow-hidden">

                    <div className="p-4 md:p-6 h-full flex flex-col">
                        {/* Header */}
                        <div className="flex flex-col md:flex-row items-center justify-between mb-4 md:mb-8 md:justify-end">
                            <h2 className="text-xl md:text-2xl font-bold text-red-600 font-arabic drop-shadow-sm ml-auto">
                                أخبار الأمم الأربعة
                            </h2>
                            <button
                                onClick={onClose}
                                className="md:hidden p-2 text-gray-400 hover:text-red-500 absolute left-4"
                                aria-label="Close"
                            >
                                <X className="w-5 h-5" />
                            </button>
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
                                            'flex-shrink-0 w-20 md:w-full group relative overflow-hidden transition-all duration-300',
                                            'rounded-xl border',
                                            isSelected
                                                ? 'bg-[#181818] border-red-600 shadow-[0_0_15px_rgba(220,20,60,0.3)]'
                                                : 'bg-transparent border-transparent hover:border-red-900/40 hover:bg-white/5'
                                        )}
                                    >
                                        {/* Mobile: Vertical */}
                                        <div className="md:hidden flex flex-col items-center p-2 gap-2">
                                            <div className={cn(
                                                "w-14 h-14 rounded-full overflow-hidden border-2 transition-all",
                                                isSelected ? "border-red-600 shadow-sm" : "border-gray-700 opacity-60"
                                            )}>
                                                <img src={character.image} alt={character.name} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
                                            </div>
                                            <span className={cn(
                                                "text-[10px] font-arabic line-clamp-1",
                                                isSelected ? "text-red-500" : "text-gray-500"
                                            )}>{character.name}</span>
                                        </div>

                                        {/* Desktop: Horizontal */}
                                        <div className="hidden md:flex items-center gap-4 p-3">
                                            <div className={cn(
                                                "w-12 h-12 rounded-lg overflow-hidden border transition-all duration-300",
                                                isSelected
                                                    ? "border-red-600 shadow-[0_0_10px_rgba(220,20,60,0.5)] scale-105"
                                                    : "border-gray-700 opacity-70 group-hover:border-red-900/30"
                                            )}>
                                                <img src={character.image} alt={character.name} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
                                            </div>

                                            <div className="flex-1 text-right">
                                                <h3 className={cn(
                                                    "font-arabic font-bold text-lg transition-colors duration-300",
                                                    isSelected ? "text-red-500" : "text-gray-400 group-hover:text-gray-300"
                                                )}>
                                                    {character.name}
                                                </h3>
                                                {/* Removed Realm Text as requested */}
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 relative overflow-hidden flex flex-col">

                    <button
                        onClick={onClose}
                        className="hidden md:flex absolute top-6 right-6 z-20 w-10 h-10 items-center justify-center rounded-full bg-black/40 hover:bg-red-900/20 border border-white/5 hover:border-red-500/30 transition-all duration-300 group"
                    >
                        <X className="w-5 h-5 text-gray-500 group-hover:text-red-400 transition-colors" />
                    </button>

                    <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-red-900/20 scrollbar-track-transparent">
                        <div
                            className={cn(
                                "flex flex-col md:flex-row items-center md:items-start gap-8 p-6 md:p-16 transition-all duration-500",
                                isContentAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                            )}
                        >

                            {/* Character Image (Left) */}
                            <div className="w-full md:w-1/3 flex justify-center md:sticky md:top-0">
                                <div className="relative group">
                                    {/* Image Container */}
                                    <div className="relative w-72 md:w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden border border-red-900/20 shadow-2xl bg-black">
                                        <img
                                            src={selectedCharacter.image}
                                            alt={selectedCharacter.name}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover object-top transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                                    </div>
                                </div>
                            </div>

                            {/* Info Section (Right - RTL) */}
                            <div className="w-full md:w-2/3 text-right space-y-10" dir="rtl">

                                {/* Header with Badge */}
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                    <div className="space-y-2 order-2 md:order-1">
                                        <h1 className="text-5xl md:text-7xl font-bold text-white font-arabic drop-shadow-lg relative inline-block">
                                            {selectedCharacter.name}
                                            {/* Underline */}
                                            <div className="h-1.5 w-1/3 bg-red-700 mt-2 rounded-full shadow-[0_0_15px_rgba(220,20,60,0.6)]" />
                                        </h1>
                                    </div>

                                    {/* Land Badge (Top Left of Info Box) */}
                                    <div className="order-1 md:order-2 self-start md:self-start">
                                        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-red-900/40 bg-red-950/20 backdrop-blur-sm shadow-sm group hover:border-red-600/50 transition-colors">
                                            <span className="text-xs md:text-sm font-arabic text-red-400 font-medium">
                                                {landMap[selectedCharacter.land] || 'غير معروف'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Latest News Section */}
                                <div className="mt-8">
                                    <h3 className="text-2xl font-bold text-red-600 mb-6 font-arabic drop-shadow-sm border-b border-red-900/30 pb-3 inline-block">
                                        آخر الأخبار
                                    </h3>

                                    <div className="bg-[#121212] border border-red-900/30 rounded-xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.4)] relative overflow-hidden group hover:border-red-800/50 transition-colors duration-500">
                                        {/* Corner Accent */}
                                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-red-900/10 to-transparent pointer-events-none" />

                                        <div className="text-gray-300 text-lg md:text-xl leading-loose font-arabic whitespace-pre-line relative z-10 font-light">
                                            {selectedCharacter.news}
                                        </div>
                                    </div>
                                </div>

                                {/* Noah's Quote Section */}
                                {selectedCharacter.id === 'القائد الأعلى نوح' && (
                                    <div className="mt-8">
                                        <h3 className="text-2xl font-bold text-red-600 mb-6 font-arabic drop-shadow-sm border-b border-red-900/30 pb-3 inline-block">
                                            على لسان القائد نوح
                                        </h3>

                                        <div className="bg-[#121212] border border-red-900/30 rounded-xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.4)] relative overflow-hidden group hover:border-red-800/50 transition-colors duration-500">
                                            {/* Corner Accent */}
                                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-red-900/10 to-transparent pointer-events-none" />

                                            <div className="text-gray-300 text-lg md:text-xl leading-loose font-arabic whitespace-pre-line relative z-10 font-light">
                                                لم أعد أفرّق بين العدل والانتقام، ولا بين النجاة والنجاسة.
                                                كل ما أعرفه أن الدم لا يختفي، حتى حين يُغسَل بالقوانين، وأن الخوف إذا تعلّم النطق سمّى نفسه نظامًا.
                                                قالوا إن ما أفعله ضرورة، وإن القسوة أحيانًا شكلٌ أرقى من الرحمة، لكنهم لم يقفوا يومًا داخل رأسي ليروا كم مقبرة شُيّدت هناك.
                                                أنا لا أبحث عن خلاص، ولا أطلب غفرانًا…
                                                أنا فقط أُكمِل ما بدأه العالم حين قرر أن ينجو بأي ثمن.
                                            </div>
                                        </div>
                                    </div>
                                )}

                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CharacterModal;
