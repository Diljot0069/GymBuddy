import React from 'react';
import { Link } from 'react-router-dom';

const AppFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="col-span-1">
            <h2 className="text-2xl font-bold text-blue-500 mb-2">GymBuddy</h2>
            <p className="text-gray-400 text-sm">
              Your personal fitness companion for exercises, programs, and nutrition guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/exercises" className="text-gray-400 hover:text-blue-500 transition">
                  Exercises
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-gray-400 hover:text-blue-500 transition">
                  Programs
                </Link>
              </li>
              <li>
                <Link to="/nutrition" className="text-gray-400 hover:text-blue-500 transition">
                  Nutrition
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-gray-400 hover:text-blue-500 transition">
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/help" className="text-gray-400 hover:text-blue-500 transition">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-blue-500 transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-400 hover:text-blue-500 transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/feedback" className="text-gray-400 hover:text-blue-500 transition">
                  Feedback
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-blue-500 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-blue-500 transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="text-gray-400 hover:text-blue-500 transition">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8 mt-8">
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition"
              aria-label="Twitter"
            >
              <span className="text-xl">𝕏</span>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition"
              aria-label="Facebook"
            >
              <span className="text-xl">f</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition"
              aria-label="Instagram"
            >
              <span className="text-xl">📷</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition"
              aria-label="YouTube"
            >
              <span className="text-xl">▶</span>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-500 text-sm">
            <p>&copy; {currentYear} GymBuddy. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AppFooter;