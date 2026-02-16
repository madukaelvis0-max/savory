import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Users, ChefHat } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Award, value: '12+', label: 'Years Experience', description: 'Serving excellence since 2012' },
  { icon: Users, value: '50+', label: 'Menu Varieties', description: 'From appetizers to desserts' },
  { icon: ChefHat, value: '100+', label: 'Happy Customers', description: 'Satisfied guests every day' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image mask reveal animation
      gsap.fromTo(
        imageRef.current,
        { clipPath: 'circle(0% at 50% 50%)' },
        {
          clipPath: 'circle(150% at 50% 50%)',
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image rotation on scroll
      gsap.fromTo(
        imageRef.current,
        { rotation: -5 },
        {
          rotation: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Title word stagger
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll('.word');
        gsap.fromTo(
          words,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Body text line fade
      if (textRef.current) {
        const paragraphs = textRef.current.querySelectorAll('p');
        gsap.fromTo(
          paragraphs,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 50%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stats animation
      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        gsap.fromTo(
          statItems,
          { y: 40, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-[#f4f4f4] pattern-bg overflow-hidden"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div className="relative order-2 lg:order-1">
            <div
              ref={imageRef}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{ willChange: 'clip-path, transform' }}
            >
              <img
                src="/about-dish.jpg"
                alt="Gourmet dish"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
             
             
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#e7272d]/20 rounded-full" />
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-[#e7272d]/10 rounded-full blur-2xl" />
          </div>

          {/* Content Column */}
          <div ref={contentRef} className="order-1 lg:order-2">
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-8 h-[2px] bg-[#e7272d]" />
              <span className="text-[#e7272d] font-medium text-sm tracking-wider uppercase">
                About Us
              </span>
            </div>

            {/* Title */}
            <h2
              ref={titleRef}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            >
              <span className="word inline-block">WE</span>{' '}
              <span className="word inline-block">ARE</span>{' '}
              <span className="word inline-block text-[#e7272d]">TASTY</span>
            </h2>

            {/* Description */}
            <div ref={textRef} className="space-y-4 mb-10">
              <p className="text-gray-600 text-lg leading-relaxed">
                Welcome to Savory, where the aroma of freshly baked goods meets the warmth of true craftsmanship. Our passion for baking drives us to create unforgettable treats that delight your senses and keep you coming back for more.
              </p>
              <p className="text-gray-600 leading-relaxed">
               Every loaf, pastry, and cake we create is a masterpiece, crafted with the finest locally sourced ingredients from farms across Anambra. Our skilled bakers combine time-honored techniques with creative innovation to bring you flavors that honor tradition while embracing something deliciously new.
              </p>
              <p className="text-gray-600 leading-relaxed">
               From your morning bread to grand celebration cakes, we take pride in being part of your everyday moments and special occasions alike. Join us and discover why Savory has become the beloved destination for bread lovers across the city.
              </p>
            </div>

            {/* Signature */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden">
                <img
                  src="/profile-pic.jpeg"
                  alt="Head Chef"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-script text-2xl text-gray-900">Maduka Elvis</div>
                <div className="text-sm text-gray-500">Executive Chef & Founder</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div
          ref={statsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 bg-[#e7272d]/10 rounded-xl flex items-center justify-center group-hover:bg-[#e7272d] transition-colors duration-300">
                  <stat.icon className="w-7 h-7 text-[#e7272d] group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-4xl font-bold text-gray-900 group-hover:text-[#e7272d] transition-colors duration-300">
                  {stat.value}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {stat.label}
              </h3>
              <p className="text-gray-500 text-sm">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
