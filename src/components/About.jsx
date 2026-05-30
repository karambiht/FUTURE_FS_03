export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-gymGray border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Brand Story & Overview */}
          <div>
            <span className="text-gymCrimson font-heading text-sm font-extrabold tracking-widest uppercase mb-3 block">
              About Our Gym
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-heading mb-6">
              A Premium Standard of <span className="text-gymCrimson">Fitness Excellence</span>
            </h2>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
              Founded in 2018, Elite Fitness Gym was born out of a desire to create a premium training environment that focuses purely on results, safety, and community. We rejected the commercial, crowded gym concept to build a structured space where members can thrive under the guidance of top-tier professionals.
            </p>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
              Whether you are an elite athlete seeking to optimize performance or a beginner starting your fitness journey, our facility is equipped and structured to support your progression. We provide elite strength gear, supportive coaches, and clear plans to help you reach your goals.
            </p>
            
            {/* Business Credibility Metrics */}
            <div className="grid grid-cols-3 gap-6 border-t border-zinc-800 pt-8">
              <div>
                <div className="text-3xl md:text-4xl font-extrabold text-white font-heading">
                  8+
                </div>
                <div className="text-xs uppercase tracking-wider text-gray-400 mt-1 font-semibold">
                   Years of Excellence
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-extrabold text-white font-heading">
                  5,000+
                </div>
                <div className="text-xs uppercase tracking-wider text-gray-400 mt-1 font-semibold">
                  Active Members
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-extrabold text-white font-heading">
                  100%
                </div>
                <div className="text-xs uppercase tracking-wider text-gray-400 mt-1 font-semibold">
                  Goal Success
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Mission and Image Panel */}
          <div className="bg-gymCard p-8 md:p-12 rounded-xl border border-zinc-800 shadow-xl relative overflow-hidden">
            {/* Subtle corner crimson ribbon/badge for premium style */}
            <div className="absolute top-0 right-0 bg-gymCrimson text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1 rotate-45 translate-x-4 translate-y-3">
              Elite
            </div>
            
            <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-6 pb-2 border-b border-zinc-800">
              Our Core Mission
            </h3>
            <blockquote className="text-gray-200 text-lg md:text-xl italic leading-relaxed mb-6 font-medium">
              "To empower our local community members to break through physical barriers, build functional resilience, and live healthier, happier lives through structured coaching, expert support, and world-class equipment."
            </blockquote>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              We believe fitness is not a temporary phase, but a lifelong commitment to self-mastery. By emphasizing safe biomechanics, proper nutrition, and progressive overload, we ensure our members make sustainable, lifelong progress without injury.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
