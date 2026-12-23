import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';
import { useBooking } from '../context/BookingContext';
import { useTheme } from '../context/ThemeContext';
import {
  ChevronDown,
  Menu,
  X,
  Monitor,
  Headphones,
  Calculator,
  Users,
  Truck,
  MapPin,
  Globe,
  BarChart3,
  Bot,
  Calendar,
  Sun,
  Moon,
  ArrowRight,
  ClipboardList
} from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, navigate }) => {
  const { openBookDemo } = useBooking();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    setServicesDropdown(false);
  };

  const logisticsServices = [
    { title: 'DSP Dispatch Support', path: '/dsp-dispatch-support', icon: Headphones, desc: '24×7 Cortex & Netradyne dispatch' },
    { title: 'DSP Accounting & Payroll', path: '/dsp-accounting-payroll', icon: Calculator, desc: 'Weekly payroll & scorecard audits' },
    { title: 'DSP HR & Recruitment', path: '/dsp-hr-recruitment', icon: Users, desc: 'Driver hiring & AI screening' },
    { title: 'AFP Dispatch Support', path: '/afp-dispatch-support', icon: Truck, desc: 'Amazon Relay & HOS oversight' },
    { title: 'AFP Accounting & TMS', path: '/afp-accounting-tms', icon: BarChart3, desc: 'Per-load P&L & IFTA filing' },
    { title: 'Dedicated Lane Services', path: '/dedicated-lane-services', icon: MapPin, desc: '12-step POD lifecycle management' },
  ];

  const growthServices = [
    { title: 'Website Design & Development', path: '/website-design-development', icon: Monitor, desc: 'Fast websites & custom portals' },
    { title: 'HR BPO Services', path: '/hr-bpo-services', icon: Users, desc: 'Payroll, benefits & compliance' },
    { title: 'Virtual Assistants', path: '/virtual-assistants', icon: Bot, desc: 'Dedicated remote back-office staff' },
    { title: 'Digital Marketing Ops', path: '/digital-marketing', icon: Globe, desc: 'SEO, ads & lead generation' },
    { title: 'Procurement Operations Support', path: '/services/procurement-operations-support', icon: ClipboardList, desc: 'POs, sourcing & vendor admin' },
  ];

  const allServices = [...logisticsServices, ...growthServices];

  const currentTabId = useMemo(() => {
    if (!currentPath || currentPath === '/') return 'home';
    if (currentPath === '/about') return 'about';
    if (currentPath === '/success-stories') return 'stories';
    if (currentPath === '/contact') return 'contact';
    if (
      currentPath.startsWith('/services') ||
      currentPath.includes('/dsp-') ||
      currentPath.includes('/afp-') ||
      currentPath === '/dedicated-lane-services' ||
      currentPath.includes('/hr-bpo') ||
      currentPath.includes('/virtual-assistants') ||
      currentPath === '/digital-marketing' ||
      currentPath === '/website-design-development' ||
      currentPath === '/gig-projects'
    ) {
      return 'services';
    }
    return '';
  }, [currentPath]);

  return (
    <header className="sticky top-0 z-50 w-full font-sans">
      <nav
        className={`bg-[#080808]/95 backdrop-blur-md border-b border-white/10 text-white transition-all duration-200 ${
          isScrolled ? 'py-2.5 shadow-lg' : 'py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div className="cursor-pointer shrink-0">
            <Logo size="md" onClick={() => handleNavClick('/')} />
          </div>

          {/* Simplified Desktop Navigation (5 focused items) */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => handleNavClick('/')}
              className={`whitespace-nowrap transition-colors cursor-pointer ${
                currentTabId === 'home'
                  ? 'text-[#ff7700] font-semibold'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Home
            </button>

            {/* Single Grouped Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <button
                type="button"
                aria-expanded={servicesDropdown}
                onClick={() => handleNavClick('/services')}
                className={`flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                  currentTabId === 'services'
                    ? 'text-[#ff7700] font-semibold'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                    servicesDropdown ? 'rotate-180 text-[#ff7700]' : 'text-slate-400'
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="absolute top-full left-1/2 -translate-x-1/2 w-[620px] pt-2 z-50"
                  >
                    <div className="bg-[#10131a] border border-white/15 rounded-xl shadow-2xl p-5 grid grid-cols-2 gap-6">
                      {/* Logistics Group */}
                      <div className="space-y-1">
                        <div className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-[#ff7700] border-b border-white/10">
                          Logistics (DSP &amp; AFP)
                        </div>
                        {logisticsServices.map((item) => {
                          const Icon = item.icon;
                          const isActive = currentPath === item.path;
                          return (
                            <button
                              key={item.path}
                              type="button"
                              onClick={() => handleNavClick(item.path)}
                              className={`w-full flex items-start gap-2.5 p-2 rounded-lg text-left transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-white/10 text-[#ff7700]'
                                  : 'hover:bg-white/5 text-slate-200'
                              }`}
                            >
                              <Icon className="w-4 h-4 text-[#ff7700] shrink-0 mt-0.5" />
                              <div>
                                <div className="font-semibold text-xs leading-tight text-white">{item.title}</div>
                                <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Web, BPO & Growth Group */}
                      <div className="flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <div className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-[#ff7700] border-b border-white/10">
                            Web, BPO &amp; Growth
                          </div>
                          {growthServices.map((item) => {
                            const Icon = item.icon;
                            const isActive = currentPath === item.path;
                            return (
                              <button
                                key={item.path}
                                type="button"
                                onClick={() => handleNavClick(item.path)}
                                className={`w-full flex items-start gap-2.5 p-2 rounded-lg text-left transition-colors cursor-pointer ${
                                  isActive
                                    ? 'bg-white/10 text-[#ff7700]'
                                    : 'hover:bg-white/5 text-slate-200'
                                }`}
                              >
                                <Icon className="w-4 h-4 text-[#ff7700] shrink-0 mt-0.5" />
                                <div>
                                  <div className="font-semibold text-xs leading-tight text-white">{item.title}</div>
                                  <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleNavClick('/services')}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-[#ff7700] transition-colors cursor-pointer"
                        >
                          <span>View All Services &amp; Gig Projects</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('/about')}
              className={`whitespace-nowrap transition-colors cursor-pointer ${
                currentTabId === 'about'
                  ? 'text-[#ff7700] font-semibold'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              About
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('/success-stories')}
              className={`whitespace-nowrap transition-colors cursor-pointer ${
                currentTabId === 'stories'
                  ? 'text-[#ff7700] font-semibold'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Results
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('/contact')}
              className={`whitespace-nowrap transition-colors cursor-pointer ${
                currentTabId === 'contact'
                  ? 'text-[#ff7700] font-semibold'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Contact
            </button>
          </div>

          {/* Right Actions: Theme Switcher + Primary CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme mode"
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#ffb700]" />
              ) : (
                <Moon className="w-4 h-4 text-slate-100" />
              )}
            </button>

            <button
              type="button"
              onClick={openBookDemo}
              className="header-cta-btn bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-4 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book a Demo</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-200 hover:text-white rounded-lg hover:bg-white/10 focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-[#0a0c10] border-t border-white/10 px-4 pt-3 pb-6 space-y-2 overflow-hidden"
            >
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleNavClick('/')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
                    currentPath === '/' ? 'bg-white/10 text-[#ff7700]' : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('/about')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
                    currentPath === '/about' ? 'bg-white/10 text-[#ff7700]' : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  About
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('/success-stories')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
                    currentPath === '/success-stories' ? 'bg-white/10 text-[#ff7700]' : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  Results
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('/contact')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
                    currentPath === '/contact' ? 'bg-white/10 text-[#ff7700]' : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  Contact
                </button>
              </div>

              <div className="border-t border-white/10 pt-2 my-2">
                <div className="px-3 text-[11px] font-bold text-[#ff7700] uppercase tracking-wider mb-1">
                  Services
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-0.5">
                  {allServices.map((item) => (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => handleNavClick(item.path)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium ${
                        currentPath === item.path ? 'bg-white/10 text-[#ff7700] font-semibold' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-4 h-4 text-[#ffb700]" />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-slate-100" />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBookDemo();
                  }}
                  className="header-cta-btn flex-1 bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Demo</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
