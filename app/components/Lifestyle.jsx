'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const lifestyleCards = [
    {
        id: 1,
        title: "Health Ingenious",
        description: "Championing wellness and sustainable healthy living.",
        image: "https://i.postimg.cc/DwZjKn7Z/health.png",
        link: "/lifestyle/health-ingenious"
    },
    {
        id: 2,
        title: "Tech Enthusiast",
        description: "Embracing future technologies to solve today's problems.",
        image: "https://i.postimg.cc/3NtLJY6Q/ABP_7075_copy.jpg",
        link: "/lifestyle/tech-enthusiast"
    },
    {
        id: 3,
        title: "Business Philosopher",
        description: "Foreseeing market trends and driving economic growth.",
        image: "https://i.postimg.cc/KcsDCzGZ/business-Img.webp",
        link: "/lifestyle/business-philosopher"
    },
    {
        id: 4,
        title: "Family Values",
        description: "Building a legacy of love, support, and family values.",
        image: "https://i.postimg.cc/9QM8jCcr/family_Values.jpg",
        link: "/lifestyle/family-values"
    },
];

export default function Lifestyle() {
    const router = useRouter();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDesktop, setIsDesktop] = useState(true);
    const [loading, setLoading] = useState(true);
    const [cards, setCards] = useState([]);

    // Drag/Swipe State
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [currentTranslateX, setCurrentTranslateX] = useState(0);
    const [dragDistance, setDragDistance] = useState(0);
    const sliderRef = useRef(null);

    useEffect(() => {
        const fetchCards = async () => {
            try {
                const res = await fetch('/api/admin/lifestyle');
                const result = await res.json();
                if (result.success) {
                    setCards(result.data);
                }
            } catch (error) {
                console.error("Failed to fetch lifestyle cards:", error);
            } finally {
                setLoading(false);
            }
        };

        const handleResize = () => {
            setIsDesktop(window.innerWidth >= 1024);
        };

        fetchCards();
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    if (loading) return null;
    if (cards.length === 0) return null;

    const cardsPerView = isDesktop ? 3 : 1;
    const maxIndex = Math.max(0, cards.length - cardsPerView);

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleNext = () => {
        if (currentIndex < maxIndex) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    // Drag Methods
    const handleDragStart = (e) => {
        setIsDragging(true);
        setStartX(e.type.includes('mouse') ? e.clientX : e.touches[0].clientX);
        setDragDistance(0);
    };

    const handleDragMove = (e) => {
        if (!isDragging) return;

        const currentX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
        const diff = currentX - startX;
        setDragDistance(Math.abs(diff));
        setCurrentTranslateX(diff);
    };

    const handleDragEnd = () => {
        setIsDragging(false);
        const threshold = 50;

        if (currentTranslateX < -threshold && currentIndex < maxIndex) {
            handleNext();
        } else if (currentTranslateX > threshold && currentIndex > 0) {
            handlePrev();
        }

        setCurrentTranslateX(0);
    };

    const handleCardClick = (link) => {
        if (dragDistance < 5) {
            router.push(link);
        }
    };

    return (
        <section className="relative py-6 md:py-10 bg-white overflow-hidden" id="lifestyle">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 mb-6 md:mb-10">
                    <div className="max-w-2xl space-y-4 text-center md:text-left">
                        <h2 className="text-4xl md:text-6xl font-bold text-slate-900 leading-[1.1]">
                            Life<span className="ml-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Style</span>
                        </h2>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="hidden md:flex items-center gap-3">
                        <button
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${currentIndex === 0
                                ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed'
                                : 'border-slate-200 bg-white hover:bg-slate-50 hover:border-blue-400 text-slate-600 hover:text-blue-600 shadow-sm hover:shadow-lg'
                                }`}
                            aria-label="Previous"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={handleNext}
                            disabled={currentIndex === maxIndex}
                            className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${currentIndex === maxIndex
                                ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed'
                                : 'border-slate-200 bg-white hover:bg-slate-50 hover:border-blue-400 text-slate-600 hover:text-blue-600 shadow-sm hover:shadow-lg'
                                }`}
                            aria-label="Next"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Cards Grid */}
                <div className="relative overflow-hidden pr-0 lg:px-8">
                    <div
                        ref={sliderRef}
                        className={`flex gap-8 transition-transform ease-out ${isDragging ? 'duration-0' : 'duration-700'}`}
                        style={{
                            transform: `translateX(calc(-${currentIndex * (isDesktop ? (100 / 3) + 2.67 : 100 + 2.67)}% + ${currentTranslateX}px))`,
                            cursor: isDragging ? 'grabbing' : 'grab'
                        }}
                        onMouseDown={handleDragStart}
                        onMouseMove={handleDragMove}
                        onMouseUp={handleDragEnd}
                        onMouseLeave={handleDragEnd}
                        onTouchStart={handleDragStart}
                        onTouchMove={handleDragMove}
                        onTouchEnd={handleDragEnd}
                    >
                        {cards.map((card) => (
                            <div
                                key={card._id}
                                onClick={() => handleCardClick(`/lifestyle/${card._id}`)}
                                className="group relative rounded-md overflow-hidden h-[600px] flex-shrink-0 w-full lg:w-[calc(33.333%-0.67rem)] select-none cursor-pointer"
                            >
                                {/* Image Container */}
                                <Image
                                    src={card.image}
                                    alt={card.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-120 pointer-events-none"
                                />

                                {/* Black Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                                {/* Content */}
                                <div className="absolute inset-0 flex flex-col justify-end p-8 text-white pointer-events-none">
                                    <h3 className="text-2xl lg:text-3xl font-bold mb-2 leading-wide">
                                        {card.title}
                                    </h3>
                                    <p className="text-base text-slate-100 line-clamp-2">
                                        {card.description}
                                    </p>
                                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-white relative">
                                        <span className="relative">
                                            Read More
                                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                                        </span>
                                        <ChevronRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className="flex md:hidden items-center justify-center gap-3 mt-12">
                    <button
                        onClick={handlePrev}
                        disabled={currentIndex === 0}
                        className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${currentIndex === 0
                            ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed'
                            : 'border-slate-200 bg-white hover:bg-slate-50 hover:border-blue-400 text-slate-600 hover:text-blue-600'
                            }`}
                        aria-label="Previous"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={currentIndex === maxIndex}
                        className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${currentIndex === maxIndex
                            ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed'
                            : 'border-slate-200 bg-white hover:bg-slate-50 hover:border-blue-400 text-slate-600 hover:text-blue-600'
                            }`}
                        aria-label="Next"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </section>
    );
}
