import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const floatVariants = {
  animate: (i: number) => ({
    y: [0, -20, 0],
    x: [0, i % 2 === 0 ? 10 : -10, 0],
    transition: {
      duration: 4 + i,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }),
};

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#F0F8FF] via-white to-[#E8F4FD] dark:from-[#0D1B2A] dark:via-[#0F2235] dark:to-[#0D1B2A]"
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={floatVariants}
            animate="animate"
            className="absolute rounded-full opacity-10 dark:opacity-5"
            style={{
              width: `${120 + i * 60}px`,
              height: `${120 + i * 60}px`,
              background: `#6FC3EE`,
              top: `${10 + i * 15}%`,
              left: `${5 + i * 18}%`,
              filter: "blur(40px)",
            }}
          />
        ))}
        {/* Right side large circle */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.08, 0.12, 0.08] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-32 -bottom-32 w-[600px] h-[600px] rounded-full bg-[#6FC3EE] dark:opacity-5 opacity-8"
          style={{ filter: "blur(80px)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#6FC3EE]/15 dark:bg-[#6FC3EE]/10 border border-[#6FC3EE]/30 text-[#3A8FB0] dark:text-[#6FC3EE] text-sm font-semibold px-4 py-2 rounded-full mb-8"
          >
            <span className="w-2 h-2 bg-[#6FC3EE] rounded-full animate-pulse" />
            Creative Digital Agency
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight mb-6"
          >
            {t(siteConfig.tagline).split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className={`inline-block mr-3 ${
                  word === "Lebih" || word === "Higher"
                    ? "text-[#6FC3EE]"
                    : ""
                }`}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-10 max-w-xl"
          >
            {t(siteConfig.heroSubtitle)}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollTo("services")}
              className="px-7 py-3.5 bg-[#6FC3EE] hover:bg-[#5AB0DC] text-white font-semibold rounded-full shadow-lg shadow-[#6FC3EE]/30 hover:shadow-[#6FC3EE]/50 transition-all hover:-translate-y-0.5 active:translate-y-0"
              data-testid="button-hero-cta"
            >
              {t(siteConfig.nav.services)}
            </button>
            <button
              onClick={() => scrollTo("portfolio")}
              className="px-7 py-3.5 border-2 border-[#6FC3EE]/40 hover:border-[#6FC3EE] text-gray-700 dark:text-gray-200 font-semibold rounded-full transition-all hover:-translate-y-0.5 active:translate-y-0"
              data-testid="button-hero-portfolio"
            >
              {t(siteConfig.nav.portfolio)}
            </button>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl"
        >
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 1 + i * 0.08 }}
              className="text-center"
            >
              <p className="text-3xl font-extrabold text-[#6FC3EE]">{stat.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{t(stat.label)}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo("services")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500 hover:text-[#6FC3EE] transition-colors"
        data-testid="button-scroll-down"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
