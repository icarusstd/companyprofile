import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";

type FlowKey = "branding" | "creative" | "website" | "branding-website";

const TAB_COLORS: Record<FlowKey, { bg: string; border: string; text: string; activeBg: string; activeText: string }> = {
  branding: {
    bg: "bg-[#6FC3EE]/10",
    border: "border-[#6FC3EE]/40",
    text: "text-[#6FC3EE]",
    activeBg: "bg-[#6FC3EE]",
    activeText: "text-white",
  },
  creative: {
    bg: "bg-[#A78BFA]/10",
    border: "border-[#A78BFA]/40",
    text: "text-[#A78BFA]",
    activeBg: "bg-[#A78BFA]",
    activeText: "text-white",
  },
  website: {
    bg: "bg-[#34D399]/10",
    border: "border-[#34D399]/40",
    text: "text-[#34D399]",
    activeBg: "bg-[#34D399]",
    activeText: "text-white",
  },
  "branding-website": {
    bg: "bg-[#F59E0B]/10",
    border: "border-[#F59E0B]/40",
    text: "text-[#F59E0B]",
    activeBg: "bg-gradient-to-r from-[#6FC3EE] to-[#34D399]",
    activeText: "text-white",
  },
};

const STEP_COLORS: Record<FlowKey, string[]> = {
  branding: [
    "from-[#6FC3EE] to-[#5AB0DC]",
    "from-[#5AB0DC] to-[#4A9DC8]",
    "from-[#4A9DC8] to-[#3A8AB4]",
    "from-[#3A8AB4] to-[#2A77A0]",
    "from-[#2A77A0] to-[#1A648C]",
    "from-[#1A648C] to-[#0D4F6E]",
  ],
  creative: [
    "from-[#C4B5FD] to-[#A78BFA]",
    "from-[#A78BFA] to-[#8B5CF6]",
    "from-[#8B5CF6] to-[#7C3AED]",
    "from-[#7C3AED] to-[#6D28D9]",
    "from-[#6D28D9] to-[#5B21B6]",
    "from-[#5B21B6] to-[#4C1D95]",
  ],
  website: [
    "from-[#6EE7B7] to-[#34D399]",
    "from-[#34D399] to-[#10B981]",
    "from-[#10B981] to-[#059669]",
    "from-[#059669] to-[#047857]",
    "from-[#047857] to-[#065F46]",
    "from-[#065F46] to-[#064E3B]",
    "from-[#064E3B] to-[#022C22]",
    "from-[#022C22] to-[#011A14]",
  ],
  "branding-website": [
    "from-[#6FC3EE] to-[#5AB0DC]",
    "from-[#5AB0DC] to-[#34D399]",
    "from-[#34D399] to-[#10B981]",
    "from-[#10B981] to-[#A78BFA]",
    "from-[#A78BFA] to-[#8B5CF6]",
    "from-[#8B5CF6] to-[#F59E0B]",
    "from-[#F59E0B] to-[#D97706]",
    "from-[#D97706] to-[#B45309]",
    "from-[#B45309] to-[#92400E]",
  ],
};

export function OrderFlow() {
  const { t } = useLanguage();
  const { orderFlowSection } = siteConfig;
  const [activeTab, setActiveTab] = useState<FlowKey>("branding");

  const flows = orderFlowSection.flows as Record<FlowKey, typeof orderFlowSection.flows.branding>;
  const currentFlow = flows[activeTab];
  const colors = TAB_COLORS[activeTab];
  const stepColors = STEP_COLORS[activeTab];

  return (
    <section id="order-flow" className="py-20 bg-gray-50 dark:bg-[#0A1520] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#6FC3EE] bg-[#6FC3EE]/10 px-4 py-1.5 rounded-full mb-4">
            {t(orderFlowSection.title)}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t(orderFlowSection.title)}
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            {t(orderFlowSection.subtitle)}
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {orderFlowSection.tabs.map((tab) => {
            const tc = TAB_COLORS[tab.key as FlowKey];
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as FlowKey)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-200 ${
                  isActive
                    ? `${tc.activeBg} ${tc.activeText} border-transparent shadow-md`
                    : `${tc.bg} ${tc.border} ${tc.text} hover:opacity-80`
                }`}
              >
                {t(tab.label)}
              </button>
            );
          })}
        </motion.div>

        {/* Flow Steps */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            {/* Desktop: horizontal scroll row */}
            <div className="hidden md:flex gap-0 items-stretch overflow-x-auto pb-4 -mx-2 px-2">
              {currentFlow.map((item, idx) => {
                const gradient = stepColors[idx] ?? stepColors[stepColors.length - 1];
                const isLast = idx === currentFlow.length - 1;
                return (
                  <div key={item.step} className="flex items-stretch flex-shrink-0" style={{ minWidth: 0 }}>
                    {/* Arrow card */}
                    <div className="relative flex flex-col" style={{ width: "180px" }}>
                      {/* Arrow shape header */}
                      <div
                        className={`relative bg-gradient-to-br ${gradient} text-white px-4 py-3 flex flex-col items-center`}
                        style={{
                          clipPath: isLast
                            ? "none"
                            : "polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)",
                          borderRadius: isLast ? "8px" : undefined,
                        }}
                      >
                        <span className="text-[10px] font-bold tracking-widest opacity-80 mb-0.5">{item.tag}</span>
                      </div>
                      {/* Content card */}
                      <div className="flex-1 bg-white dark:bg-[#1A2E42] rounded-b-xl shadow-sm border border-gray-100 dark:border-white/5 p-4 mt-0 flex flex-col">
                        <p className={`text-xs font-bold ${colors.text} mb-1`}>
                          Step {item.step}
                        </p>
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2 leading-snug">
                          {t(item.title)}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                          {t(item.desc)}
                        </p>
                      </div>
                    </div>
                    {/* Connector dot between cards */}
                    {!isLast && (
                      <div className="flex items-start pt-4 -mx-1 z-10">
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile: vertical timeline */}
            <div className="flex md:hidden flex-col gap-0">
              {currentFlow.map((item, idx) => {
                const gradient = stepColors[idx] ?? stepColors[stepColors.length - 1];
                const isLast = idx === currentFlow.length - 1;
                return (
                  <div key={item.step} className="flex gap-4">
                    {/* Timeline line + dot */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-md`}
                      >
                        {item.step}
                      </div>
                      {!isLast && (
                        <div className="w-0.5 flex-1 bg-gradient-to-b from-gray-300 to-gray-100 dark:from-gray-600 dark:to-gray-800 my-1" />
                      )}
                    </div>
                    {/* Content */}
                    <div className={`flex-1 bg-white dark:bg-[#1A2E42] rounded-xl shadow-sm border border-gray-100 dark:border-white/5 p-4 ${isLast ? "mb-0" : "mb-3"}`}>
                      <span className={`text-[10px] font-bold tracking-widest ${colors.text} uppercase`}>
                        {item.tag}
                      </span>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white mt-1 mb-1.5">
                        {t(item.title)}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                        {t(item.desc)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            {activeTab === "branding" || activeTab === "creative"
              ? (
                  <span>Siap membangun <span className="text-[#6FC3EE] font-semibold">brand</span> Anda? Mari mulai bersama kami.</span>
                )
              : activeTab === "website"
              ? (
                  <span>Siap membuat <span className="text-[#34D399] font-semibold">website</span> profesional? Mari mulai bersama kami.</span>
                )
              : (
                  <span>Paket lengkap <span className="text-[#6FC3EE] font-semibold">Branding</span> + <span className="text-[#34D399] font-semibold">Website</span> — solusi terbaik untuk bisnis Anda.</span>
                )
            }
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#6FC3EE] hover:bg-[#5AB0DC] text-white font-semibold rounded-full transition-all shadow-md hover:shadow-[#6FC3EE]/40 hover:shadow-lg text-sm"
          >
            Mulai Sekarang
          </button>
        </motion.div>
      </div>
    </section>
  );
}
