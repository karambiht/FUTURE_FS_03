import gallery1 from '../assets/images/gallery_1.png';
import gallery2 from '../assets/images/gallery_2.png';

export default function Gallery() {
  const images = [
    {
      src: gallery1,
      tag: 'Free Weights Area',
    },
    {
      src: gallery2,
      tag: 'Olympic Platforms',
    },
    {
      src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800',
      tag: 'Group Training Cycle Room',
    },
    {
      src: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800',
      tag: 'Athletic Turf Lane',
    },
  ];

  return (
    <section id="gallery" className="py-20 md:py-28 bg-gymGray border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gymCrimson font-heading text-sm font-extrabold tracking-widest uppercase mb-3 block">
            Our Facility
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-heading">
            Inside <span className="text-gymCrimson">Elite Fitness</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Take a look at our clean, professional training spaces, top-tier equipment, and energetic studios.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 group shadow-md"
            >
              {/* Image */}
              <img
                src={image.src}
                alt={image.tag}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Overlay Tag */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex items-end p-4">
                <span className="text-white text-xs sm:text-sm font-heading font-bold uppercase tracking-wider">
                  {image.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
