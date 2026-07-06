import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";
import logoPath from "@/assets/ikon_icarus2_1781538015961.svg";

type FlowKey = "branding" | "creative" | "website" | "branding-website";

const ORDER_FLOW_COLORS: Record<FlowKey, { dot: string; text: string }> = {
  branding:           { dot: "bg-[#6FC3EE]",  text: "text-[#6FC3EE]" },
  creative:           { dot: "bg-[#A78BFA]",  text: "text-[#A78BFA]" },
  website:            { dot: "bg-[#34D399]",  text: "text-[#34D399]" },
  "branding-website": { dot: "bg-gradient-to-r from-[#6FC3EE] to-[#34D399]", text: "text-[#F59E0B]" },
};

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [orderFlowOpen, setOrderFlowOpen] = useState(false);
  const [mobileOrderFlowOpen, setMobileOrderFlowOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { key: "home", section: "hero" },
    { key: "services", section: "services" },
    { key: "orderFlow", section: "order-flow" },
    { key: "portfolio", section: "portfolio" },
    { key: "pricing", section: "pricing" },
    { key: "testimonials", section: "testimonials" },
    { key: "about", section: "about" },
    { key: "contact", section: "contact" },
  ] as const;

  const brandingItems = siteConfig.services[0].items;
  const designItems = siteConfig.services[1].items;
  const webItems = siteConfig.services[2].items;
  const digitalMarketing = siteConfig.services[3];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-[#0D1B2A]/90 backdrop-blur-md shadow-sm border-b border-[#6FC3EE]/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-3 group"
            data-testid="button-logo"
          >
            <img src={logoPath} alt="Icarus Studio" className="h-10 w-auto" />
            <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white group-hover:text-[#6FC3EE] transition-colors">
              {siteConfig.name}
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => {
              if (link.key === "services") {
                return (
                  <div key={link.key} className="relative">
                    <button
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      onClick={() => scrollTo(link.section)}
                      className="flex items-center gap-1 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#6FC3EE] transition-colors"
                      data-testid="button-nav-services"
                    >
                      {t(siteConfig.nav[link.key])}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          onMouseEnter={() => setServicesOpen(true)}
                          onMouseLeave={() => setServicesOpen(false)}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[560px]"
                        >
                          <div className="bg-white dark:bg-[#1A2E42] rounded-2xl shadow-xl border border-[#6FC3EE]/20 p-5 grid grid-cols-3 gap-4">
                            {/* Branding */}
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wider text-[#6FC3EE] mb-2">
                                Branding
                              </p>
                              {brandingItems.map((item) => (
                                <button
                                  key={item.id}
                                  onClick={() => scrollTo("services")}
                                  className="block w-full text-left text-sm text-gray-700 dark:text-gray-300 hover:text-[#6FC3EE] py-1 transition-colors"
                                >
                                  {t(item)}
                                </button>
                              ))}
                            </div>
                            {/* Design */}
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wider text-[#6FC3EE] mb-2">
                                Design
                              </p>
                              {designItems.map((item) => (
                                <button
                                  key={item.id}
                                  onClick={() => scrollTo("services")}
                                  className="block w-full text-left text-sm text-gray-700 dark:text-gray-300 hover:text-[#6FC3EE] py-1 transition-colors"
                                >
                                  {t(item)}
                                </button>
                              ))}
                            </div>
                            {/* Web */}
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wider text-[#6FC3EE] mb-2">
                                Web
                              </p>
                              {webItems.map((item) => (
                                <button
                                  key={item.id}
                                  onClick={() => scrollTo("services")}
                                  className="block w-full text-left text-sm text-gray-700 dark:text-gray-300 hover:text-[#6FC3EE] py-1 transition-colors"
                                >
                                  {t(item)}
                                </button>
                              ))}
                            </div>
                            {/* Digital Marketing */}
                            <div className="col-span-3 border-t border-gray-100 dark:border-gray-700 pt-3 mt-1">
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                  Digital Marketing
                                </span>
                                <span className="text-xs font-semibold bg-[#6FC3EE]/20 text-[#6FC3EE] px-2 py-0.5 rounded-full">
                                  {t(digitalMarketing.comingSoonLabel!)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              if (link.key === "orderFlow") {
                return (
                  <div key={link.key} className="relative">
                    <button
                      onMouseEnter={() => setOrderFlowOpen(true)}
                      onMouseLeave={() => setOrderFlowOpen(false)}
                      onClick={() => scrollTo(link.section)}
                      className="flex items-center gap-1 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#6FC3EE] transition-colors"
                      data-testid="button-nav-order-flow"
                    >
                      {t(siteConfig.nav.orderFlow)}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <AnimatePresence>
                      {orderFlowOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          onMouseEnter={() => setOrderFlowOpen(true)}
                          onMouseLeave={() => setOrderFlowOpen(false)}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-64"
                        >
                          <div className="bg-white dark:bg-[#1A2E42] rounded-2xl shadow-xl border border-[#6FC3EE]/20 p-3 flex flex-col gap-1">
                            {siteConfig.orderFlowSection.tabs.map((tab) => {
                              const c = ORDER_FLOW_COLORS[tab.key as FlowKey];
                              return (
                                <button
                                  key={tab.key}
                                  onClick={() => {
                                    scrollTo("order-flow");
                                    setOrderFlowOpen(false);
                                  }}
                                  className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group"
                                >
                                  <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${c.dot}`} />
                                  <span className={`text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:${c.text} transition-colors`}>
                                    {t(tab.label)}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <button
                  key={link.key}
                  onClick={() => scrollTo(link.section)}
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#6FC3EE] transition-colors"
                  data-testid={`button-nav-${link.key}`}
                >
                  {t(siteConfig.nav[link.key])}
                </button>
              );
            })}
          </div>

          {/* Controls */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleLang}
              className="text-xs font-bold px-2.5 py-1 rounded-full border border-[#6FC3EE]/40 text-gray-700 dark:text-gray-300 hover:border-[#6FC3EE] hover:text-[#6FC3EE] transition-all"
              data-testid="button-lang-toggle"
            >
              {lang.toUpperCase()}
            </button>
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? (
                <Sun className="w-4.5 h-4.5 text-gray-300" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-gray-700" />
              )}
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="text-sm font-semibold px-5 py-2 bg-[#6FC3EE] hover:bg-[#5AB0DC] text-white rounded-full transition-colors shadow-sm hover:shadow-[#6FC3EE]/40 hover:shadow-md"
              data-testid="button-cta-nav"
            >
              {t(siteConfig.nav.ctaButton)}
            </button>
          </div>

          {/* Mobile toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleLang}
              className="text-xs font-bold px-2 py-1 rounded-full border border-[#6FC3EE]/40 text-gray-700 dark:text-gray-300"
              data-testid="button-lang-mobile"
            >
              {lang.toUpperCase()}
            </button>
            <button
              onClick={toggleTheme}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10"
              data-testid="button-theme-mobile"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-gray-300" />
              ) : (
                <Moon className="w-4 h-4 text-gray-700" />
              )}
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="w-8 h-8 flex items-center justify-center"
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5 text-gray-700 dark:text-gray-200" />
              ) : (
                <Menu className="w-5 h-5 text-gray-700 dark:text-gray-200" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden md:hidden bg-white/95 dark:bg-[#0D1B2A]/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.key}>
                  <button
                    onClick={() => {
                      if (link.key === "orderFlow") {
                        setMobileOrderFlowOpen((v) => !v);
                      } else {
                        scrollTo(link.section);
                        setMobileOpen(false);
                      }
                    }}
                    className="flex items-center justify-between w-full text-left py-2.5 px-3 rounded-lg text-gray-800 dark:text-gray-200 hover:bg-[#6FC3EE]/10 hover:text-[#6FC3EE] font-medium transition-colors"
                    data-testid={`button-mobile-nav-${link.key}`}
                  >
                    {t(siteConfig.nav[link.key])}
                    {link.key === "orderFlow" && (
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileOrderFlowOpen ? "rotate-180" : ""}`} />
                    )}
                  </button>

                  {link.key === "services" && (
                    <div className="ml-4 pl-3 border-l border-[#6FC3EE]/30 space-y-0.5 mb-1">
                      <p className="text-xs font-semibold text-[#6FC3EE] uppercase mt-1 mb-1">Branding</p>
                      {brandingItems.map((item) => (
                        <button key={item.id} onClick={() => { scrollTo("services"); setMobileOpen(false); }}
                          className="block w-full text-left text-sm py-1 text-gray-600 dark:text-gray-400 hover:text-[#6FC3EE] transition-colors">
                          {t(item)}
                        </button>
                      ))}
                      <p className="text-xs font-semibold text-[#6FC3EE] uppercase mt-2 mb-1">Design</p>
                      {designItems.map((item) => (
                        <button key={item.id} onClick={() => { scrollTo("services"); setMobileOpen(false); }}
                          className="block w-full text-left text-sm py-1 text-gray-600 dark:text-gray-400 hover:text-[#6FC3EE] transition-colors">
                          {t(item)}
                        </button>
                      ))}
                      <p className="text-xs font-semibold text-[#6FC3EE] uppercase mt-2 mb-1">Web</p>
                      {webItems.map((item) => (
                        <button key={item.id} onClick={() => { scrollTo("services"); setMobileOpen(false); }}
                          className="block w-full text-left text-sm py-1 text-gray-600 dark:text-gray-400 hover:text-[#6FC3EE] transition-colors">
                          {t(item)}
                        </button>
                      ))}
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-sm text-gray-500">Digital Marketing</span>
                        <span className="text-xs bg-[#6FC3EE]/20 text-[#6FC3EE] px-2 py-0.5 rounded-full">
                          {t(digitalMarketing.comingSoonLabel!)}
                        </span>
                      </div>
                    </div>
                  )}

                  {link.key === "orderFlow" && mobileOrderFlowOpen && (
                    <div className="ml-4 pl-3 border-l border-[#6FC3EE]/30 space-y-0.5 mb-1">
                      {siteConfig.orderFlowSection.tabs.map((tab) => {
                        const c = ORDER_FLOW_COLORS[tab.key as FlowKey];
                        return (
                          <button
                            key={tab.key}
                            onClick={() => { scrollTo("order-flow"); setMobileOpen(false); setMobileOrderFlowOpen(false); }}
                            className="flex items-center gap-2 w-full text-left text-sm py-1.5 text-gray-600 dark:text-gray-400 hover:text-[#6FC3EE] transition-colors"
                          >
                            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${c.dot}`} />
                            {t(tab.label)}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-2">
                <button
                  onClick={() => { scrollTo("contact"); setMobileOpen(false); }}
                  className="w-full py-2.5 bg-[#6FC3EE] text-white font-semibold rounded-xl hover:bg-[#5AB0DC] transition-colors"
                  data-testid="button-cta-mobile"
                >
                  {t(siteConfig.nav.ctaButton)}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
