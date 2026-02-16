import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, Utensils } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const patternRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero image entrance animation
      gsap.fromTo(
        imageRef.current,
        { scale: 1.2, filter: 'blur(10px)' },
        { scale: 1, filter: 'blur(0px)', duration: 1.4, ease: 'expo.out' }
      );

      // Title character animation
      if (titleRef.current) {
        const chars = titleRef.current.querySelectorAll('.char');
        gsap.fromTo(
          chars,
          { y: '100%', rotateX: 90, opacity: 0 },
          {
            y: '0%',
            rotateX: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.03,
            delay: 0.4,
            ease: 'expo.out',
          }
        );
      }

      // Subtitle animation
      gsap.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.7, ease: 'expo.out' }
      );

      // Content card slide in
      gsap.fromTo(
        contentRef.current,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, delay: 0.6, ease: 'expo.out' }
      );

      // CTA button elastic pop
      gsap.fromTo(
        ctaRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, delay: 0.9, ease: 'back.out(1.7)' }
      );

      // Parallax scroll effect for image
      gsap.to(imageRef.current, {
        y: 200,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Title fade on scroll
      gsap.to(titleRef.current, {
        opacity: 0,
        filter: 'blur(10px)',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '50% top',
          scrub: true,
        },
      });

      // Pattern rotation
      gsap.to(patternRef.current, {
        rotation: 360,
        duration: 60,
        repeat: -1,
        ease: 'none',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Magnetic button effect
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const scrollToReservation = () => {
    const element = document.getElementById('order');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Split title into characters
  const titleText = 'Taste the Passion';
  const titleChars = titleText.split('').map((char, i) => (
    <span key={i} className="char inline-block" style={{ display: char === ' ' ? 'inline' : 'inline-block' }}>
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Background Image */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/hero-food.jpg"
          alt="Gourmet dish"
          className="w-full h-full object-cover"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
      </div>

      {/* Decorative Pattern */}
      <div
        ref={patternRef}
        className="absolute top-1/2 right-0 w-[600px] h-[600px] opacity-10 pointer-events-none"
        style={{ transform: 'translate(30%, -50%)' }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1" fill="white" />
            </pattern>
          </defs>
          <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="white" strokeWidth="0.5" />
          <line x1="100" y1="20" x2="100" y2="180" stroke="white" strokeWidth="0.5" />
          <line x1="20" y1="100" x2="180" y2="100" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-32">
          <div
            ref={contentRef}
            className="max-w-2xl"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <Utensils className="w-4 h-4 text-[#e7272d]" />
              <span className="text-white/90 text-sm font-medium tracking-wide">
                Fresh from Our Oven to Your Heart
              </span>
            </div>

            {/* Title */}
            <h1
              ref={titleRef}
              className="font-script text-7xl sm:text-7xl md:text-8xl lg:text-8xl text-white mb-6 leading-tight"
              style={{ perspective: '1000px' }}
            >
              {titleChars}
            </h1>

            {/* Subtitle */}
            <p
              ref={subtitleRef}
              className="text-white/80 text-lg md:text-xl max-w-lg mb-10 leading-relaxed"
            >
              Artisan breads, decadent pastries & custom cakes crafted daily in Anambra. Made with local ingredients, baked with tradition.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                ref={ctaRef}
                onClick={scrollToReservation}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="group bg-[#e7272d] text-white px-8 py-4 rounded-full font-medium text-lg flex items-center gap-2 hover:bg-[#c41e24] transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                Order Now!
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <a
                href="#menu"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-white/10 transition-all duration-300"
              >
                View Menu
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-16 pt-8 border-t border-white/20">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white">12+</div>
                <div className="text-white/60 text-sm">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white">50+</div>
                <div className="text-white/60 text-sm">Menu Varieties</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white">100+</div>
                <div className="text-white/60 text-sm">Happy Customers</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f4f4f4] to-transparent z-20" />
    </section>
  );
}
