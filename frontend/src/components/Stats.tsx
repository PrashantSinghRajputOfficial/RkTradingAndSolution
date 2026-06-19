import { useRef, useEffect, useState } from 'react';
import { useInView, motion } from 'framer-motion';
import { Package, Users, Award, MapPin } from 'lucide-react';

interface CounterProps {
  value: number;
  duration?: number;
}

function AnimatedCounter({ value, duration = 1.5 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    const end = value;
    const totalMiliseconds = duration * 1000;
    
    // Smooth step-up increment logic
    const frameRate = 1000 / 60; // 60 FPS
    const totalFrames = Math.round(totalMiliseconds / frameRate);
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      
      // Ease out quad formula for smooth decelerating animation
      const easeOutQuad = progress * (2 - progress);
      const currentCount = Math.round(easeOutQuad * end);

      if (frame >= totalFrames) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(currentCount);
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  const statsData = [
    {
      id: 1,
      icon: <Package className="w-6 h-6 text-gold-500" />,
      value: 1000,
      suffix: '+',
      title: 'Products Available',
      desc: 'Electrical, Solar & Industrial'
    },
    {
      id: 2,
      icon: <Users className="w-6 h-6 text-gold-500" />,
      value: 500,
      suffix: '+',
      title: 'Suppliers Network',
      desc: 'Verified Manufacturers Pan India'
    },
    {
      id: 3,
      icon: <Award className="w-6 h-6 text-gold-500" />,
      value: 100,
      suffix: '+',
      title: 'Happy Clients',
      desc: 'Corporate & Retail Partners'
    },
    {
      id: 4,
      icon: <MapPin className="w-6 h-6 text-gold-500" />,
      value: 28,
      suffix: '+',
      title: 'States Served',
      desc: 'Pan India Sourcing & Delivery'
    }
  ];

  return (
    <section className="relative z-20 bg-navy-900 pb-24 pt-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card py-6 px-6 rounded-2xl flex items-center space-x-5 shadow-xl shadow-navy-950/20 relative group hover:border-gold-500/30 transition-all duration-300"
            >
              {/* Hover card border/light effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-gold-500/0 to-gold-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="w-12 h-12 rounded-xl bg-navy-800/80 border border-slate-700/50 flex items-center justify-center shrink-0">
                {stat.icon}
              </div>

              <div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  <AnimatedCounter value={stat.value} />
                  <span className="text-gold-500">{stat.suffix}</span>
                </div>
                <h3 className="text-sm font-semibold text-white mt-0.5">{stat.title}</h3>
                <p className="text-[11px] text-slate-350 mt-0.5 leading-snug">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
