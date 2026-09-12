import React from 'react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/[0.08] text-left">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#71717A]">
          
          {/* Left: Copyright */}
          <div>
            &copy; {new Date().getFullYear()} {profile.name}. All Rights Reserved.
          </div>

          {/* Center: Technical Precision Label */}
          <div className="text-white/40 tracking-wider">
            BUILT WITH PRECISION.
          </div>

          {/* Right: Quick Links */}
          <div className="flex items-center gap-5">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              className="hover:text-white transition-colors"
            >
              Email
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
