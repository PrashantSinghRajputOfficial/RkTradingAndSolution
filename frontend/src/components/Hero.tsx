import { ArrowRight, ShieldCheck, CheckCircle2, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative pt-36 md:pt-48 pb-12 md:pb-16 bg-navy-900 overflow-hidden">
      {/* Dynamic Background Highlights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-navy-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gold-600/10 rounded-full blur-[150px] pointer-events-none" />
      
      {/* Decorative Grid Lines */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(212,175,55,0.15) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-navy-800/80 border border-gold-500/25 px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
              <span className="text-[11px] sm:text-xs font-semibold text-gold-400 tracking-wider uppercase font-sans">
                ISO 9001:2015 Certified Sourcing
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] mb-6"
            >
              India's Trusted <br className="hidden sm:inline" />
              <span className="text-gradient-gold">Trading &amp; Procurement</span> Partner
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-slate-300 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              We help businesses and customers source electrical, solar, industrial and commercial products from verified suppliers across India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#request-form"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wider text-navy-900 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 shadow-lg shadow-gold-500/10 hover:shadow-gold-500/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                Request Product
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-semibold text-white border border-slate-700 bg-navy-800/40 hover:bg-navy-800 hover:border-gold-500/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                Get Quotation
              </a>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 pt-8 border-t border-slate-800/60 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-start space-x-2">
                <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">100% Verified</h4>
                  <p className="text-[11px] text-slate-400">Trusted Suppliers</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <ShieldCheck className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Secure Escrow</h4>
                  <p className="text-[11px] text-slate-400">Trade Protection</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Award className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">PAN India</h4>
                  <p className="text-[11px] text-slate-400">Logistics &amp; Delivery</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visuals */}
          <div className="lg:col-span-6 relative flex justify-center items-center mt-8 lg:mt-0">
            {/* Visual background circle glow */}
            <div className="absolute w-[350px] h-[350px] sm:w-[450px] sm:h-[450px] rounded-full bg-gradient-to-tr from-gold-500/10 to-navy-600/30 blur-[60px] animate-pulse" />
            
            {/* Image Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 w-full max-w-[500px] h-auto rounded-3xl overflow-hidden shadow-2xl shadow-navy-950/60 border border-slate-800/80 bg-navy-800/20"
            >
              <img
                src="/hero_supply_chain.png"
                alt="Industrial Sourcing and Supply Chain Illustration"
                className="w-full h-auto object-cover scale-102 hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

            {/* Floating Badge 1 */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -left-4 z-20 hidden sm:flex items-center space-x-2 glass-card py-2.5 px-4 rounded-2xl shadow-lg border border-gold-500/30"
            >
              <div className="w-6 h-6 rounded-full bg-gold-500/20 flex items-center justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-500" />
              </div>
              <span className="text-xs font-semibold text-white tracking-wide">Verified Suppliers</span>
            </motion.div>

            {/* Floating Badge 2 */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -right-2 z-20 hidden sm:flex items-center space-x-2 glass-card py-2.5 px-4 rounded-2xl shadow-lg border border-gold-500/30"
            >
              <div className="w-6 h-6 rounded-full bg-gold-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-gold-500" />
              </div>
              <span className="text-xs font-semibold text-white tracking-wide">Fast Sourcing</span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
