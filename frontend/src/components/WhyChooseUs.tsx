import { motion } from 'framer-motion';
import { ShieldCheck, Percent, Clock, Settings2, Sliders, Headset } from 'lucide-react';

export default function WhyChooseUs() {
  const cards = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold-500" />,
      title: 'Trusted Supplier Network',
      description: 'We connect you only with ISO-certified, verified, and audited manufacturers. No middleman hassles, no quality compromises.'
    },
    {
      icon: <Percent className="w-6 h-6 text-gold-500" />,
      title: 'Competitive Pricing',
      description: 'Our bulk volume contracts and direct negotiation models ensure wholesale prices and significant cost savings for your business.'
    },
    {
      icon: <Clock className="w-6 h-6 text-gold-500" />,
      title: 'Fast Delivery',
      description: 'Time is money. We work with premium logistics partners to ensure prompt shipping, accurate tracking, and timeline-aligned delivery.'
    },
    {
      icon: <Settings2 className="w-6 h-6 text-gold-500" />,
      title: 'Technical Assistance',
      description: 'Not sure about technical specs? Our engineering and sourcing specialists help you choose the exact grade, ratings, and dimensions.'
    },
    {
      icon: <Sliders className="w-6 h-6 text-gold-500" />,
      title: 'Custom Procurement',
      description: 'From customized steel fabrications to rare solar panels, we handle bespoke on-demand orders according to design specifications.'
    },
    {
      icon: <Headset className="w-6 h-6 text-gold-500" />,
      title: 'Dedicated Support',
      description: 'Get a dedicated procurement manager for your account. Single point of contact for negotiations, status reports, and after-sales support.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-navy-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />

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
              Why Partner With Us
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 font-display font-bold text-3xl sm:text-4xl text-navy-800 tracking-tight"
          >
            Why Choose RK Trading
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-sans"
          >
            We align our processes with global B2B procurement standards to ensure efficiency, quality assurance, and transparency.
          </motion.p>
        </div>

        {/* Value Prop Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass-card-light glass-card-light-hover p-8 rounded-3xl transition-all duration-300 relative group"
            >
              {/* Gold gradient top border effect */}
              <div className="absolute top-0 inset-x-8 h-0.5 bg-gradient-to-r from-transparent via-gold-500/20 to-transparent group-hover:via-gold-500/60 transition-all duration-500" />
              
              <div className="w-12 h-12 rounded-2xl bg-navy-800 flex items-center justify-center shadow-lg shadow-navy-950/10">
                {card.icon}
              </div>
              
              <h3 className="mt-6 font-display font-bold text-lg text-navy-800 group-hover:text-navy-950 transition-colors">
                {card.title}
              </h3>
              
              <p className="mt-3 font-sans text-sm text-slate-500 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
