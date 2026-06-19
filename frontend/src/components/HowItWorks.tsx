import { motion } from 'framer-motion';
import { ClipboardList, Search, FileSpreadsheet, Truck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      icon: <ClipboardList className="w-6 h-6 text-white" />,
      title: 'Submit Requirement',
      description: 'Fill out our product request form with your specifications, quantity, and deadline. You can specify precise technical details or brand preferences.'
    },
    {
      step: '02',
      icon: <Search className="w-6 h-6 text-white" />,
      title: 'We Find Suppliers',
      description: 'Our expert team matches your requirement with our vetted network of 500+ manufacturers across India, checking quality certifications and lead times.'
    },
    {
      step: '03',
      icon: <FileSpreadsheet className="w-6 h-6 text-white" />,
      title: 'Receive Quotation',
      description: 'We negotiate on your behalf to compile competitive prices into a single detailed quote, ensuring the best deal with no hidden fees.'
    },
    {
      step: '04',
      icon: <Truck className="w-6 h-6 text-white" />,
      title: 'Delivery & Support',
      description: 'Upon confirmation, we manage shipping, quality assurance checks, and dispatch clearances, delivering products straight to your warehouse or project site.'
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-navy-600/5 rounded-full blur-[100px] pointer-events-none" />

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
              Sourcing Process
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 font-display font-bold text-3xl sm:text-4xl text-navy-800 tracking-tight"
          >
            How It Works
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-sans"
          >
            Our seamless procurement pipeline saves you time, reduces overheads, and guarantees high-quality delivery for all your business needs.
          </motion.p>
        </div>

        {/* Timeline Layout */}
        <div className="relative mt-16">
          
          {/* Vertical central line (desktop only) */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-0.5 bg-slate-200 hidden lg:block" />

          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className="flex flex-col lg:flex-row items-center relative">
                  
                  {/* Left Side Container (Takes space on desktop, alternates side content) */}
                  <div className={`w-full lg:w-1/2 flex justify-end px-0 lg:px-12 ${isEven ? 'lg:order-1' : 'lg:order-3 lg:justify-start'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.6, type: 'spring', bounce: 0.15 }}
                      className="glass-card-light glass-card-light-hover p-6 sm:p-8 rounded-3xl w-full max-w-lg shadow-md hover:shadow-lg relative group transition-all"
                    >
                      <span className="absolute -top-4 -right-4 w-12 h-12 flex items-center justify-center font-display font-extrabold text-2xl text-slate-200 group-hover:text-gold-500/30 transition-colors pointer-events-none select-none">
                        {step.step}
                      </span>
                      
                      <h3 className="font-display font-bold text-lg sm:text-xl text-navy-800">
                        {step.title}
                      </h3>
                      
                      <p className="mt-3 font-sans text-sm text-slate-500 leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Central Node Badge */}
                  <div className="absolute left-4 lg:left-1/2 transform lg:-translate-x-1/2 top-0 lg:top-1/2 lg:-translate-y-1/2 z-20 lg:order-2">
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 120, delay: 0.2 }}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-navy-800 to-navy-900 border-4 border-white flex items-center justify-center shadow-md shadow-navy-950/20"
                    >
                      <div className="w-5 h-5 flex items-center justify-center">
                        {step.icon}
                      </div>
                    </motion.div>
                  </div>

                  {/* Right Side Container (Takes space on desktop, alternates side content) */}
                  <div className={`w-full lg:w-1/2 px-0 lg:px-12 ${isEven ? 'lg:order-3' : 'lg:order-1'}`}>
                    {/* Empty placeholder on desktop to keep the alternate flow */}
                    <div className="hidden lg:block w-full max-w-lg" />
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
