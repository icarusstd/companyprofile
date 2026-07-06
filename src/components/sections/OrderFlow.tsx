import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";

type FlowKey = "branding" | "creative" | "website" | "branding-website";

const ACCENT = "#6FC3EE";

export function OrderFlow() {
  const { t } = useLanguage();
  const { orderFlowSection } = siteConfig;
  const [activeTab, setActiveTab] = useState<FlowKey>("branding");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const flows = orderFlowSection.flows as Record<
    FlowKey,
    typeof orderFlowSection.flows.branding
  >;
  const currentFlow = flows[activeTab];

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    setTimeout(checkScroll, 50);
    el.addEventListener("scroll", checkScroll);
    return () => el.removeEventListener("scroll", checkScroll);
  }, [activeTab]);

  useEffect(() => {
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 280 : -280, behavior: "smooth" });
  };

  return (
    <section id="order-flow" className="py-20 bg-gray-50 dark:bg-[#0A1520]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span
            className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
            style={{ background: `${ACCENT}18`, color: ACCENT }}
          >
            {t(orderFlowSection.title)}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            {t(orderFlowSection.title)}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
            {t(orderFlowSection.subtitle)}
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {orderFlowSection.tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as FlowKey)}
                className="px-5 py-2 rounded-full text-sm font-medium border transition-all duration-200"
                style={
                  isActive
                    ? {
                        backgroundColor: ACCENT,
                        color: "#fff",
                        borderColor: ACCENT,
                        boxShadow: `0 4px 14px ${ACCENT}40`,
                      }
                    : {
                        backgroundColor: "transparent",
                        color: ACCENT,
                        borderColor: `${ACCENT}50`,
                      }
                }
              >
                {t(tab.label)}
              </button>
            );
          })}
        </motion.div>

        {/* Cards container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            {/* Left scroll button */}
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-9 h-9 rounded-full bg-white dark:bg-[#1A2E42] border border-gray-200 dark:border-white/10 flex items-center justify-center shadow-sm transition-all duration-200 disabled:opacity-0 disabled:pointer-events-none hover:border-[#6FC3EE] hover:text-[#6FC3EE]"
            >
              <ChevronLeft className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            </button>

            {/* Right scroll button */}
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-9 h-9 rounded-full bg-white dark:bg-[#1A2E42] border border-gray-200 dark:border-white/10 flex items-center justify-center shadow-sm transition-all duration-200 disabled:opacity-0 disabled:pointer-events-none hover:border-[#6FC3EE] hover:text-[#6FC3EE]"
            >
              <ChevronRight className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            </button>

            {/* Scroll track */}
            <div
              ref={scrollRef}
              className="flex gap-0 overflow-x-auto scrollbar-hide scroll-smooth"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {currentFlow.map((item, idx) => {
                const isLast = idx === currentFlow.length - 1;
                const isFinal = item.tag === "FINAL" || item.tag === "PASCA-PROJECT";

                return (
                  <div
                    key={item.step}
                    className="flex-shrink-0"
                    style={{ width: "220px" }}
                  >
                    {/* Arrow header */}
                    <div
                      className="relative flex items-center justify-center py-2.5 px-4 text-white"
                      style={{
                        backgroundColor: isFinal ? "#3A8AB4" : ACCENT,
                        clipPath: isLast
                          ? "none"
                          : "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)",
                        borderRadius: isLast ? "6px" : undefined,
                        marginRight: isLast ? 0 : "-1px",
                      }}
                    >
                      <span className="text-[10px] font-bold tracking-widest">
                        {item.tag}
                      </span>
                    </div>

                    {/* Content card */}
                    <div className="bg-white dark:bg-[#1A2E42] border-t-0 border border-gray-100 dark:border-white/5 p-4 rounded-b-xl h-full min-h-[160px]">
                      <p
                        className="text-[10px] font-bold uppercase tracking-wider mb-1"
                        style={{ color: ACCENT }}
                      >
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
                );
              })}
            </div>

            {/* Step counter */}
            <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-4">
              {currentFlow.length} langkah · geser untuk melihat semua
            </p>
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <div className="text-center mt-10">
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-7 py-3 text-white text-sm font-semibold rounded-full transition-all shadow-md hover:shadow-lg"
            style={{
              backgroundColor: ACCENT,
              boxShadow: `0 4px 14px ${ACCENT}40`,
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "#5AB0DC")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.backgroundColor =
                ACCENT)
            }
          >
            Mulai Sekarang
          </button>
        </div>
      </div>
    </section>
  );
}
