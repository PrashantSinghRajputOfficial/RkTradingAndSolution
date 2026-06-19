import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Database, User, Building, Phone, Mail, FileText, Scale, MapPin } from 'lucide-react';

interface Inquiry {
  id: string;
  name: string;
  companyName: string;
  phone: string;
  email: string;
  productRequired: string;
  quantity: string;
  location: string;
  message: string;
  submittedAt: string;
}

export default function RequestProductForm() {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    phone: '',
    email: '',
    productRequired: '',
    quantity: '',
    location: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Load submissions from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('rk_trading_inquiries');
      if (saved) {
        setInquiries(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load inquiries', e);
    }
  }, []);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.productRequired.trim()) newErrors.productRequired = 'Product required is required';
    if (!formData.quantity.trim()) newErrors.quantity = 'Quantity is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on type
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API delay
    setTimeout(() => {
      const newInquiry: Inquiry = {
        id: 'INQ-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
        ...formData,
        submittedAt: new Date().toLocaleString()
      };

      const updated = [newInquiry, ...inquiries];
      setInquiries(updated);
      localStorage.setItem('rk_trading_inquiries', JSON.stringify(updated));

      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        companyName: '',
        phone: '',
        email: '',
        productRequired: '',
        quantity: '',
        location: '',
        message: ''
      });
    }, 1200);
  };

  return (
    <section id="request-form" className="py-24 bg-navy-950 relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-navy-600/30 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gold-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Sourcing Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500 bg-gold-500/10 border border-gold-500/20 px-3.5 py-1.5 rounded-full inline-block">
                On-Demand Sourcing
              </span>
              
              <h2 className="mt-6 font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                Can't Find Your Product? <br />
                <span className="text-gradient-gold">We Will Arrange It.</span>
              </h2>
              
              <p className="mt-4 font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
                Whether you need a rare replacement valve, a heavy-duty industrial transformer, customized solar racking components, or specialized construction materials—our custom sourcing pipeline has you covered.
              </p>

              {/* Guarantees List */}
              <div className="mt-10 space-y-5">
                {[
                  {
                    title: 'Quotes Within 24-48 Hours',
                    desc: 'We process custom sourcing queries quickly, providing you with verified pricing options.'
                  },
                  {
                    title: 'Vetted Quality Assurance',
                    desc: 'All custom sourced items pass strict quality inspection protocols before shipping.'
                  },
                  {
                    title: 'Direct Wholesale Pricing',
                    desc: 'We bypass brokers to negotiate directly with original manufacturers to keep costs low.'
                  },
                  {
                    title: 'Complete Logistics Management',
                    desc: 'We handle the dispatch, clearances, shipping paperwork, and final delivery.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <div className="w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-500" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">{item.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mock CRM Toggle Link */}
            <div className="mt-12 pt-6 border-t border-slate-800/80">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="inline-flex items-center text-xs font-semibold text-slate-400 hover:text-gold-400 transition-colors"
              >
                <Database className="w-4 h-4 mr-2" />
                {showHistory ? 'Hide Sourcing Inquiry CRM Logs' : 'View Sourcing Inquiry CRM Logs (Local)'}
                <span className="ml-2 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              </button>
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl relative"
            >
              {/* Form header */}
              <div className="mb-6">
                <h3 className="font-display font-bold text-lg text-white">Sourcing Request Form</h3>
                <p className="text-xs text-slate-400">Fill in the specifications below and our sourcing desk will contact you.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Name field */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Your Name*</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full bg-navy-900/60 border ${errors.name ? 'border-red-500' : 'border-slate-800 hover:border-slate-700 focus:border-gold-500'} rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors`}
                        placeholder="John Doe"
                      />
                    </div>
                    {errors.name && <p className="text-[10px] text-red-500 mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{errors.name}</p>}
                  </div>

                  {/* Company Name field */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Company Name (B2B)</label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className="w-full bg-navy-900/60 border border-slate-800 hover:border-slate-700 focus:border-gold-500 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                        placeholder="Enter Company Name"
                      />
                    </div>
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Phone field */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Phone Number*</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full bg-navy-900/60 border ${errors.phone ? 'border-red-500' : 'border-slate-800 hover:border-slate-700 focus:border-gold-500'} rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors`}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    {errors.phone && <p className="text-[10px] text-red-500 mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{errors.phone}</p>}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Email Address*</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full bg-navy-900/60 border ${errors.email ? 'border-red-500' : 'border-slate-800 hover:border-slate-700 focus:border-gold-500'} rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors`}
                        placeholder="procurement@company.com"
                      />
                    </div>
                    {errors.email && <p className="text-[10px] text-red-500 mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{errors.email}</p>}
                  </div>

                </div>

                {/* Product Sourcing Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Product Required */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Product Required*</label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        name="productRequired"
                        value={formData.productRequired}
                        onChange={handleInputChange}
                        className={`w-full bg-navy-900/60 border ${errors.productRequired ? 'border-red-500' : 'border-slate-800 hover:border-slate-700 focus:border-gold-500'} rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors`}
                        placeholder="e.g. 50kW On-Grid Solar Inverter"
                      />
                    </div>
                    {errors.productRequired && <p className="text-[10px] text-red-500 mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{errors.productRequired}</p>}
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Quantity / Units Required*</label>
                    <div className="relative">
                      <Scale className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleInputChange}
                        className={`w-full bg-navy-900/60 border ${errors.quantity ? 'border-red-500' : 'border-slate-800 hover:border-slate-700 focus:border-gold-500'} rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors`}
                        placeholder="e.g. 10 Pcs or 2 Tons"
                      />
                    </div>
                    {errors.quantity && <p className="text-[10px] text-red-500 mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{errors.quantity}</p>}
                  </div>

                </div>

                {/* Location field */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Delivery Location*</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className={`w-full bg-navy-900/60 border ${errors.location ? 'border-red-500' : 'border-slate-800 hover:border-slate-700 focus:border-gold-500'} rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors`}
                      placeholder="e.g. Mumbai, Maharashtra"
                    />
                  </div>
                  {errors.location && <p className="text-[10px] text-red-500 mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{errors.location}</p>}
                </div>

                {/* Message field */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Technical Specifications / Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full bg-navy-900/60 border border-slate-800 hover:border-slate-700 focus:border-gold-500 rounded-xl py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors resize-none"
                    placeholder="Enter detailed grade, brand preferences, specifications, or compliance standards..."
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider text-navy-900 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 disabled:opacity-50 transition-all flex items-center justify-center cursor-pointer shadow-lg shadow-gold-500/10 hover:shadow-gold-500/25"
                >
                  {isSubmitting ? (
                    <span className="flex items-center space-x-2">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-navy-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Checking supplier network...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      Request Product
                      <Send className="w-3.5 h-3.5 ml-2" />
                    </span>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

        </div>

        {/* Local CRM Inquiry Viewer Overlay */}
        <AnimatePresence>
          {showHistory && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-12 overflow-hidden border border-slate-800 rounded-3xl bg-navy-900/60 p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <h3 className="font-display font-bold text-base text-white flex items-center">
                    <Database className="w-5 h-5 mr-2 text-gold-500" />
                    Sourcing Inquiries CRM Log (Simulated Dashboard)
                  </h3>
                  <p className="text-xs text-slate-400">These submissions represent leads that would normally flow directly into your sales ERP or HubSpot CRM.</p>
                </div>
                <button
                  onClick={() => {
                    localStorage.removeItem('rk_trading_inquiries');
                    setInquiries([]);
                  }}
                  className="text-[10px] font-bold text-red-400 hover:text-red-300 border border-red-500/20 hover:border-red-500/50 px-3 py-1.5 rounded-lg transition-all"
                >
                  Clear CRM Logs
                </button>
              </div>

              {inquiries.length === 0 ? (
                <p className="text-center text-slate-500 py-10 text-sm font-sans">No inquiries logged yet. Submit the form above to trigger a lead entry.</p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300 min-w-[700px]">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/40 text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                        <th className="py-3 px-4">ID / Time</th>
                        <th className="py-3 px-4">Customer Details</th>
                        <th className="py-3 px-4">Product Requested</th>
                        <th className="py-3 px-4">Qty</th>
                        <th className="py-3 px-4">Location</th>
                        <th className="py-3 px-4">Spec / Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {inquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-slate-900/20">
                          <td className="py-3 px-4">
                            <span className="font-mono text-gold-400 font-bold block">{inq.id}</span>
                            <span className="text-[10px] text-slate-500">{inq.submittedAt}</span>
                          </td>
                          <td className="py-3 px-4 font-sans">
                            <span className="font-bold text-white block">{inq.name}</span>
                            <span className="text-slate-400 block">{inq.companyName || 'Retail Customer'}</span>
                            <span className="text-[10px] text-slate-500">{inq.email} | {inq.phone}</span>
                          </td>
                          <td className="py-3 px-4 font-bold text-white">{inq.productRequired}</td>
                          <td className="py-3 px-4 text-slate-300 font-mono">{inq.quantity}</td>
                          <td className="py-3 px-4 text-slate-300">{inq.location}</td>
                          <td className="py-3 px-4 max-w-[200px] truncate text-slate-400">{inq.message || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success Modal */}
        <AnimatePresence>
          {isSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-navy-900 border border-gold-500/30 rounded-3xl p-8 max-w-md w-full shadow-2xl text-center relative"
              >
                <div className="w-16 h-16 rounded-full bg-gold-500/10 border-2 border-gold-500 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-gold-500" />
                </div>
                
                <h3 className="font-display font-extrabold text-2xl text-white">Sourcing Request Received</h3>
                
                <p className="mt-3 font-sans text-sm text-slate-300 leading-relaxed">
                  Thank you! Your sourcing inquiry has been successfully saved to our system. Our procurement specialists are currently scanning our audited supplier database.
                </p>

                <div className="mt-6 p-4 rounded-xl bg-slate-900/60 text-left border border-slate-800 text-xs text-slate-400 space-y-2">
                  <p><span className="font-bold text-white">Reference ID:</span> <span className="font-mono text-gold-400">INQ-{(inquiries[0]?.id || '').split('-')[1] || 'SUCCESS'}</span></p>
                  <p><span className="font-bold text-white">Estimated Response:</span> Within 24 Hours</p>
                </div>

                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 transition-colors"
                >
                  Return to Site
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
