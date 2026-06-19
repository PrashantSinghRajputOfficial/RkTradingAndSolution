import { motion } from 'framer-motion';
import { Star, Quote, UserCheck } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Rajesh Mehta',
      role: 'Procurement Director',
      company: 'Premier Infrastructure Ltd, Ahmedabad',
      stars: 5,
      comment: 'RK Trading has become our primary partner for sourcing high-volume electrical switchgear and TMT steel. Their ability to deliver verified, testing-compliant industrial products across our major Gujarat project sites is highly impressive.'
    },
    {
      name: 'Amit Sharma',
      role: 'Founder',
      company: 'SunSpark Solar Systems, Jaipur',
      stars: 5,
      comment: 'We used to source solar racking components and custom cables from multiple vendors, causing project delays. RK Trading streamlined everything. They sourced the panels and custom structures within a week, beating competitor pricing.'
    },
    {
      name: 'Priya Nair',
      role: 'General Manager (Operations)',
      company: 'Apex Manufacturing, Chennai',
      stars: 5,
      comment: 'Their custom product sourcing desk is remarkable. We had a rare specification pump that failed, halting assembly lines. RK Trading identified a verified manufacturer in Pune and shipped the replacements within 48 hours.'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background visual components */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-navy-600/5 rounded-full blur-[130px] pointer-events-none" />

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
              Client Feedback
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 font-display font-bold text-3xl sm:text-4xl text-navy-800 tracking-tight"
          >
            Trusted by Procurement Managers
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-sans"
          >
            See how RK Trading &amp; Solution helps companies across India optimize their supply chains and scale up project timelines.
          </motion.p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card-light glass-card-light-hover p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 relative group"
            >
              {/* Quote icon background decoration */}
              <Quote className="absolute right-6 top-6 w-12 h-12 text-slate-100 group-hover:text-gold-500/5 transition-colors pointer-events-none select-none" />

              <div>
                {/* 5-star rating */}
                <div className="flex items-center space-x-1">
                  {[...Array(rev.stars)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>

                <p className="mt-6 font-sans text-sm text-slate-600 italic leading-relaxed relative z-10">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center text-white font-display font-bold text-xs shrink-0 shadow-md">
                  {rev.name.split(' ').map(n => n[0]).join('')}
                </div>
                
                <div>
                  <h4 className="font-display font-bold text-sm text-navy-800">{rev.name}</h4>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{rev.role}</p>
                  <p className="text-[11px] text-slate-500 font-semibold leading-tight">{rev.company}</p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center flex items-center justify-center space-x-2 text-xs font-semibold text-slate-500"
        >
          <UserCheck className="w-4 h-4 text-gold-500" />
          <span>All reviews are authenticated B2B customer surveys.</span>
        </motion.div>

      </div>
    </section>
  );
}
