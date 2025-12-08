import React from 'react';
import Link from './Link';
import { useCookieConsent } from '../context/cookieContext/useCookieConsent';

const Footer: React.FC = () => {
  const { showBanner } = useCookieConsent();

  return (
    <footer id="footer" className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-3 mb-6 group w-fit mx-auto md:mx-0">
               <div className="relative w-8 h-8">
                  <div className="absolute inset-0 bg-blue-600 rounded-lg blur opacity-20 group-hover:opacity-50 transition-opacity" />
                  <div className="relative w-full h-full bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-inner group-hover:-translate-y-0.5 transition-transform border border-white/5">
                      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 z-10" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 3C5 2.44772 5.44772 2 6 2H14L19 7V21C19 21.5523 18.5523 22 18 22H6C5.44772 22 5 21.5523 5 21V3Z" fill="white"/>
                        <path d="M14 2V7H19" fill="#cbd5e1"/>
                        <path d="M8.5 7V12.5M15.5 7V12.5M8.5 7L15.5 12.5" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <rect x="7" y="15" width="3" height="3" rx="0.5" fill="#3B82F6"/>
                        <path d="M7.5 16L8.5 17L9.5 15" stroke="white" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round"/>
                        <rect x="11.5" y="15.5" width="6" height="2" rx="1" fill="#3B82F6"/>
                        <rect x="7" y="18.5" width="3" height="3" rx="0.5" fill="#3B82F6"/>
                        <path d="M7.5 19.5L8.5 20.5L9.5 18.5" stroke="white" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round"/>
                        <rect x="11.5" y="19" width="4" height="2" rx="1" fill="#3B82F6"/>
                      </svg>
                  </div>
               </div>
               <span className="text-lg font-bold text-white group-hover:text-blue-200 transition-colors">NotenManager</span>
            </Link>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
              Die Abi-Notenrechner App für FOS/BOS mit dem offiziellen 0-15-Punkte-System. Made with ❤️ in Germany.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/imprint" className="hover:text-blue-400 transition-colors">Impressum</Link></li>
              <li><Link href="/privacy" className="hover:text-blue-400 transition-colors">Datenschutz</Link></li>
              <li><Link href="/terms" className="hover:text-blue-400 transition-colors">AGB</Link></li>
              <li>
                <button
                  type="button"
                  onClick={showBanner}
                  className="text-left hover:text-blue-400 transition-colors"
                >
                  Cookie-Einstellungen
                </button>
              </li>
            </ul>
          </div>
          
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/helpcenter" className="hover:text-blue-400 transition-colors">Hilfe Center</Link></li>
              <li><Link href="/#contact" className="hover:text-blue-400 transition-colors">Kontakt</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Status</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Noten Manager. Alle Rechte vorbehalten.
          </p>
          <p className="text-slate-700 text-xs">
            Design Rework by AI Senior Engineer
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
