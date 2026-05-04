import { useRoute } from "wouter";
import { motion } from "motion/react";
import { PRODUCTS } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Check, FastForward, Shield, Zap } from "lucide-react";
import { Link } from "wouter";

export default function ProductPage() {
  const [match, params] = useRoute("/product/:id");
  const productId = params?.id || 'original';
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

  return (
    <div className="min-h-screen bg-brand-black pt-24 pb-24">
      <div className="container mx-auto px-6">
        <Link href="/shop" className="inline-flex items-center text-white/50 hover:text-white mb-10 transition-colors font-heading text-sm uppercase tracking-widest">
          <ArrowLeft size={16} className="mr-2" /> Back to Vault
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div 
              className="absolute inset-0 opacity-20 blur-[100px] pointer-events-none rounded-full"
              style={{ backgroundColor: product.hex }}
            />
            <div className="glass-panel rounded-[3rem] p-12 relative overflow-hidden aspect-[4/5] flex items-center justify-center">
               <img 
                 src={product.image} 
                 alt={product.name} 
                 className="w-[80%] h-auto object-contain drop-shadow-2xl animate-float"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute top-8 left-8">
                 <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full font-heading text-xs uppercase tracking-widest inline-block">
                   Best Seller
                 </div>
               </div>
            </div>
            {/* Thumbs (mock) */}
            <div className="flex gap-4 mt-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-20 h-20 rounded-xl glass-panel border border-white/10 opacity-50 cursor-pointer hover:opacity-100 transition-opacity flex items-center justify-center overflow-hidden">
                  <img src={product.image} alt="thumb" className="w-[120%] h-[120%] object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <h1 className="display-text text-6xl md:text-8xl mb-2">{product.name}</h1>
            <p className="font-heading text-xl uppercase tracking-[0.2em] mb-8" style={{ color: product.hex }}>{product.flavor}</p>
            
            <div className="flex items-end gap-4 mb-8">
              <span className="font-heading text-5xl font-bold">${product.price}</span>
              <span className="text-white/50 mb-2 font-sans">{product.size}</span>
            </div>

            <p className="font-sans text-lg text-white/80 leading-relaxed mb-10">
              {product.description}
            </p>

            <ul className="space-y-4 mb-12">
              {product.benefits.map((benefit, i) => (
                <li key={i} className="flex items-center font-heading text-sm uppercase tracking-wider text-white border-b border-white/10 pb-4">
                  <Check size={20} className="mr-4" style={{ color: product.hex }} />
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex bg-white/5 border border-white/10 rounded-full w-full sm:w-32 items-center justify-between px-4 h-14">
                <button className="text-white/50 hover:text-white pb-1">-</button>
                <span className="font-heading text-lg">1</span>
                <button className="text-white/50 hover:text-white pb-1">+</button>
              </div>
              <Button size="lg" className="flex-1 text-lg shadow-2xl" style={{ backgroundColor: product.hex, color: '#000' }}>
                Add To Cart — ${product.price}
              </Button>
            </div>

            <div className="flex gap-6 mt-8 pt-8 border-t border-white/10 text-white/40 font-heading text-xs uppercase tracking-widest">
              <div className="flex items-center gap-2"><FastForward size={16} /> Fast Shipping</div>
              <div className="flex items-center gap-2"><Shield size={16} /> Secure Checkout</div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
