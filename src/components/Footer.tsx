"use client";

import Link from 'next/link';
import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/10 py-12 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © 2025 Samuel S. Campozano Lopez. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Built with Next.js, Tailwind CSS & Framer Motion
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link href="https://github.com/samuelcampozano" target="_blank" className="text-gray-400 hover:text-white transition-colors">
              <Github size={20} />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin size={20} />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter size={20} />
            </Link>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors group"
            aria-label="Back to top"
          >
            <ArrowUp size={20} className="text-sui-cyan group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}