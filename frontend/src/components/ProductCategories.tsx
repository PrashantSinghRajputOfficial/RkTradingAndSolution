import { motion } from 'framer-motion';
import { Sun, Zap, Settings, BatteryCharging, HardHat, Wrench, Lightbulb, HelpCircle, ArrowRight } from 'lucide-react';

export default function ProductCategories() {
  const categories = [
    {
      icon: <Sun className="w-6 h-6 text-gold-500" />,
      title: 'Solar Products',
      items: ['Solar Panels (Mono/Poly)', 'Solar Inverters', 'Solar Structures', 'Solar DC Cables'],
      badge: 'Green Energy'
    },
    {
      icon: <Zap className="w-6 h-6 text-gold-500" />,
      title: 'Electrical Products',
      items: ['Industrial Cables & Wires', 'Switchgears & MCBs', 'Distribution Boards', 'Conduits & Fittings'],
      badge: 'Industrial Scaled'
    },
    {
      icon: <Settings className="w-6 h-6 text-gold-500" />,
      title: 'Industrial Equipment',
      items: ['Water Pumps & Motors', 'Air Compressors', 'Valves & Actuators', 'Safety Equipment & PPE'],
      badge: 'Heavy Duty'
    },
    {
      icon: <BatteryCharging className="w-6 h-6 text-gold-500" />,
      title: 'Batteries & Inverters',
      items: ['Tubular Batteries', 'Lithium-ion Packs', 'Online & Offline UPS', 'Solar Inverters'],
      badge: 'Backup Power'
    },
    {
      icon: <HardHat className="w-6 h-6 text-gold-500" />,
      title: 'Construction Materials',
      items: ['TMT Steel Bars', 'Premium Cements', 'AAC Lightweight Blocks', 'Waterproofing Solutions'],
      badge: 'Structural'
    },
    {
      icon: <Wrench className="w-6 h-6 text-gold-500" />,
      title: 'Hardware Tools',
      items: ['Power & Hand Tools', 'Fasteners & Anchors', 'Abrasives & Cutting Wheels', 'Pipes & Fitting Tools'],
      badge: 'Professional'
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-gold-500" />,
      title: 'Lighting Solutions',
      items: ['Commercial LED Panels', 'Street & Flood Lights', 'Flameproof Lighting', 'Decorative Lighting'],
      badge: 'Efficient'
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-gold-500" />,
      title: 'Custom Requirements',
      items: ['Sourcing Rare Components', 'Fabrication to Spec', 'Specialized Machinery', 'Import Assistance'],
      badge: 'On-Demand Sourcing'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 90,
        damping: 14
      }
    }
  } as const;

  return (
    <section id="categories" className="py-24 bg-navy-900 relative overflow-hidden">
      {/* Abstract Glowing Blobs */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-navy-600/30 rounded-full blur-[150px] pointer-events-none" />
      
      {/* Subtle Pattern Grid */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full">
              Sourcing Categories
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Browse Our <span className="text-gradient-gold">Product Categories</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-sans"
          >
            We supply high-quality industrial components, electrical goods, construction supplies, solar kits, and custom goods across these categories.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 relative group"
            >
              {/* Card top section */}
              <div>
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-navy-800 border border-slate-700/50 flex items-center justify-center">
                    {category.icon}
                  </div>
                  <span className="text-[9px] font-bold tracking-wider uppercase text-gold-400 bg-gold-500/10 border border-gold-500/20 px-2 py-0.5 rounded-full">
                    {category.badge}
                  </span>
                </div>
                
                <h3 className="mt-5 font-display font-bold text-lg text-white group-hover:text-gold-400 transition-colors">
                  {category.title}
                </h3>
                
                {/* Product sub-items bullet points */}
                <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                  {category.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-center text-xs text-slate-400 font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-gold-500/60 transition-colors mr-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action link */}
              <div className="mt-6 pt-4 border-t border-slate-850 flex items-center">
                <a
                  href="#request-form"
                  className="inline-flex items-center text-xs font-semibold text-slate-300 group-hover:text-gold-400 transition-colors"
                >
                  Source Category
                  <ArrowRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Global sourcing note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-block glass-card border border-gold-500/20 px-6 py-4 rounded-2xl max-w-xl">
            <p className="text-xs sm:text-sm text-slate-300 font-sans">
              Need a item not listed here? We handle custom fabrications and specialized machinery sourcing. Use the <a href="#request-form" className="text-gold-500 font-bold hover:underline">Sourcing Request Form</a> below.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
