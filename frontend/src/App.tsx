import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import ProductCategories from './components/ProductCategories';
import HowItWorks from './components/HowItWorks';
import WhyChooseUs from './components/WhyChooseUs';
import RequestProductForm from './components/RequestProductForm';
import IndustriesServed from './components/IndustriesServed';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-slate-50 text-slate-900 font-sans min-h-screen">
      {/* Header Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Interactive Stats Panel */}
      <Stats />

      {/* What We Do Section */}
      <Services />

      {/* Sourcing Categories Section */}
      <ProductCategories />

      {/* How It Works Timeline */}
      <HowItWorks />

      {/* Why Choose Us Values */}
      <WhyChooseUs />

      {/* Custom Request Sourcing Form & CRM */}
      <RequestProductForm />

      {/* Sectors Served Grid */}
      <IndustriesServed />

      {/* Client Reviews */}
      <Testimonials />

      {/* Contact & Map Dashboard */}
      <Contact />

      {/* Brand Footer */}
      <Footer />
    </div>
  );
}

export default App;
