import { useState } from 'react';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'General Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${apiUrl}/inquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', program: 'General Inquiry', message: '' });
      
      // Auto-hide success screen after 5 seconds to let users send another message if needed
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err) {
      console.error('Submission error:', err);
      setErrorMessage(err.message || 'Failed to connect to the server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-gymGray border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gymCrimson font-heading text-sm font-extrabold tracking-widest uppercase mb-3 block">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight font-heading">
            Start Your <span className="text-gymCrimson">Transformation</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Have questions about memberships or training programs? Send us a message and our staff will respond within 24 hours.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side: Info & Map Placeholder (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="bg-gymCard p-8 rounded-xl border border-zinc-800 space-y-6">
              <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-6 pb-2 border-b border-zinc-850">
                Gym Details
              </h3>
              
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="bg-gymDark w-10 h-10 rounded-lg flex items-center justify-center border border-zinc-850 flex-shrink-0 mt-0.5">
                  <FiPhone className="text-gymCrimson w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-bold text-gray-400">Phone</h4>
                  <p className="text-white text-base mt-0.5 hover:text-gymCrimson transition-colors duration-200">
                    <a href="tel:+919876543210">+91 98765 43210</a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="bg-gymDark w-10 h-10 rounded-lg flex items-center justify-center border border-zinc-850 flex-shrink-0 mt-0.5">
                  <FiMail className="text-gymCrimson w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-bold text-gray-400">Email</h4>
                  <p className="text-white text-base mt-0.5 hover:text-gymCrimson transition-colors duration-200">
                    <a href="mailto:info@elitefitnessgym.com">info@elitefitnessgym.com</a>
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="bg-gymDark w-10 h-10 rounded-lg flex items-center justify-center border border-zinc-850 flex-shrink-0 mt-0.5">
                  <FiMapPin className="text-gymCrimson w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-bold text-gray-400">Location Address</h4>
                  <p className="text-white text-base mt-0.5 leading-relaxed">
                     Elite Fitness Gym<br />
                     23 Anna Main Road,<br />
                     Anna Nagar,<br />
                     Chennai, Tamil Nadu 600040
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="bg-gymDark w-10 h-10 rounded-lg flex items-center justify-center border border-zinc-850 flex-shrink-0 mt-0.5">
                  <FiClock className="text-gymCrimson w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-wider font-bold text-gray-400">Operating Hours</h4>
                  <div className="text-white text-sm mt-1 space-y-1">
                    <p><span className="font-semibold text-gray-300">A:</span> Elite Fitness Gym, 23 Anna Main Road, Anna Nagar, Chennai, Tamil Nadu 600040</p>
                    <p><span className="font-semibold text-gray-300">P:</span> +91 98765 43210</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gymCard border border-zinc-800 rounded-xl overflow-hidden p-4 flex flex-col justify-center h-full min-h-[220px]">
              <div className="relative border border-zinc-850 rounded-lg overflow-hidden bg-gymDark flex flex-col items-center justify-center text-center p-6 flex-grow">
                {/* Simulated Grid Background */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                
                {/* Mock Pointer */}
                <div className="relative z-10 bg-gymCrimson w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg animate-bounce mb-3">
                  <FiMapPin className="w-5 h-5" />
                </div>
                
                <h4 className="relative z-10 text-sm font-heading uppercase font-bold text-white tracking-wider">
                  Elite Fitness Gym Location Map
                </h4>
                <p className="relative z-10 text-gray-400 text-xs mt-1.5 max-w-xs leading-relaxed">
                   Interactive Map Integration Placeholder.<br />
                   Located in Anna Nagar, Chennai, easily accessible via main roads and public transport.
                </p>
                
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 mt-4 bg-gymCard hover:bg-zinc-800 text-white border border-zinc-700 px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors duration-200"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Form (7 columns) */}
          <div className="lg:col-span-7">
            <div className="bg-gymCard p-8 md:p-10 rounded-xl border border-zinc-800 h-full flex flex-col justify-center shadow-xl">
              <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-6 pb-2 border-b border-zinc-850">
                Send a Message
              </h3>
              
              {submitted ? (
                <div className="bg-gymDark border border-gymCrimson rounded-lg p-6 text-center space-y-3">
                  <h4 className="text-lg font-heading font-bold text-white uppercase">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-gray-300 text-sm">
                    Thank you for reaching out. A membership representative or head coach will contact you within the next business day.
                  </p>
                  <div className="w-8 h-8 border-2 border-gymCrimson border-t-transparent rounded-full animate-spin mx-auto mt-4"></div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-gymDark border border-zinc-800 rounded-lg py-3 px-4 text-white text-sm focus-ring transition-colors duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email & Phone Rows */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-gymDark border border-zinc-800 rounded-lg py-3 px-4 text-white text-sm focus-ring transition-colors duration-200"
                        placeholder="Enter your email address"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-gymDark border border-zinc-800 rounded-lg py-3 px-4 text-white text-sm focus-ring transition-colors duration-200"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  {/* Selected Program */}
                  <div>
                    <label htmlFor="program" className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-2">
                      Interested In
                    </label>
                    <select
                      id="program"
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      className="w-full bg-gymDark border border-zinc-800 rounded-lg py-3 px-4 text-white text-sm focus-ring transition-colors duration-200 cursor-pointer"
                    >
                      <option value="General Inquiry">General Gym Membership</option>
                      <option value="Personal Training">1-on-1 Personal Training</option>
                      <option value="Group Classes">High-Energy Group Classes</option>
                      <option value="Nutrition Coaching">Scientific Nutrition Coaching</option>
                      <option value="Free Guest Pass">Free 1-Day Pass Request</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-gymDark border border-zinc-800 rounded-lg py-3 px-4 text-white text-sm focus-ring transition-colors duration-200 resize-none"
                      placeholder="How can we help you achieve your goals?"
                    ></textarea>
                  </div>

                  {/* Error Message */}
                  {errorMessage && (
                    <div className="bg-red-950/20 border border-red-500/30 rounded-lg p-3 text-red-400 text-xs">
                      {errorMessage}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gymCrimson hover:bg-gymAccentHover text-white py-4 px-6 rounded-lg text-sm font-semibold uppercase tracking-wider transition-colors duration-200 shadow-md shadow-gymCrimson/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Sending...
                        </>
                      ) : (
                        'Send Message'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
