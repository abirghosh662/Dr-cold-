import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/data";
import { Link } from "wouter";
import { ShoppingBag } from "lucide-react";

export default function Shop() {
  return (
    <div className="min-h-screen bg-brand-black pt-32 pb-24">
      <div className="container mx-auto px-6">
        
        <div className="max-w-3xl mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="display-text text-6xl md:text-8xl mb-6"
          >
            THE <span className="text-brand-blue">VAULT</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-white/60 text-lg"
          >
            Stock up on the essentials. Secure your supply.
          </motion.p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-4 mb-12 pb-6 border-b border-white/10">
          <Button variant="primary" size="sm">All</Button>
          <Button variant="outline" size="sm" className="text-white border-white/20 hover:bg-white/10 hover:text-white">Energy</Button>
          <Button variant="outline" size="sm" className="text-white border-white/20 hover:bg-white/10 hover:text-white">Hydration</Button>
          <Button variant="outline" size="sm" className="text-white border-white/20 hover:bg-white/10 hover:text-white">Zero Sugar</Button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group glass-panel rounded-[2rem] overflow-hidden flex flex-col"
            >
              <Link href={`/product/${product.id}`} className="block relative aspect-square bg-brand-dark overflow-hidden cursor-pointer">
                <div 
                  className="absolute inset-0 opacity-20 pointer-events-none mix-blend-screen"
                  style={{ background: `radial-gradient(circle at center, ${product.hex} 0%, transparent 60%)` }}
                />
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-heading uppercase tracking-wider border border-white/10">
                  {product.size}
                </div>
              </Link>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="display-text text-3xl">{product.name}</h3>
                    <p className="text-sm font-heading text-white/50 uppercase tracking-widest">{product.flavor}</p>
                  </div>
                  <span className="font-heading text-xl font-bold">${product.price}</span>
                </div>
                
                <p className="text-sm text-white/70 font-sans mb-8 flex-grow line-clamp-2">
                  {product.description}
                </p>

                <Button className="w-full gap-2 hover:scale-100" style={{ backgroundColor: product.hex, color: '#050505' }}>
                  <ShoppingBag size={18} /> Add To Cart
                </Button>
              </div>
            </motion.div>
          ))}
          
          {/* Bundle Promo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="group glass-panel rounded-[2rem] overflow-hidden flex flex-col bg-gradient-to-br from-brand-blue/20 to-transparent border-brand-blue/30"
          >
            <div className="p-10 flex flex-col items-center justify-center text-center h-full">
              <span className="bg-brand-blue text-brand-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">Limited Offer</span>
              <h3 className="display-text text-5xl mb-4">THE CHILL BUNDLE</h3>
              <p className="font-sans text-white/80 mb-8">Get all 3 flavors + exclusive Dr Cold Merch. Save 20%.</p>
              <div className="text-3xl font-heading font-bold mb-8">$89.99 <span className="text-sm text-white/40 line-through ml-2">$112.99</span></div>
              <Button variant="primary" className="w-full">Secure The Bundle</Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
