import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { getLoginUrl } from "@/const";
import { Streamdown } from 'streamdown';
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useRef } from "react";

export default function Home() {
  const featuredRef = useScrollReveal();
  const whyChooseRef = useScrollReveal();
  const newsletterRef = useScrollReveal();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#E8F3ED] via-[#F0F7F4] to-[#E8F3ED]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage: 'url(/manus-storage/mbFWdQNU9WU7_0fbd7168.jpg)',
            backgroundAttachment: 'fixed',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#E8F3ED]/95 via-[#F0F7F4]/90 to-[#E8F3ED]/95"></div>
        </div>

        <div className="relative container z-10 max-w-3xl px-4 pt-12 md:pt-0">
          <div className="fade-in-up text-center space-y-6 md:space-y-8">
            <div className="inline-block px-4 py-2 bg-[#D4E8E0]/25 border border-[#C8D9D3] rounded-full mb-4">
              <p className="font-sans text-xs md:text-sm font-semibold text-[#706C3E] tracking-wide">
                HANDCRAFTED EXCELLENCE
              </p>
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#5F3F1B] mb-6 leading-tight">
              Every Dessert Tells a Story
            </h1>
            
            <div className="w-16 h-1 bg-[#C8D9D3] mx-auto mb-4 md:mb-6"></div>
            
            <p className="font-sans text-sm sm:text-base md:text-lg text-[#5F3F1B] mb-6 md:mb-10 leading-relaxed max-w-2xl mx-auto">
              Handcrafted desserts made with love, fresh ingredients, and generations of family recipes. Each creation is designed to make your moments sweeter.
            </p>
            
            <div className="flex gap-3 flex-wrap justify-center pt-2 md:pt-4 flex-col sm:flex-row">
              <Button
                asChild
                className="bg-[#C8D9D3] hover:bg-[#B0C4BD] text-white font-sans font-semibold px-6 py-3 sm:px-10 sm:py-4 text-sm sm:text-base rounded-lg hover-lift shadow-lg hover:shadow-xl transition-all"
              >
                <a href="/menu">Explore Our Desserts</a>
              </Button>
              <Button
                asChild
                className="border-2 border-[#C8D9D3] bg-white text-[#5F3F1B] hover:bg-[#D4E8E0]/15 font-sans font-semibold px-6 py-3 sm:px-10 sm:py-4 text-sm sm:text-base rounded-lg hover-lift transition-all"
              >
                <a href="/custom-cakes">Custom Orders</a>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce hidden md:block">
          <svg className="w-6 h-6 text-[#5F3F1B]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Featured Desserts Showcase */}
      <section ref={featuredRef} className="py-20 bg-[#E8F3ED] fade-in-up">
        <div className="container">
          <div className="text-center mb-16 fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#5F3F1B] mb-4">
              Featured Creations
            </h2>
            <p className="font-sans text-lg text-[#5F3F1B] max-w-2xl mx-auto">
              Discover our most beloved desserts, each one a masterpiece of flavor and artistry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: '/manus-storage/chocolate-cake_4df9a7a5.jpg',
                title: 'Decadent Chocolate Cake',
                description: 'Rich, moist layers of premium chocolate with silky ganache.',
              },
              {
                image: '/manus-storage/caramel-cake_f84bcba5.jpg',
                title: 'Golden Caramel Dream',
                description: 'Buttery cake with luscious caramel and delicate decorations.',
              },
              {
                image: '/manus-storage/golden-chocolate-cake_7df42831.jpg',
                title: 'Velvet Raspberry Bliss',
                description: 'Elegant sponge with fresh raspberries and cream filling.',
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="fade-in-up group rounded-xl overflow-hidden bg-white border border-[#D4E8E0]/40 hover:border-[#C8D9D3] hover:shadow-lg transition-all hover-lift"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="relative h-48 bg-[#E8F3ED] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-[#5F3F1B] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[#5F3F1B] mb-4">
                    {item.description}
                  </p>
                  <Button className="w-full bg-[#D4E8E0] hover:bg-[#F5D5E0] text-[#5F3F1B] border-0 font-sans font-semibold transition-all">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section ref={whyChooseRef} className="py-20 bg-white fade-in-up">
        <div className="container">
          <div className="text-center mb-16 fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#5F3F1B] mb-4">
              Why Choose Rosaville
            </h2>
            <p className="font-sans text-lg text-[#5F3F1B] max-w-2xl mx-auto">
              Experience the difference that passion and quality ingredients make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Premium Ingredients', desc: 'Only the finest, freshest ingredients sourced locally.' },
              { title: 'Handcrafted Daily', desc: 'Every dessert is made fresh to order with care.' },
              { title: 'Custom Creations', desc: 'Personalized designs for your special moments.' },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="fade-in-up text-center p-8 rounded-xl bg-[#E8F3ED] border border-[#D4E8E0] hover:border-[#C8D9D3] transition-all"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <h3 className="font-serif text-2xl font-bold text-[#5F3F1B] mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-[#5F3F1B]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section ref={newsletterRef} className="py-20 bg-[#D4E8E0]/15 fade-in-up">
        <div className="container max-w-2xl">
          <div className="text-center mb-8 fade-in">
            <h2 className="font-serif text-4xl font-bold text-[#5F3F1B] mb-4">
              Stay Sweet
            </h2>
            <p className="font-sans text-lg text-[#5F3F1B]">
              Subscribe to our newsletter for exclusive recipes, special offers, and new dessert launches.
            </p>
          </div>

          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-6 py-3 rounded-lg border border-[#D4E8E0] bg-white text-[#5F3F1B] placeholder-[#5F3F1B]/40 focus:outline-none focus:border-[#C8D9D3] transition-colors"
            />
            <Button className="bg-[#C8D9D3] hover:bg-[#B0C4BD] text-white font-sans font-semibold px-8 py-3 rounded-lg hover-lift transition-all">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
