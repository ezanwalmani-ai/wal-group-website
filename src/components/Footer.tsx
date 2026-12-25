import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Logo } from './Logo';
import { SocialConnectButtons } from './SocialConnectButtons';
import { useBehavior } from '../context/BehaviorContext';
import { useSmoothScroll } from './SmoothScrollProvider';
import { 
  MapPin, 
  Phone, 
  Lock
} from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const { trackContactClick } = useBehavior();
  const { scrollTo } = useSmoothScroll();
  const footerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start 95%', 'center 60%'],
  });
  const smoothFooter = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });
  const wordmarkY = useTransform(smoothFooter, [0, 1], [100, 0]);
  const wordmarkRotate = useTransform(smoothFooter, [0, 1], [2.2, 0]);
  const wordmarkOpacity = useTransform(smoothFooter, [0, 0.4, 1], [0.25, 0.85, 1]);

  const handleNavClick = (path: string) => {
    navigate(path);
    scrollTo(0, { immediate: true });
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-[6] -mt-6 sm:-mt-8 rounded-t-[28px] sm:rounded-t-[44px] bg-[#000000] text-slate-100 border-t border-white/10 pt-16 sm:pt-20 pb-10 font-sans overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.28)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Column 1 - About Wal Group (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="inline-block cursor-pointer">
              <Logo size="lg" onClick={() => handleNavClick('/')} />
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mt-4">
              Your dedicated partner for logistics operations, HR, payroll, accounting, procurement, and digital solutions — helping growing businesses run smoothly behind the scenes.
            </p>

            {/* Social Media Links */}
            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-3">Connect With Us</span>
              <SocialConnectButtons source="footer_social_icons" />
            </div>
          </div>

          {/* Column 2 - Complete Services List */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#ff7700]">Complete Services</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
              <button onClick={() => handleNavClick('/website-design-development')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>Website Design &amp; Dev</span>
              </button>
              <button onClick={() => handleNavClick('/dsp-dispatch-support')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>DSP Dispatch Support</span>
              </button>
              <button onClick={() => handleNavClick('/dsp-accounting-payroll')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>DSP Accounting &amp; Payroll</span>
              </button>
              <button onClick={() => handleNavClick('/dsp-hr-recruitment')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>DSP HR &amp; Recruitment</span>
              </button>
              <button onClick={() => handleNavClick('/afp-dispatch-support')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>AFP Dispatch Support</span>
              </button>
              <button onClick={() => handleNavClick('/afp-accounting-tms')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>AFP Accounting &amp; TMS</span>
              </button>
              <button onClick={() => handleNavClick('/dedicated-lane-services')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>Dedicated Lane Services</span>
              </button>
              <button onClick={() => handleNavClick('/hr-bpo-services')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>HR BPO Services</span>
              </button>
              <button onClick={() => handleNavClick('/virtual-assistants')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>Virtual Assistants</span>
              </button>
              <button onClick={() => handleNavClick('/digital-marketing')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>Digital Marketing Ops</span>
              </button>
              <button onClick={() => handleNavClick('/services/procurement-operations-support')} className="text-left text-slate-300 hover:text-[#ff7700] transition-colors py-1 flex items-center gap-1.5 group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7700] group-hover:scale-125 transition-transform"></span>
                <span>Procurement Operations</span>
              </button>
            </div>
          </div>

          {/* Column 3 - Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#ff7700]">Quick Links</h3>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => handleNavClick('/')} className="text-slate-300 hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => handleNavClick('/about')} className="text-slate-300 hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => handleNavClick('/services')} className="text-slate-300 hover:text-white transition-colors">Services Overview</button></li>
              <li><button onClick={() => handleNavClick('/gig-projects')} className="text-slate-300 hover:text-white transition-colors">Gig Projects</button></li>
              <li><button onClick={() => handleNavClick('/success-stories')} className="text-slate-300 hover:text-white transition-colors">Success Stories</button></li>
              <li><button onClick={() => handleNavClick('/careers')} className="text-slate-300 hover:text-white transition-colors">Careers</button></li>
              <li><button onClick={() => handleNavClick('/contact')} className="text-slate-300 hover:text-white transition-colors">Contact</button></li>
              <li className="pt-2 border-t border-white/10">
                <button onClick={() => handleNavClick('/terms-and-conditions')} className="text-slate-400 hover:text-slate-200 transition-colors">Terms &amp; Conditions</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('/privacy-policy')} className="text-slate-400 hover:text-slate-200 transition-colors">Privacy Policy</button>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#ff7700]">Contact Us</h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#ff7700] shrink-0 mt-0.5" />
                <span>
                  55, 100 Feet Road, HAL 2nd Stage, Indiranagar 12th Main, Bengaluru, Karnataka 560038
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#ff7700] shrink-0" />
                <a 
                  href="tel:+919481078663" 
                  onClick={() => trackContactClick('phone', { source: 'footer_contact_info', target: '+91 9481078663', label: 'Office Phone' })}
                  className="hover:text-[#ff7700] transition-colors font-medium"
                >
                  +91 9481078663
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright bar with animated fade divider */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4"
        >
          <div className="flex items-center gap-3">
            <span>&copy; {new Date().getFullYear()} Wal Group. All rights reserved.</span>
            <button
              onClick={() => handleNavClick('/admin')}
              className="text-slate-600 hover:text-slate-400 transition-colors p-1 rounded hover:bg-white/5 opacity-60 hover:opacity-100"
              title="Staff Access"
              aria-label="Staff Access"
            >
              <Lock className="w-3 h-3" />
            </button>
          </div>
          <div className="flex items-center gap-6 text-slate-400">
            <span>Bengaluru, KA • Supporting US &amp; Global Businesses</span>
          </div>
        </motion.div>
        {/* Oversized Scroll-Scrubbed Brand Wordmark Reveal */}
        <div
          aria-hidden="true"
          className="pt-8 sm:pt-10 -mb-4 sm:-mb-6 overflow-hidden select-none pointer-events-none"
        >
          <motion.div
            style={{ y: wordmarkY, rotate: wordmarkRotate, opacity: wordmarkOpacity }}
            className="origin-left will-change-transform font-extrabold tracking-[-0.045em] leading-[0.86] text-[clamp(3.2rem,12.5vw,10.5rem)] text-white whitespace-nowrap"
          >
            WAL GROUPS<span className="footer-accent-dot text-[#ff7700]">.</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

