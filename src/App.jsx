import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Membership from './components/Membership';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import CtaBanner from './components/CtaBanner';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gymDark text-white min-h-screen relative selection:bg-gymCrimson selection:text-white">
      {/* Navigation Header */}
      <Navbar />
      
      {/* Page Sections */}
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Services />
        <Membership />
        <Trainers />
        <Testimonials />
        <Gallery />
        <CtaBanner />
        <Contact />
      </main>

      {/* Footer Block */}
      <Footer />
    </div>
  );
}

export default App;
