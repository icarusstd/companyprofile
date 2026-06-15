import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Target } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function About() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-white dark:bg-[#0D1B2A]">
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
            — {t(siteConfig.aboutSection.title)} —
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5">
            {t(siteConfig.aboutSection.title)}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-lg">
            {t(siteConfig.aboutSection.subtitle)}
          </p>
        </motion.div>

        {/* Story + Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">
              {t(siteConfig.aboutSection.story)}
            </p>
            <div className="bg-gradient-to-br from-[#6FC3EE]/10 to-[#4A90D9]/10 dark:from-[#6FC3EE]/10 dark:to-[#4A90D9]/5 border border-[#6FC3EE]/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#6FC3EE]/15 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#6FC3EE]" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">
                  {t(siteConfig.aboutSection.mission.title)}
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {t(siteConfig.aboutSection.mission.text)}
              </p>
            </div>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-5"
          >
            {siteConfig.stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-gradient-to-br from-[#F0F8FF] to-[#E8F4FD] dark:from-[#1A2E42] dark:to-[#1A3050] rounded-2xl p-6 text-center border border-[#6FC3EE]/10"
                data-testid={`stat-${i}`}
              >
                <p className="text-4xl font-extrabold text-[#6FC3EE] mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{t(stat.label)}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Team */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-10"
          >
            {t({ id: "Tim Kami", en: "Our Team" })}
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {siteConfig.team.map((member) => {
              const hasPhoto = "photo" in member && typeof member.photo === "string" && member.photo;
              return (
                <motion.div
                  key={member.id}
                  variants={itemVariants}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="text-center group"
                  data-testid={`card-team-${member.id}`}
                >
                  <div
                    className="w-20 h-20 rounded-2xl mx-auto mb-4 overflow-hidden shadow-md group-hover:scale-105 transition-transform"
                    style={!hasPhoto ? { background: `linear-gradient(135deg, ${member.color}, ${member.color}99)` } : {}}
                  >
                    {hasPhoto ? (
                      <img
                        src={member.photo as string}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white text-2xl font-extrabold">
                        {member.initials}
                      </div>
                    )}
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">{member.name}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t(member.role)}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
