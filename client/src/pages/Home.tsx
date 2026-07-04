import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { getLoginUrl } from "@/const";
import { Streamdown } from 'streamdown';
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useRef } from "react";

/**
 * All content in this page are only for example, replace with your own feature implementation
 * When building pages, remember your instructions in Frontend Workflow, Frontend Best Practices, Design Guide and Common Pitfalls
 */
export default function Home() {
  const featuredRef = useScrollReveal();
  const whyChooseRef = useScrollReveal();
  const newsletterRef = useScrollReveal();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background/95 to-background">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: 'url(/manus-storage/mbFWdQNU9WU7_0fbd7168.jpg)',
            backgroundAttachment: 'fixed',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5EFE6]/95 via-[#F5EFE6]/85 to-[#E6D2B9]/70"></div>
        </div>

        <div className="relative container z-10 max-w-3xl px-4 pt-12 md:pt-0">
          <div className="fade-in-up text-center space-y-6 md:space-y-8">
            <div className="inline-block px-4 py-2 bg-[#E6D2B9]/30 border border-[#B08F7A] rounded-full mb-4">
              <p className="font-sans text-xs md:text-sm font-semibold text-[#795138] tracking-wide">
                HANDCRAFTED EXCELLENCE
              </p>
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#5F3F1B] mb-6 leading-tight">
              Every Dessert Tells a Story
            </h1>
            
            <div className="w-16 h-1 bg-gradient-to-r from-[#B08F7A] via-[#E6D2B9] to-[#B08F7A] mx-auto mb-4 md:mb-6"></div>
            
            <p className="font-sans text-sm sm:text-base md:text-lg text-[#795138] mb-6 md:mb-10 leading-relaxed max-w-2xl mx-auto">
              Handcrafted desserts made with love, fresh ingredients, and generations of family recipes. Each creation is designed to make your moments sweeter.
            </p>
            
            <div className="flex gap-3 flex-wrap justify-center pt-2 md:pt-4 flex-col sm:flex-row">
              <Button
                asChild
                className="bg-[#B08F7A] hover:bg-[#9B7A68] text-white font-sans font-semibold px-6 py-3 sm:px-10 sm:py-4 text-sm sm:text-base rounded-lg hover-lift shadow-lg hover:shadow-xl transition-all"
              >
                <a href="/menu">Explore Our Desserts</a>
              </Button>
              <Button
                asChild
                className="border-2 border-[#B08F7A] bg-white text-[#5F3F1B] hover:bg-[#F5EFE6] font-sans font-semibold px-6 py-3 sm:px-10 sm:py-4 text-sm sm:text-base rounded-lg hover-lift transition-all"
              >
                <a href="/custom-cakes">Custom Orders</a>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce hidden md:block">
          <svg className="w-6 h-6 text-[#B08F7A]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Featured Desserts Showcase */}
      <section ref={featuredRef} className="py-20 bg-background fade-in-up">
        <div className="container">
          <div className="text-center mb-16 fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Featured Creations
            </h2>
            <p className="font-sans text-lg text-foreground/60 max-w-2xl mx-auto">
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
                title: 'Vanilla Elegance',
                description: 'Classic vanilla cake with smooth frosting and golden tones.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group fade-in-up hover-lift"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="relative overflow-hidden rounded-xl mb-4 h-80 bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-foreground/60">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section ref={whyChooseRef} className="py-20 bg-foreground/5 fade-in-up">
        <div className="container">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground text-center mb-16 fade-in">
            Why Choose Rosaville
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🍰', title: 'Homemade Daily', desc: 'Fresh baked every morning with care' },
              { icon: '✨', title: 'Premium Ingredients', desc: 'Only the finest, freshest ingredients' },
              { icon: '🎨', title: 'Custom Creations', desc: 'Personalized desserts for your moments' },
              { icon: '☕', title: 'Perfect Pairings', desc: 'Artisanal coffee to complement desserts' },
              { icon: '👨‍👩‍👧‍👦', title: 'Family Friendly', desc: 'A warm, welcoming space for all' },
              { icon: '💝', title: 'Made with Love', desc: 'Every dessert crafted with passion' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="text-center fade-in-up p-6 rounded-xl hover:bg-background transition-colors"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-foreground/60">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section ref={newsletterRef} className="py-20 bg-background fade-in-up">
        <div className="container max-w-2xl text-center fade-in">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
            Stay Sweet
          </h2>
          <p className="font-sans text-lg text-foreground/60 mb-8">
            Subscribe to our newsletter for new flavors, special offers, and sweet moments.
          </p>
          <form className="flex gap-3 flex-col sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-background font-sans focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-sans font-semibold px-8 py-3 rounded-lg hover-lift">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
