import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare, ExternalLink } from 'lucide-react';

export default function Contact() {
  const contactDetails = [
    {
      icon: <Phone className="w-5 h-5 text-gold-500" />,
      title: 'Call Support / Mobile',
      value: '+91 82331 81037 / +91 74270 30431',
      sub: 'Mr. Deepesh Singh (Owner)',
      href: 'tel:+918233181037'
    },
    {
      icon: <Mail className="w-5 h-5 text-gold-500" />,
      title: 'Email Procurement',
      value: 'rktradingandsolution@gmail.com',
      sub: 'Response within 12 hours',
      href: 'mailto:rktradingandsolution@gmail.com'
    },
    {
      icon: <MapPin className="w-5 h-5 text-gold-500" />,
      title: 'Registered Office',
      value: 'Plot no 18, Shankar Nagar B, Murlipura, Jaipur - 302039',
      sub: 'Rajasthan, India',
      href: 'https://share.google/iE3hk1dg1UwKxMwLj'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-navy-900 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-navy-600/30 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-gold-600/5 rounded-full blur-[140px] pointer-events-none" />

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
              Get In Touch
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Start Your Sourcing Today
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-sans"
          >
            Have a custom order or need immediate procurement consulting? Reach out via call, email, or chat directly with our sourcing desk.
          </motion.p>
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {contactDetails.map((detail, idx) => (
                <motion.a
                  key={idx}
                  href={detail.href}
                  target={detail.href.startsWith('http') ? '_blank' : undefined}
                  rel={detail.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card p-5 rounded-2xl flex items-start space-x-4 border border-slate-800 hover:border-gold-500/30 transition-all duration-300 block group"
                >
                  <div className="w-10 h-10 rounded-xl bg-navy-800 flex items-center justify-center shrink-0 border border-slate-700/50">
                    {detail.icon}
                  </div>
                  <div>
                    <h3 className="text-[11px] font-bold text-gold-400 uppercase tracking-wider">{detail.title}</h3>
                    <p className="mt-1 font-display font-bold text-sm sm:text-base text-white group-hover:text-gold-500 transition-colors duration-300 leading-snug">
                      {detail.value}
                    </p>
                    <p className="mt-1 font-sans text-xs text-slate-400">{detail.sub}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* WhatsApp Chat Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a
                href="https://wa.me/918233181037?text=Hello%20RK%20Trading%20%26%20Solution%2C%20I%20have%20a%20product%20sourcing%20inquiry."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-4 px-6 rounded-2xl font-semibold text-xs uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25 transition-all duration-300"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Chat on WhatsApp Desk
              </a>
            </motion.div>
          </div>

          {/* Real Google Map Embed */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl overflow-hidden min-h-[380px] h-full border border-slate-800 relative"
            >
              <iframe
                src="https://maps.google.com/maps?q=RK%20TRADING%20%26%20SOLUTIONS%2C%20Plot%20no%2018%2C%20shankar%20nagar%2C%20Murlipura%2C%20Jaipur%2C%20Rajasthan%20302039&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="RK Trading & Solution Location Map"
                className="w-full h-full min-h-[380px] filter invert-[0.9] hue-rotate-[180deg] contrast-[0.95]"
              />

              <div className="absolute top-4 right-4">
                <a
                  href="https://share.google/iE3hk1dg1UwKxMwLj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card border border-slate-800 hover:border-gold-500/30 p-2.5 rounded-lg text-[10px] font-bold text-slate-350 bg-navy-950/80 backdrop-blur-md flex items-center space-x-1.5 transition-all"
                >
                  <span>Open Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
