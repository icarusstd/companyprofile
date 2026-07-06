import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";

export function Testimonials() {
  const { t } = useLanguage();
  const { testimonialsSection, testimonials } = siteConfig;
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (idx: number) => {
    setDirection(idx > active ? 1 : -1);
    setActive(idx);
  };
  const prev = () => go(active === 0 ? testimonials.length - 1 : active - 1);
  const next = () => go(active === testimonials.length - 1 ? 0 : active + 1);

  const current = testimonials[active];

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-[#0D1B2A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#6FC3EE] bg-[#6FC3EE]/10 px-4 py-1.5 rounded-full mb-4">
            {t(testimonialsSection.title)}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t(testimonialsSection.title)}
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            {t(testimonialsSection.subtitle)}
          </p>
        </motion.div>

        {/* Main testimonial card */}
        <div className="max-w-3xl mx-auto mb-10">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="relative bg-gray-50 dark:bg-[#1A2E42] rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100 dark:border-white/5"
            >
              {/* Quote icon */}
              <div
                className="absolute top-8 right-8 w-12 h-12 rounded-2xl flex items-center justify-center opacity-15"
                style={{ backgroundColor: current.color }}
              >
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 dark:text-gray-200 text-lg leading-relaxed mb-8 italic">
                "{t(current.content)}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: current.color }}
                >
                  {current.avatar}
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">{current.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t(current.role)}</p>
                </div>
                <div className="ml-auto">
                  <span
                    className="text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{ backgroundColor: `${current.color}18`, color: current.color }}
                  >
                    {t(current.service)}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mb-10">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-[#6FC3EE] hover:text-[#6FC3EE] transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => go(idx)}
                className={`rounded-full transition-all duration-300 ${
                  idx === active
                    ? "w-6 h-2.5 bg-[#6FC3EE]"
                    : "w-2.5 h-2.5 bg-gray-300 dark:bg-gray-600 hover:bg-[#6FC3EE]/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-[#6FC3EE] hover:text-[#6FC3EE] transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Avatar strip — all clients */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex items-center justify-center gap-3 flex-wrap"
        >
          {testimonials.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => go(idx)}
              title={item.name}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold transition-all duration-200 ${
                idx === active
                  ? "ring-2 ring-offset-2 ring-[#6FC3EE] scale-110 dark:ring-offset-[#0D1B2A]"
                  : "opacity-50 hover:opacity-80"
              }`}
              style={{ backgroundColor: item.color }}
            >
              {item.avatar}
            </button>
          ))}
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-14 grid grid-cols-3 gap-6 max-w-2xl mx-auto text-center"
        >
          {[
            { value: "50+", label: { id: "Klien Puas", en: "Happy Clients" } },
            { value: "5.0", label: { id: "Rating Rata-rata", en: "Average Rating" } },
            { value: "100%", label: { id: "Klien Kembali Lagi", en: "Client Retention" } },
          ].map((stat) => (
            <div key={stat.value}>
              <p className="text-3xl font-bold text-[#6FC3EE] mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t(stat.label as { id: string; en: string })}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
