import { motion } from 'framer-motion';
import { Factory, Sun, Building2, Landmark, Hospital, GraduationCap, Warehouse, ShoppingBag } from 'lucide-react';

export default function IndustriesServed() {
  const industries = [
    {
      icon: <Factory className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Manufacturing',
      description: 'Raw materials, electrical grids, spare parts, and machinery sourcing for factory floor operations.'
    },
    {
      icon: <Sun className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Solar Industry',
      description: 'Bulk sourcing of PV modules, high-capacity inverters, mounting structures, and custom wiring.'
    },
    {
      icon: <Building2 className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Construction',
      description: 'Steel reinforcement bars, bulk cement, AAC blocks, architectural panels, and hardware supplies.'
    },
    {
      icon: <Landmark className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Government Projects',
      description: 'Compliant materials sourcing, detailed documentation support, and vendor bidding assistance.'
    },
    {
      icon: <Hospital className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Hospitals',
      description: 'Backup generators, UPS systems, central lighting control panels, and ventilation equipment.'
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Educational Institutions',
      description: 'Campus electrification supplies, solar setups, construction materials, and lab hardware.'
    },
    {
      icon: <Warehouse className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Warehouses',
      description: 'Loading bay equipment, safety equipment, racking structures, and industrial floodlighting.'
    },
    {
      icon: <ShoppingBag className="w-6 h-6 text-navy-800 group-hover:text-gold-500 transition-colors duration-300" />,
      title: 'Retail Businesses',
      description: 'Steady replenishment of standard hardware tools, switches, commercial wire rolls, and retail batteries.'
    }
  ];

  return (
    <section id="industries" className="py-24 bg-white relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/4 left-0 w-82 h-82 bg-navy-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[110px] pointer-events-none" />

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
              Sectors We Help
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 font-display font-bold text-3xl sm:text-4xl text-navy-800 tracking-tight"
          >
            Industries We Serve
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-sans"
          >
            We customize our procurement pipelines and supplier matching according to the regulatory and functional needs of each sector.
          </motion.p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass-card-light glass-card-light-hover p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 relative group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-100 group-hover:bg-navy-800 flex items-center justify-center transition-all duration-300">
                  {ind.icon}
                </div>
                
                <h3 className="mt-5 font-display font-bold text-base text-navy-800 group-hover:text-navy-950 transition-colors">
                  {ind.title}
                </h3>
                
                <p className="mt-2.5 font-sans text-xs text-slate-500 leading-relaxed">
                  {ind.description}
                </p>
              </div>

              {/* Decorative line highlight */}
              <div className="mt-6 w-8 h-0.5 bg-slate-200 group-hover:bg-gold-500 group-hover:w-16 transition-all duration-300" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
