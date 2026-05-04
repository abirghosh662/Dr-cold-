import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";

export default function Contact() {
  return (
    <div className="min-h-screen bg-brand-black pt-32 pb-24 relative overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '4rem 4rem' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto glass-panel rounded-[3rem] p-10 md:p-16 border-white/10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="display-text text-6xl md:text-8xl mb-6">LINK <span className="text-brand-blue">UP</span></h1>
            <p className="font-sans text-white/60 text-lg max-w-xl mx-auto">
              Questions regarding wholesale, press, or just want to tell us how cold it was? Drop a line.
            </p>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-heading text-xs uppercase tracking-widest text-white/50 px-2">Operator Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-sans focus:outline-none focus:border-brand-blue transition-colors placeholder:text-white/20"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="font-heading text-xs uppercase tracking-widest text-white/50 px-2">Transmission Email</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-sans focus:outline-none focus:border-brand-blue transition-colors placeholder:text-white/20"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-heading text-xs uppercase tracking-widest text-white/50 px-2">Subject Matter</label>
              <select className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white font-sans focus:outline-none focus:border-brand-blue transition-colors appearance-none">
                <option>General Question</option>
                <option>Wholesale / Distribution</option>
                <option>Press / Media</option>
                <option>Sponsorship</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="font-heading text-xs uppercase tracking-widest text-white/50 px-2">The Message</label>
              <textarea 
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-sans focus:outline-none focus:border-brand-blue transition-colors resize-none placeholder:text-white/20"
                placeholder="Talk to us..."
              />
            </div>

            <div className="pt-4 flex justify-center">
              <Button size="lg" className="w-full md:w-auto px-16">
                Transmit
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </div>
  );
}
