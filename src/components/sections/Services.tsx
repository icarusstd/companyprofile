import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Layers, Palette, TrendingUp, Monitor, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

const iconMap: Record<string, React.ReactNode> = {
  Layers: <Layers className="w-7 h-7" />,
  Palette: <Palette className="w-7 h-7" />,
  Monitor: <Monitor className="w-7 h-7" />,
  TrendingUp: <TrendingUp className="w-7 h-7" />,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Services() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 md:py-32 bg-white dark:bg-[#0D1B2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-[#6FC3EE] uppercase tracking-widest mb-3">
            — {t(siteConfig.servicesSection.title)} —
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5">
            {t(siteConfig.servicesSection.title)}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-lg">
            {t(siteConfig.servicesSection.subtitle)}
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8"
        >
          {siteConfig.services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={!service.comingSoon ? { y: -6, transition: { duration: 0.2 } } : {}}
              className={`relative rounded-3xl p-8 border transition-shadow group ${
                service.comingSoon
                  ? "bg-gray-50 dark:bg-[#1A2E42]/60 border-gray-200 dark:border-gray-700/50 opacity-75"
                  : "bg-gradient-to-br from-[#F0F8FF] to-white dark:from-[#1A2E42] dark:to-[#1A3050] border-[#6FC3EE]/20 hover:shadow-xl hover:shadow-[#6FC3EE]/10 hover:border-[#6FC3EE]/40"
              }`}
              data-testid={`card-service-${service.id}`}
            >
              {service.comingSoon && (
                <div className="absolute top-5 right-5">
                  <span className="text-xs font-bold bg-[#6FC3EE]/20 text-[#6FC3EE] px-3 py-1 rounded-full">
                    {t(service.comingSoonLabel!)}
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                service.comingSoon
                  ? "bg-gray-200 dark:bg-gray-700 text-gray-400"
                  : "bg-[#6FC3EE]/15 text-[#6FC3EE] group-hover:bg-[#6FC3EE] group-hover:text-white transition-colors"
              }`}>
                {iconMap[service.icon]}
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {t(service.title)}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
                {t(service.description)}
              </p>

              {service.items.length > 0 && (
                <ul className="space-y-2">
                  {service.items.map((item) => (
                    <li key={item.id} className="flex items-center gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-[#6FC3EE] shrink-0" />
                      {t(item)}
                    </li>
                  ))}
                </ul>
              )}

              {service.comingSoon && (
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-4 italic">
                  {t({ id: "Sedang dalam pengembangan...", en: "Currently in development..." })}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
