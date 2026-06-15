import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Portfolio() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<"all" | "branding" | "design">("all");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filters = [
    { key: "all", label: t(siteConfig.portfolioSection.filterAll) },
    { key: "branding", label: "Branding" },
    { key: "design", label: "Design" },
  ] as const;

  const filtered = siteConfig.portfolio.filter((item) =>
    activeFilter === "all" ? true : item.tag === activeFilter
  );

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-[#F8FAFF] dark:bg-[#0A1521]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-[#6FC3EE] uppercase tracking-widest mb-3">
            — {t(siteConfig.portfolioSection.title)} —
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5">
            {t(siteConfig.portfolioSection.title)}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-lg">
            {t(siteConfig.portfolioSection.subtitle)}
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center gap-3 mb-10"
        >
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key as typeof activeFilter)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                activeFilter === f.key
                  ? "bg-[#6FC3EE] text-white shadow-md shadow-[#6FC3EE]/30"
                  : "bg-white dark:bg-[#1A2E42] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-[#6FC3EE]/50"
              }`}
              data-testid={`button-filter-${f.key}`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((project) => {
            const hasBanner = "banner" in project && typeof project.banner === "string" && project.banner;
            const hasLogo = "logo" in project && typeof project.logo === "string" && project.logo;

            return (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#1A2E42] border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-xl hover:shadow-[#6FC3EE]/10 transition-shadow cursor-pointer"
                data-testid={`card-portfolio-${project.id}`}
              >
                {/* Banner area */}
                <div className="h-52 relative overflow-hidden">
                  {hasBanner ? (
                    <img
                      src={project.banner as string}
                      alt={`${project.title} banner`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <div
                        className="absolute inset-0"
                        style={{ background: `linear-gradient(135deg, ${project.color}22, ${project.color}55)` }}
                      />
                      <div
                        className="absolute -right-8 -top-8 w-32 h-32 rounded-full opacity-30"
                        style={{ background: project.color }}
                      />
                      <div
                        className="absolute left-6 bottom-6 w-20 h-20 rounded-2xl opacity-20"
                        style={{ background: project.color, transform: "rotate(15deg)" }}
                      />
                    </>
                  )}

                  {/* Logo / Avatar */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    {hasLogo ? (
                      <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg border-2 border-white/60 bg-white">
                        <img
                          src={project.logo as string}
                          alt={`${project.title} logo`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg"
                        style={{ background: project.color }}
                      >
                        {project.title.charAt(0)}
                      </div>
                    )}
                  </div>

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-sm font-medium">{t(project.description)}</p>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-base mb-1">
                        {project.title}
                      </h3>
                      <span className="text-xs font-semibold text-[#6FC3EE] bg-[#6FC3EE]/10 px-2.5 py-0.5 rounded-full">
                        {t(project.category)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
