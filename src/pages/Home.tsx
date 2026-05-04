import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight, Star, Zap, Droplets, Flame } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-black w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542841791-c2ccdb2ed47b?q=80&w=2500&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 via-brand-black/60 to-brand-black" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.15)_0%,rgba(0,0,0,0)_60%)]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="display-text text-[15vw] md:text-[180px] text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 drop-shadow-[0_0_40px_rgba(0,240,255,0.3)] select-none">
              FEEL THE <br className="hidden md:block"/> COLD RUSH
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 md:mt-2 text-lg md:text-xl font-heading text-brand-blue tracking-[0.2em] uppercase max-w-2xl"
          >
            Prescribe your chill. The premium refreshment engineered for the bold.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link href="/shop">
              <Button size="lg" className="animate-glow w-full sm:w-auto">
                Shop Now
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Discover The Story
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="border-y border-white/5 bg-brand-dark overflow-hidden py-4">
        <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite] opacity-60">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 mx-6 font-heading uppercase tracking-widest text-sm flex-shrink-0">
              <span className="flex items-center gap-2"><Star size={16} className="text-brand-blue" fill="currentColor" /> "Best energy rush" - GQ</span>
              <span>•</span>
              <span>"Pure refreshment" - Hypebeast</span>
              <span>•</span>
              <span className="flex items-center gap-2"><Star size={16} className="text-brand-green" fill="currentColor" /> "The new standard" - Vogue</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="display-text text-5xl md:text-7xl mb-4">Choose Your <span className="text-brand-blue">Vibe</span></h2>
            <p className="font-sans text-white/60 max-w-xl mx-auto">Three distinct formulas. One uncompromising standard of chill.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * idx }}
                className="group relative glass-panel rounded-3xl p-8 flex flex-col items-center hover:bg-white/5 transition-colors overflow-hidden"
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"
                  style={{ background: `radial-gradient(circle at center, ${product.hex} 0%, transparent 70%)` }}
                />
                
                <h3 className="display-text text-3xl mb-1 z-10">{product.name}</h3>
                <p className="text-sm font-heading tracking-widest uppercase mb-8 z-10 text-white/50">{product.tagline}</p>
                
                <div className="w-full aspect-[3/4] mb-8 relative z-10 flex items-center justify-center">
                   <img 
                     src={product.image} 
                     alt={product.name} 
                     className="w-full h-full object-cover rounded-2xl animate-float shadow-2xl" 
                     referrerPolicy="no-referrer"
                   />
                </div>
                
                <div className="w-full flex items-center justify-between mb-6 z-10">
                  <span className="font-heading text-2xl font-bold">${product.price}</span>
                  <span className="text-sm text-white/50">{product.size}</span>
                </div>
                
                <Link href={`/product/${product.id}`} className="w-full z-10">
                  <Button variant="outline" className="w-full group-hover:bg-brand-blue group-hover:text-brand-black transition-colors" style={{ '--tw-border-opacity': 1, borderColor: product.hex, color: product.hex } as any}>
                    View Details
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story / Banner */}
      <section className="relative py-40">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1544839659-19965d1d6438?q=80&w=2500&auto=format&fit=crop" 
            alt="Lifestyle" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-black/80" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="display-text text-6xl md:text-8xl mb-6 leading-tight">BREAK <br/> THE <span className="text-brand-blue">ICE</span></h2>
            <p className="font-sans text-lg text-white/80 leading-relaxed mb-8 border-l-2 border-brand-blue pl-6">
              Born in the underground, engineered for the streets. Dr Cold isn't just a beverage—it's a state of mind. We source the crispest water, blend it with bold, unforgiving flavors, and chill it to the absolute limit.
            </p>
            <div className="flex gap-8 mb-10">
              <div className="flex flex-col gap-2">
                <Zap size={32} className="text-brand-green" />
                <span className="font-heading font-bold uppercase text-sm">Instant Energy</span>
              </div>
              <div className="flex flex-col gap-2">
                <Droplets size={32} className="text-brand-blue" />
                <span className="font-heading font-bold uppercase text-sm">Max Hydration</span>
              </div>
              <div className="flex flex-col gap-2">
                <Flame size={32} className="text-white" />
                <span className="font-heading font-bold uppercase text-sm">Zero Crash</span>
              </div>
            </div>
            <Link href="/about">
              <Button>Our Story <ArrowRight size={18} className="ml-2" /></Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1533038590840-1c79e602353a?q=80&w=800&auto=format&fit=crop" alt="Vibe 1" className="rounded-2xl h-64 w-full object-cover" />
            <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop" alt="Vibe 2" className="rounded-2xl h-64 w-full object-cover mt-8" />
          </div>
        </div>
      </section>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
