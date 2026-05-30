import { FiCheck, FiX } from 'react-icons/fi';

export default function Membership() {
  const plans = [
    {
      name: 'Basic Plan',
      price: '$49',
      period: 'month',
      description: 'Perfect for independent trainees looking for high-end equipment.',
      features: [
        { text: 'Full access to gym floor & equipment', included: true },
        { text: 'Locker rooms & shower access', included: true },
        { text: '1 Complimentary fitness assessment', included: true },
        { text: 'Group fitness classes', included: false },
        { text: '1-on-1 personal training sessions', included: false },
        { text: 'Customized nutrition mapping', included: false },
      ],
      cta: 'Choose Basic',
      highlighted: false,
    },
    {
      name: 'Pro Plan',
      price: '$79',
      period: 'month',
      description: 'The standard choice for active individuals seeking structured progress.',
      features: [
        { text: 'Full access to gym floor & equipment', included: true },
        { text: 'Locker rooms & shower access', included: true },
        { text: 'Unlimited group fitness classes', included: true },
        { text: 'Customized nutrition mapping', included: true },
        { text: '2 Personal coaching sessions / mo', included: true },
        { text: '1-on-1 personal training sessions', included: false },
      ],
      cta: 'Choose Pro Plan',
      highlighted: true,
    },
    {
      name: 'Premium Plan',
      price: '$119',
      period: 'month',
      description: 'The complete coaching experience for absolute results and support.',
      features: [
        { text: 'Full access to gym floor & equipment', included: true },
        { text: 'Locker rooms & shower access', included: true },
        { text: 'Unlimited group fitness classes', included: true },
        { text: 'Customized nutrition mapping', included: true },
        { text: '4 Personal coaching sessions / mo', included: true },
        { text: 'Priority scheduling & guest passes', included: true },
      ],
      cta: 'Choose Premium',
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-28 bg-gymDark border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gymCrimson font-heading text-sm font-extrabold tracking-widest uppercase mb-3 block">
            Membership Plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-heading">
            Choose Your <span className="text-gymCrimson">Level of Entry</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            No contracts, no hidden initiation fees. Cancel or upgrade your active plan at any time.
          </p>
        </div>

        {/* Pricing Tables Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-gymCard rounded-xl border flex flex-col justify-between relative overflow-hidden transition-transform duration-300 ${
                plan.highlighted
                  ? 'border-gymCrimson border-2 md:-translate-y-2'
                  : 'border-zinc-800'
              }`}
            >
              {/* Most Popular Badge */}
              {plan.highlighted && (
                <div className="bg-gymCrimson text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 absolute top-0 right-0 rounded-bl-lg">
                  Most Popular
                </div>
              )}

              {/* Top Details */}
              <div className="p-8 pb-4">
                <span className="text-gray-400 uppercase tracking-widest text-xs font-bold font-heading">
                  {plan.name}
                </span>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white font-heading">
                    {plan.price}
                  </span>
                  <span className="text-gray-400 text-sm ml-2">
                    / {plan.period}
                  </span>
                </div>
                <p className="mt-4 text-gray-300 text-sm leading-relaxed min-h-[40px]">
                  {plan.description}
                </p>
              </div>

              {/* Features List */}
              <div className="px-8 py-4 border-t border-zinc-850">
                <ul className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      {feature.included ? (
                        <FiCheck className="text-gymCrimson w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                      ) : (
                        <FiX className="text-zinc-650 w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                      )}
                      <span className={feature.included ? 'text-gray-200' : 'text-zinc-500 line-through'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="p-8 pt-4">
                <a
                  href="#contact"
                  className={`w-full text-center block py-3.5 px-6 rounded-lg text-sm font-semibold uppercase tracking-wider transition-colors duration-200 ${
                    plan.highlighted
                      ? 'bg-gymCrimson hover:bg-gymAccentHover text-white shadow-md shadow-gymCrimson/10'
                      : 'border border-zinc-700 hover:border-white text-white'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
