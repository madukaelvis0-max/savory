import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MapPin, User, MessageCircle, Clock, ChefHat } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function OrderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content slide animation
      if (contentRef.current) {
        const elements = contentRef.current.querySelectorAll('.animate-item');
        gsap.fromTo(
          elements,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const whatsappNumber = '2348143729640'; // Format: country code + number without leading 0
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hello%20Savory%20Bakery!%20I'd%20like%20to%20place%20an%20order.`;

  return (
    <section
      id="order"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-[#f4f4f4] overflow-hidden"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column - Info */}
            <div ref={contentRef} className="space-y-8">
              {/* Section Header */}
              <div className="animate-item">
                <div className="inline-flex items-center gap-2 mb-6">
                  <span className="w-8 h-[2px] bg-[#e7272d]" />
                  <span className="text-[#e7272d] font-medium text-sm tracking-wider uppercase">
                    Quick Order
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  ORDER ON <span className="text-[#e7272d]">WHATSAPP</span>
                </h2>
                <p className="text-gray-600 text-lg">
                  Skip the wait! Order your favorite shawarma, meat pies, and cakes directly through WhatsApp. 
                  We'll have it ready for pickup or delivery.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {/* Owner Name */}
                <div className="animate-item flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="w-12 h-12 bg-[#e7272d]/10 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-[#e7272d]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Owner</p>
                    <p className="font-semibold text-gray-900">Maduka Elvis Ifeanyi</p>
                  </div>
                </div>

                {/* WhatsApp Number */}
                <div className="animate-item flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">WhatsApp</p>
                    <p className="font-semibold text-gray-900">0814 372 9640</p>
                  </div>
                </div>

                {/* Location */}
                <div className="animate-item flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-semibold text-gray-900">Udoka, Anambra State</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="animate-item flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Opening Hours</p>
                    <p className="font-semibold text-gray-900">Mon - Sat: 8:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="animate-item pt-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-green-500 text-white px-8 py-4 rounded-xl font-medium text-lg hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  <MessageCircle className="w-6 h-6" />
                  Order Now on WhatsApp
                </a>
                <p className="mt-3 text-sm text-gray-500">
                  Click to open WhatsApp and start your order instantly
                </p>
              </div>
            </div>

            {/* Right Column - Image/Visual */}
            <div className="animate-item relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/order-whatsapp.jpeg"
                  alt="Order from Savory Bakery"
                  className="w-full h-[600px] object-cover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-[#e7272d] rounded-full flex items-center justify-center flex-shrink-0">
                        <ChefHat className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">Fast Response</h4>
                        <p className="text-gray-600 text-sm">
                          We typically reply within minutes to take your order!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#e7272d]/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-green-500/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}