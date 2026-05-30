import trainer1 from '../assets/images/trainer_1.png';
import trainer2 from '../assets/images/trainer_2.png';
import trainer3 from '../assets/images/trainer_3.png';

export default function Trainers() {
  const trainers = [
    {
      name: 'Marcus Vance',
      role: 'Head Strength & Conditioning Coach',
      bio: 'Marcus has over 8 years of coaching experience and holds a B.S. in Kinesiology. He specializes in compound lifting technique, power progression, and physical conditioning.',
      image: trainer1,
    },
    {
      name: 'Sarah Jenkins',
      role: 'Yoga & Functional Mobility Director',
      bio: 'Sarah is a certified 500-RYT coach with a background in functional mobility. She helps athletes optimize their physical recovery, expand joint range of motion, and build durable frames.',
      image: trainer2,
    },
    {
      name: 'David Cho',
      role: 'High-Performance & HIIT Specialist',
      bio: 'David is a former collegiate athlete who specializes in aerobic capacity and speed development. He designs high-intensity conditioning protocols that build absolute stamina.',
      image: trainer3,
    },
  ];

  return (
    <section id="trainers" className="py-20 md:py-28 bg-gymGray border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gymCrimson font-heading text-sm font-extrabold tracking-widest uppercase mb-3 block">
            Our Elite Coaches
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-heading">
            Expert <span className="text-gymCrimson">Guidance & Support</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Train under certified professionals committed to safe biomechanics and sustainable results.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className="bg-gymCard rounded-xl overflow-hidden border border-zinc-800 flex flex-col h-full"
            >
              {/* Photo Area */}
              <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-zinc-950">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              {/* Detail Content Area */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                {/* Specialization */}
                <span className="text-gymCrimson text-xs uppercase tracking-wider font-bold mb-2">
                  {trainer.role}
                </span>
                
                {/* Name */}
                <h3 className="text-xl font-heading font-extrabold text-white uppercase tracking-wide mb-4">
                  {trainer.name}
                </h3>
                
                {/* Bio */}
                <p className="text-gray-300 text-sm leading-relaxed flex-grow">
                  {trainer.bio}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
