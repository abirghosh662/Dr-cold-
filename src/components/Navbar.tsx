import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Shop", path: "/shop" },
    { name: "Flavors", path: "/product/original" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 glass-panel border-b-0 border-white/5 transition-all">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link href="/">
          <a className="display-text text-3xl tracking-tight hover:text-brand-blue transition-colors relative group">
            DR<span className="text-brand-blue">COLD</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-blue transition-all group-hover:w-full" />
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path}>
              <a className={cn(
                "font-heading text-sm uppercase tracking-widest font-semibold transition-colors",
                location === link.path ? "text-brand-blue" : "text-white/70 hover:text-white"
              )}>
                {link.name}
              </a>
            </Link>
          ))}
        </nav>

        {/* Cart Icon */}
        <button className="relative text-white hover:text-brand-blue transition-colors">
          <ShoppingBag size={24} />
          <span className="absolute -top-2 -right-2 bg-brand-blue text-brand-black w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold">
            2
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-brand-black/95 backdrop-blur-xl border-b border-white/10 flex flex-col items-center py-8 gap-6 animate-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path}>
              <a 
                onClick={() => setIsOpen(false)}
                className={cn(
                  "display-text text-2xl tracking-widest transition-colors",
                  location === link.path ? "text-brand-blue" : "text-white"
                )}
              >
                {link.name}
              </a>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
