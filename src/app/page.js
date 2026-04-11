import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Staffing from '@/components/Staffing';
import Services from '@/components/Services';
import TechStack from '@/components/TechStack';
import Testimonials from '@/components/Testimonials';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Staffing />
      <Services />
      
      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square glass gradient-bg opacity-10 absolute -inset-4 blur-3xl"></div>
              <div className="relative glass p-4 aspect-video flex items-center justify-center overflow-hidden">
                <div className="text-8xl font-black text-white/5 absolute select-none">SR TECH</div>
                <div className="z-10 text-center space-y-4">
                  <h3 className="text-3xl font-bold">Years of Excellence</h3>
                  <p className="text-blue-400 font-mono">ESTABLISHED & TRUSTED</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold">Leading the <span className="gradient-text">Digital</span> Frontier</h2>
              <p className="text-xl text-gray-400">
                Based in Hyderabad, SR Tech Solutions has grown from a local IT vendor 
                to a global consulting powerhouse. We believe in the power of people 
                and technology to transform business outcomes.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Experts Placed</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-white">100+</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest">Global Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TechStack />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}

