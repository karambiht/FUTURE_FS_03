import { FiUser, FiUsers, FiSliders, FiZap } from 'react-icons/fi';

export default function Services() {
  const services = [
    {
      icon: <FiUser className="text-gymCrimson w-8 h-8" />,
      title: 'Personal Training',
      description: 'Work 1-on-1 with a certified fitness professional. We construct a customized exercise program tailored specifically to your physiology, fitness level, and direct physical goals.',
      features: ['Customized workout structures', 'Form analysis & biomechanics focus', 'Progressive overload tracking', 'Flexible scheduling options'],
    },
    {
      icon: <FiUsers className="text-gymCrimson w-8 h-8" />,
      title: 'Group Classes',
      description: 'Participate in high-energy, motivating group class sessions led by experienced coaches. Experience structural variety and community motivation that pushes you to perform.',
      features: ['HIIT & athletic conditioning', 'Strength & conditioning classes', 'Mobility & structural core sessions', 'Structured for all fitness levels'],
    },
    {
      icon: <FiSliders className="text-gymCrimson w-8 h-8" />,
      title: 'Nutrition Coaching',
      description: 'Pair your hard physical training with customized nutrition plans. Learn nutritional science, balance your macros, and develop sustainable eating habits.',
      features: ['Macro-nutrient breakdown profiling', 'Weekly weight & body metric tracking', 'Sustainable lifestyle meal planning', 'Personal coaching accountability'],
    },
    {
      icon: <FiZap className="text-gymCrimson w-8 h-8" />,
      title: 'Strength Training',
      description: 'Focus heavily on building dense, lean muscle and increasing absolute strength. Master the core compound lifts in a professional strength environment.',
      features: ['Olympic lifting platforms', 'Premium free-weight dumbbell set', 'High-end structural power racks', 'Powerlifting technical coaching'],
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-gymGray border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gymCrimson font-heading text-sm font-extrabold tracking-widest uppercase mb-3 block">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-heading">
            Specialized <span className="text-gymCrimson">Training Programs</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            We provide structured, professional programs designed to deliver visible progress and long-term athletic health.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gymCard p-8 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header Icon + Title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-gymDark w-12 h-12 rounded-lg flex items-center justify-center border border-zinc-850">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wide">
                    {service.title}
                  </h3>
                </div>
                
                {/* Description */}
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                
                {/* Bullet Points */}
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-xs text-gray-400">
                      <span className="w-1.5 h-1.5 bg-gymCrimson rounded-full mr-2.5 flex-shrink-0"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Button */}
              <div>
                <a
                  href="#contact"
                  className="inline-block text-xs uppercase tracking-wider text-white font-bold border-b border-gymCrimson pb-1 hover:text-gymCrimson hover:border-white transition-colors duration-200"
                >
                  Inquire Program &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
