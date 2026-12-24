"use client";

import Link from 'next/link';
import { Github, Linkedin, Mail, ArrowUp, Package } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-navy-950 border-t border-sky-500/15 py-12 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold font-mono tracking-tight text-white mb-2">
              <span className="w-6 h-6 rounded-md bg-gradient-to-tr from-sui-blue-dark to-sui-cyan flex items-center justify-center text-navy-950 font-black text-xs">
                SC
              </span>
              <span>Samuel S. Campozano López</span>
            </Link>
            <p className="text-slate-400 text-xs font-mono">
              © {new Date().getFullYear()} Samuel S. Campozano López. {t.footer.rights}
            </p>
            <p className="text-slate-500 text-[11px] font-mono mt-1">
              {t.footer.builtWith}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/samuelcampozano"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-navy-900 border border-sky-500/15 text-slate-400 hover:text-white hover:border-sui-cyan transition-all"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/samuel-campozano-lopez/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-navy-900 border border-sky-500/15 text-slate-400 hover:text-white hover:border-sui-cyan transition-all"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://pkg.go.dev/search?q=github.com%2Fsamuelcampozano"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-navy-900 border border-sky-500/15 text-slate-400 hover:text-white hover:border-sui-cyan transition-all"
              aria-label="Go Packages on pkg.go.dev"
              title="Go Packages (pkg.go.dev)"
            >
              <Package size={18} />
            </a>
            <a
              href="mailto:samuelco860@gmail.com"
              className="p-2.5 rounded-xl bg-navy-900 border border-sky-500/15 text-slate-400 hover:text-white hover:border-sui-cyan transition-all"
              aria-label="Send Email"
              title="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3 bg-navy-900 hover:bg-sky-500/20 border border-sky-500/20 rounded-full transition-all group cursor-pointer"
            aria-label={t.footer.backToTop}
          >
            <ArrowUp size={18} className="text-sui-cyan group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
