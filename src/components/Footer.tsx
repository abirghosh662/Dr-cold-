import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-brand-blue/30 to-transparent" />
      <div className="absolute top-0 top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="md:col-span-1">
          <Link href="/">
            <a className="display-text text-4xl tracking-tight mb-6 block">
              DR<span className="text-brand-blue">COLD</span>
            </a>
          </Link>
          <p className="text-white/60 font-sans text-sm leading-relaxed mb-6">
            The premium refreshment, engineered for the bold. Prescribe your chill.
          </p>
          <div className="flex gap-4 text-white/50">
            <a href="#" className="hover:text-brand-blue transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-brand-blue transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-brand-blue transition-colors"><Youtube size={20} /></a>
            <a href="#" className="hover:text-brand-blue transition-colors"><Facebook size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg uppercase tracking-wider mb-6">Shop</h4>
          <ul className="space-y-3 font-sans text-sm text-white/60">
            <li><Link href="/shop"><a className="hover:text-brand-blue transition">All Products</a></Link></li>
            <li><Link href="/product/original"><a className="hover:text-brand-blue transition">Original Chill</a></Link></li>
            <li><Link href="/product/velocity"><a className="hover:text-brand-blue transition">Velocity</a></Link></li>
            <li><Link href="/product/zero"><a className="hover:text-brand-blue transition">Zero</a></Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg uppercase tracking-wider mb-6">Company</h4>
          <ul className="space-y-3 font-sans text-sm text-white/60">
            <li><Link href="/about"><a className="hover:text-brand-blue transition">About Us</a></Link></li>
            <li><Link href="/contact"><a className="hover:text-brand-blue transition">Contact</a></Link></li>
            <li><a href="#" className="hover:text-brand-blue transition">Careers</a></li>
            <li><a href="#" className="hover:text-brand-blue transition">Stockists</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg uppercase tracking-wider mb-6">Join the Chill Club</h4>
          <p className="font-sans text-sm text-white/60 mb-4">
            Get 15% off your first order plus exclusive drops.
          </p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="bg-white/5 border border-white/10 rounded-l-full px-4 py-2 w-full text-sm font-sans focus:outline-none focus:border-brand-blue focus:bg-white/10 transition-all text-white placeholder:text-white/30"
            />
            <button type="submit" className="bg-brand-blue text-brand-black px-4 rounded-r-full font-heading uppercase text-sm font-bold hover:bg-white transition-colors">
              Join
            </button>
          </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-white/40">
        <p>© {new Date().getFullYear()} Dr Cold Beverage Co. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
