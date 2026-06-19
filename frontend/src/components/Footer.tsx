import { Linkedin, Twitter, Facebook, MessageSquare, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 border-t border-slate-900 pt-16 pb-8 relative overflow-hidden">
      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[250px] bg-gold-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-900">
          
          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex items-center group hover:scale-[1.02] transition-all duration-300">
              <img
                src="/logo.png?v=4"
                alt="RK Trading &amp; Solution Logo"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </a>
            
            <p className="text-xs font-semibold text-gold-400 italic">"Your Trust, Our Solution"</p>
            
            <p className="font-sans text-xs text-slate-400 leading-relaxed max-w-sm">
              RK Trading &amp; Solution is a premier B2B and B2C procurement and sourcing company. We bridge local verified suppliers with businesses seeking high-quality engineering, electrical, solar, and industrial equipment.
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-3 pt-2">
              {[
                { icon: <Linkedin className="w-4 h-4" />, href: 'https://linkedin.com' },
                { icon: <Twitter className="w-4 h-4" />, href: 'https://twitter.com' },
                { icon: <Facebook className="w-4 h-4" />, href: 'https://facebook.com' },
                { icon: <MessageSquare className="w-4 h-4" />, href: 'https://wa.me/918233181037' }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-navy-900 hover:bg-gold-500 hover:text-navy-900 border border-slate-800 text-slate-400 flex items-center justify-center transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Quick Links</h4>
            <ul className="space-y-2 text-xs font-sans text-slate-400">
              {['Services', 'Categories', 'How It Works', 'Why Choose Us', 'Industries', 'Testimonials'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="hover:text-gold-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Sourcing Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Services</h4>
            <ul className="space-y-2 text-xs font-sans text-slate-400">
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  Industrial Procurement
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  Electrical Products Supply
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  Solar solutions
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  Custom Sourcing Sprints
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  Vendor Compliance audits
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contacts info */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Contact Details</h4>
            <ul className="space-y-3 text-xs font-sans text-slate-400">
              <li className="leading-snug">
                <span className="block font-bold text-slate-300">Procurement Desk:</span>
                <a href="tel:+918233181037" className="hover:text-gold-400 transition-colors block">
                  +91 82331 81037
                </a>
                <a href="tel:+917427030431" className="hover:text-gold-400 transition-colors block mt-0.5">
                  +91 74270 30431
                </a>
              </li>
              <li className="leading-snug">
                <span className="block font-bold text-slate-300">Email:</span>
                <a href="mailto:rktradingandsolution@gmail.com" className="hover:text-gold-400 transition-colors">
                  rktradingandsolution@gmail.com
                </a>
              </li>
              <li className="leading-snug">
                <span className="block font-bold text-slate-300">Headquarters Address:</span>
                Plot no 18, Shankar Nagar B, Murlipura, Jaipur - 302039 (Rajasthan)
              </li>
            </ul>
          </div>

        </div>

        {/* Sub-Footer */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 font-sans space-y-4 md:space-y-0">
          <div>
            &copy; {currentYear} RK Trading &amp; Solution. All Rights Reserved.
          </div>
          
          <div className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>in India for global B2B procurement.</span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span>&bull;</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span>&bull;</span>
            <span className="hover:text-slate-400 cursor-pointer">ISO Certified</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
