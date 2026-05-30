import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gymDark border-t border-zinc-900 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 pb-12 border-b border-zinc-900/60">
          
          {/* Column 1: Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white uppercase tracking-wider mb-4">
              Elite Fitness Gym
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Premium strength and conditioning center dedicated to helping you achieve physical longevity, functional health, and absolute performance results.
            </p>
            <div className="text-gray-400 text-sm space-y-1">
              <p><span className="font-semibold text-gray-300">P:</span> +91 98765 43210</p>
              <p><span className="font-semibold text-gray-300">E:</span> info@elitefitnessgym.com</p>
              <p><span className="font-semibold text-gray-300">A:</span> Elite Fitness Gym, 23 Anna Main Road, Anna Nagar, Chennai, Tamil Nadu 600040</p>
            </div>
          </div>

          {/* Column 2: Operating Hours */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white uppercase tracking-wider mb-4">
              Gym Hours
            </h3>
            <ul className="text-gray-400 text-sm space-y-2.5">
              <li className="flex justify-between border-b border-zinc-900 pb-1.5">
                <span className="font-medium text-gray-300">Monday – Friday</span>
                <span>5:00 AM – 10:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-zinc-900 pb-1.5">
                <span className="font-medium text-gray-300">Saturday</span>
                <span>7:00 AM – 8:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span className="font-medium text-gray-300">Sunday</span>
                <span>7:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Social Connections */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white uppercase tracking-wider mb-4">
              Connect With Us
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Follow our social channels to get daily workout tips, nutrition advice, and community updates.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Page"
                className="bg-gymCard hover:bg-gymCrimson hover:text-white text-gray-300 w-10 h-10 rounded-lg flex items-center justify-center border border-zinc-800 transition-colors duration-200"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="bg-gymCard hover:bg-gymCrimson hover:text-white text-gray-300 w-10 h-10 rounded-lg flex items-center justify-center border border-zinc-800 transition-colors duration-200"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Channel"
                className="bg-gymCard hover:bg-gymCrimson hover:text-white text-gray-300 w-10 h-10 rounded-lg flex items-center justify-center border border-zinc-800 transition-colors duration-200"
              >
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright Bottom Bar */}
        <div className="pt-8 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {currentYear} Elite Fitness Gym. All rights reserved.
          </p>
          <p className="text-xs text-gray-650">
            Professional Local Gym Website (Internship Demonstration)
          </p>
        </div>

      </div>
    </footer>
  );
}
