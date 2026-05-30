import heroBg from '../assets/images/gym_hero_bg.png';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Elite Fitness Gym Interior"
          className="w-full h-full object-cover object-center"
        />
        {/* Cinematic Linear & Radial Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gymDark via-transparent to-black/30"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Accent Header */}
          <span className="text-gymCrimson font-heading text-sm sm:text-base font-extrabold tracking-widest uppercase mb-4 block">
            Welcome to Elite Fitness
          </span>
          
          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight uppercase leading-tight font-heading">
            Build Your Strength.<br />
            <span className="text-gymCrimson">Define Your Future.</span>
          </h1>
          
          {/* Core pitch / Subtext */}
          <p className="mt-6 text-gray-300 text-lg sm:text-xl max-w-2xl leading-relaxed">
            The ultimate strength and conditioning facility designed to help you unlock your physical potential. Join a professional, results-driven community with premium equipment and certified trainers.
          </p>
          
          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="bg-gymCrimson hover:bg-gymAccentHover text-white px-8 py-4 rounded-lg font-semibold tracking-wider uppercase transition-colors duration-200 shadow-lg shadow-gymCrimson/20 text-center"
            >
              Get Started Today
            </a>
            <a
              href="#services"
              className="border border-white hover:bg-white hover:text-gymDark text-white px-8 py-4 rounded-lg font-semibold tracking-wider uppercase transition-colors duration-200 text-center"
            >
              Explore Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
