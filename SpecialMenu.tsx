import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Star} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
  {
    id: 1,
    name: 'Savory Shawarma',
    description: 'Succulent spiced beef and chicken, slow-roasted on our vertical rotisserie and wrapped in warm flatbread with fresh veggies, garlic sauce, and a hint of chili. A street food classic done right.',
    price: '₦2,500',
    image: '/menu-shawarma.jpg',
    rating: 4.9,
    time: '10 min',
    calories: '520 cal',
    tags: ['Spicy', 'Bestseller'],
  },
  {
    id: 2,
    name: 'Classic Meat Pie',
    description: 'Golden, flaky pastry filled with seasoned ground beef, potatoes, and carrots. Baked fresh daily using our secret family recipe that has made these pies a local favorite.',
    price: '₦1,500',
    image: '/menu-meatpie.jpg',
    rating: 4.8,
    time: '12 min',
    calories: '380 cal',
    tags: ['Local Favorite', 'Fresh Daily'],
  },
  {
    id: 3,
    name: 'Celebration Cake',
    description: 'Decadent layers of moist vanilla sponge with rich buttercream frosting, topped with fresh berries and edible flowers. Perfect for birthdays or simply satisfying your sweet tooth.',
    price: '₦8,000',
    image: '/menu-cake.jpg',
    rating: 4.9,
    time: '5 min',
    calories: '420 cal',
    tags: ['Sweet', 'Custom Orders Available'],
  },
];

export default function SpecialMenu() {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.fromTo(
        '.menu-title',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Carousel 3D assemble animation
      gsap.fromTo(
        '.carousel-item',
        { opacity: 0, z: -500, rotateY: 90 },
        {
          opacity: 1,
          z: 0,
          rotateY: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: carouselRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? menuItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === menuItems.length - 1 ? 0 : prev + 1));
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    dragStartX.current = 'touches' in e ? e.touches[0].clientX : e.clientX;
  };

  const handleDragEnd = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    const endX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
    const diff = dragStartX.current - endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  const getCardStyle = (index: number) => {
    const diff = index - activeIndex;
    const normalizedDiff = ((diff + menuItems.length) % menuItems.length);
    const adjustedDiff = normalizedDiff > menuItems.length / 2 ? normalizedDiff - menuItems.length : normalizedDiff;
    
    const isActive = index === activeIndex;
    const translateX = adjustedDiff * 350;
    const translateZ = isActive ? 0 : -200;
    const rotateY = adjustedDiff * -35;
    const scale = isActive ? 1 : 0.8;
    const opacity = Math.abs(adjustedDiff) > 1 ? 0 : 1;
    const zIndex = isActive ? 10 : 5 - Math.abs(adjustedDiff);

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex,
      transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
    };
  };

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-[#f4f4f4] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#e7272d]/5 to-transparent pointer-events-none" />
      
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <div className="text-center ">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-[2px] bg-[#e7272d]" />
            <span className="text-[#e7272d] font-medium text-sm tracking-wider uppercase">
              Menu
            </span>
            <span className="w-8 h-[2px] bg-[#e7272d]" />
          </div>
          <h2 className="menu-title text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
            OUR <span className="text-[#e7272d]">SPECIALS</span>
          </h2>
        </div>

        {/* 3D Carousel */}
        <div
          ref={carouselRef}
          className="relative h-[600px] perspective-1000"
          onMouseDown={handleDragStart}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={handleDragStart}
          onTouchEnd={handleDragEnd}
        >
          <div className="absolute inset-0 flex items-center justify-center preserve-3d">
            {menuItems.map((item, index) => (
              <div
                key={item.id}
                className="carousel-item absolute w-[300px] md:w-[350px] cursor-pointer"
                style={getCardStyle(index)}
                onClick={() => setActiveIndex(index)}
              >
                <div className={`bg-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 ${
                  index === activeIndex ? 'shadow-2xl' : 'shadow-lg'
                }`}>
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-semibold">{item.rating}</span>
                    </div>
                    {/* Tags */}
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      {item.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="bg-[#e7272d] text-white text-xs px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                      <span className="text-2xl font-bold text-[#e7272d]">{item.price}</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {item.description}
                    </p>
                    
                   
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#e7272d] hover:text-white transition-all duration-300 group"
          >
            <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#e7272d] hover:text-white transition-all duration-300 group"
          >
            <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-8">
          {menuItems.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-[#e7272d] w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* View Full Menu Button */}
        
      </div>
    </section>
  );
}
