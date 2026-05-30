export default function CtaBanner() {
  return (
    <section className="py-16 bg-gymDark border-t border-zinc-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gymCard border border-zinc-800 rounded-2xl p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left relative overflow-hidden shadow-xl">
          
          {/* Subtle Accent Side Line */}
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gymCrimson"></div>
          
          {/* Text block */}
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight font-heading mb-4">
              Ready to Start Your <span className="text-gymCrimson">Fitness Journey?</span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Contact us today to claim a complimentary 1-day guest pass or schedule a free consultation session with one of our certified coaches. No obligation, no pressure.
            </p>
          </div>
          
          {/* CTA Button */}
          <div className="flex-shrink-0">
            <a
              href="#contact"
              className="inline-block bg-gymCrimson hover:bg-gymAccentHover text-white px-8 py-4 rounded-lg font-semibold tracking-wider uppercase transition-colors duration-200 shadow-lg shadow-gymCrimson/25 whitespace-nowrap"
            >
              Get My Free Pass
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
