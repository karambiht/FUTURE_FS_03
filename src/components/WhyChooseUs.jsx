import { FiAward, FiUsers, FiCreditCard, FiTarget } from 'react-icons/fi';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FiAward className="text-gymCrimson w-8 h-8" />,
      title: 'Certified Trainers',
      description: 'Our coaching staff holds industry-leading certifications and university degrees in exercise science. We focus on proper form, science-backed protocols, and safe progression.',
    },
    {
      icon: <FiTarget className="text-gymCrimson w-8 h-8" />,
      title: 'Modern Equipment',
      description: 'Train with premium, professional-grade equipment. From custom squat racks and free weights to high-end cardio units and plate-loaded machines, we have what you need.',
    },
    {
      icon: <FiCreditCard className="text-gymCrimson w-8 h-8" />,
      title: 'Flexible Memberships',
      description: 'No pushy sales, no hidden registration fees, and no long-term contracts. We offer straightforward monthly pricing tiers to match your schedule and fitness level.',
    },
    {
      icon: <FiUsers className="text-gymCrimson w-8 h-8" />,
      title: 'Supportive Community',
      description: 'Join a positive, ego-free community of like-minded fitness enthusiasts. We welcome all levels and encourage everyone to train hard and lift each other up.',
    },
  ];

  return (
    <section id="why-us" className="py-20 md:py-28 bg-gymDark border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gymCrimson font-heading text-sm font-extrabold tracking-widest uppercase mb-3 block">
            Why Choose Elite
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-heading">
            Built for Your <span className="text-gymCrimson">Ultimate Progress</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            We provide a premium, focused training experience that sets a new standard for local fitness centers.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gymCard p-8 rounded-xl border border-zinc-800 hover:border-gymCrimson/40 transition-colors duration-300"
            >
              {/* Icon Container */}
              <div className="bg-gymDark w-14 h-14 rounded-lg flex items-center justify-center mb-6 border border-zinc-850">
                {feature.icon}
              </div>
              
              {/* Feature Title */}
              <h3 className="text-lg font-heading font-bold text-white uppercase tracking-wide mb-3">
                {feature.title}
              </h3>
              
              {/* Feature Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
