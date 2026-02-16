import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: 'Chioma Okonkwo',
    role: 'UNIZIK Student',
    image: '/testimonial-1.jpg',
    rating: 5,
    text: 'Omo! This shawarma na fire! Every weekend I dey order from Savory. The meat pie dey make sense die. Best bakery for Awka, no cap!',
  },
  {
    id: 2,
    name: 'Emeka Nwosu',
    role: 'Banker',
    image: '/testimonial-2.jpg',
    rating: 5,
    text: 'My guy, their cake sweet pass my ex cooking! I order birthday cake for my mama last month, she no believe say na here I buy am. Maduka sabi this work wella.',
  },
  {
    id: 3,
    name: 'Ngozi Obi',
    role: 'Hair Stylist',
    image: '/testimonial-3.jpg',
    rating: 5,
    text: 'Since I discover Savory, I no dey go anywhere else. Their meat pie dey fill belle well well. The WhatsApp order dey fast too, no stress at all.',
  },
  {
    id: 4,
    name: 'Ifeanyi Okafor',
    role: 'Tech Bro',
    image: '/testimonial-4.jpg',
    rating: 5,
    text: 'Bro, the shawarma choke! I don carry all my guys come here, now all of us dey addicted. Location dey easy to find for Udoka. 10/10!',
  },
  {
    id: 5,
    name: 'Amaka Eze',
    role: 'Fashion Designer',
    image: '/testimonial-5.jpg',
    rating: 5,
    text: 'This bakery na hidden gem for Anambra! I dey order their cakes for all my client events. The packaging sef dey classy. Big ups to Savory team!',
  },
  {
    id: 6,
    name: 'Chinedu Adeleke',
    role: 'Student',
    image: '/testimonial-6.jpg',
    rating: 5,
    text: 'As a student wey sabi better thing, I dey save my pocket money to buy their meat pie. E dey worth every kobo! Make una try am abeg.',
  },
];

const allTestimonials = [...testimonials, ...testimonials];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonials-header',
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

      gsap.fromTo(
        '.testimonial-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: marqueeRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-[#f4f4f4] overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white to-transparent pointer-events-none" />
      
      <div className="w-full">
        <div className="testimonials-header text-center mb-16 px-4">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-[2px] bg-[#e7272d]" />
            <span className="text-[#e7272d] font-medium text-sm tracking-wider uppercase">
              Wetin People Dey Talk
            </span>
            <span className="w-8 h-[2px] bg-[#e7272d]" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
            CUSTOMERS <span className="text-[#e7272d]">REVIEWS</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#f4f4f4] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#f4f4f4] to-transparent z-10 pointer-events-none" />

          <div
            ref={marqueeRef}
            className="flex gap-6 animate-marquee hover:pause"
            style={{ width: 'fit-content' }}
          >
            {allTestimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className="testimonial-card w-[400px] flex-shrink-0 bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
              >
                <div className="mb-6">
                  <Quote className="w-10 h-10 text-[#e7272d]/20 group-hover:text-[#e7272d]/40 transition-colors duration-300" />
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>

                <p className="text-gray-600 leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                  {/* FIXED: Now using actual image instead of initials */}
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-200">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Grid - Also updated to show images */}
        <div className="lg:hidden px-4 mt-12 grid md:grid-cols-2 gap-6">
          {testimonials.slice(0, 4).map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-3xl p-6 shadow-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                {/* FIXED: Mobile also using actual image */}
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}