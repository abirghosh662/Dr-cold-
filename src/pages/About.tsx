import { motion } from "motion/react";

export default function About() {
  return (
    <div className="min-h-screen bg-brand-black pt-32 pb-24 overflow-hidden">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="display-text text-7xl md:text-9xl mb-8 leading-[0.8] text-transparent bg-clip-text bg-white opacity-80 mix-blend-screen mix-blend-plus-lighter">
              THE <br/><span className="text-brand-blue opacity-100">CULTURE</span> <br/>OF CHILL
            </h1>
            <p className="font-sans text-xl text-white/70 leading-relaxed mb-8 max-w-lg">
              We didn't just create a drink. We engineered a state of mind. Born from the fusion of street culture and clinical precision, Dr Cold is for those who move fast but stay chill.
            </p>
            <div className="w-20 h-1 bg-brand-blue rounded-full" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative h-[600px] w-full rounded-[3rem] overflow-hidden"
          >
             <img 
               src="https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?q=80&w=2500&auto=format&fit=crop" 
               alt="Street Culture" 
               className="w-full h-full object-cover"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-brand-blue/20 mix-blend-overlay" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-20 border-y border-white/10">
          <div className="p-8">
            <h3 className="font-heading text-8xl font-bold text-white/5 mb-4 relative">
              01
              <span className="absolute left-0 bottom-8 text-2xl text-brand-blue">Pure Ice</span>
            </h3>
            <p className="text-white/60 font-sans">Sourced from the cleanest reserves and formulated with pharmaceutical exactness. Zero impurities. Maximum refreshment.</p>
          </div>
          <div className="p-8">
             <h3 className="font-heading text-8xl font-bold text-white/5 mb-4 relative">
              02
              <span className="absolute left-0 bottom-8 text-2xl text-brand-green">Bold Fuel</span>
            </h3>
            <p className="text-white/60 font-sans">Engineered energy without the crash. We use natural active ingredients that keep you sharp, focused, and locked in.</p>
          </div>
          <div className="p-8 border-none md:border-l border-white/10">
             <h3 className="font-heading text-8xl font-bold text-white/5 mb-4 relative">
              03
              <span className="absolute left-0 bottom-8 text-2xl text-white">No Rules</span>
            </h3>
            <p className="text-white/60 font-sans">We reject the standard. Our aesthetic, our flavors, and our community dictate the trends. Prescribe your own chill.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
