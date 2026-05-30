import { FaStar } from 'react-icons/fa';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Robert Miller',
      goal: 'Lost 25 lbs & Gained Lean Muscle',
      text: 'Joining Elite Fitness completely shifted my approach to lifting. The coaches taught me proper biomechanics and how to track progressive overload. After six months, I feel stronger, have more energy, and finally built a consistent, injuries-free routine.',
      rating: 5,
    },
    {
      name: 'Elena Rostova',
      goal: 'Increased Max Squat by 80 lbs',
      text: 'The strength coaching here is unmatched. Marcus helped me fix my hip tracking issues on squats, allowing me to lift safely and blow past my previous plateaus. The equipment is always clean and the environment is focused on serious training.',
      rating: 5,
    },
    {
      name: 'James Peterson',
      goal: 'Restored Mobility & Cardiovascular Stamina',
      text: 'The combination of high-intensity group classes and Sarah’s yoga mobility sessions did wonders for my lower back pain. I can run and jump again without stiffness. It is an extremely supportive, encouraging atmosphere.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gymDark border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gymCrimson font-heading text-sm font-extrabold tracking-widest uppercase mb-3 block">
            Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-heading">
            What Our Members <span className="text-gymCrimson">Are Saying</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Read real feedback from local members who have achieved outstanding, measurable physical results.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gymCard p-8 rounded-xl border border-zinc-800 flex flex-col justify-between"
            >
              <div>
                {/* Stars Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} className="text-gymCrimson w-4 h-4" />
                  ))}
                </div>
                
                {/* Quote Text */}
                <p className="text-gray-300 text-sm sm:text-base italic leading-relaxed mb-8">
                  "{review.text}"
                </p>
              </div>

              {/* Client Identity & Metric */}
              <div className="border-t border-zinc-850 pt-4 mt-auto">
                <h4 className="text-base font-heading font-extrabold text-white uppercase tracking-wide">
                  {review.name}
                </h4>
                <span className="text-gymCrimson text-xs font-semibold block mt-1">
                  Result: {review.goal}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
