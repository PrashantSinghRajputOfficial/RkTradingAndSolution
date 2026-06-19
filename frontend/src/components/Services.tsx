import { motion } from 'framer-motion';
import { Factory, Zap, Sun, Boxes, Search, Handshake, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Factory className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Industrial Procurement',
      description: 'Streamlined sourcing of heavy machinery, manufacturing parts, industrial consumables, and safety gear from certified Indian manufacturers.'
    },
    {
      icon: <Zap className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Electrical Products Supply',
      description: 'Bulk supply of premium switchgear, wires, cables, panels, transformers, and electrical accessories for projects of any scale.'
    },
    {
      icon: <Sun className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Solar Solutions',
      description: 'Procurement of high-efficiency solar panels, on-grid/off-grid inverters, mounting structures, and solar accessories for clean energy projects.'
    },
    {
      icon: <Boxes className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Bulk Orders',
      description: 'Specialized pricing, quality checks, and logistics coordination for large volume standard and commercial procurement requirements.'
    },
    {
      icon: <Search className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Custom Product Sourcing',
      description: 'Have a rare or highly customized product requirement? Our team scouts verified manufacturers across India to get it fabricated and delivered.'
    },
    {
      icon: <Handshake className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Vendor Network Support',
      description: 'Access a vetted pool of 500+ Indian suppliers. We manage negotiation, contract compliance, quality checks, and dispatch clearances.'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15
      }
    }
  } as const;

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Subtle geometric background shapes */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-navy-800/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600 bg-gold-500/10 px-3.5 py-1.5 rounded-full">
              Our Core Services
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 font-display font-bold text-3xl sm:text-4xl text-navy-800 tracking-tight"
          >
            What We Do
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-sans"
          >
            RK Trading &amp; Solution bridges the gap between verified Indian suppliers and businesses/consumers seeking top-tier procurement, sourcing, and logistics.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card-light glass-card-light-hover p-8 rounded-3xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-slate-100 group-hover:bg-navy-800 flex items-center justify-center transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="mt-6 font-display font-bold text-xl text-navy-800 group-hover:text-navy-950 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="mt-3 font-sans text-sm text-slate-500 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                <a
                  href="#request-form"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-navy-800 group-hover:text-gold-600 transition-colors"
                >
                  Inquire Now
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
