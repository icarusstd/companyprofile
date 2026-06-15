import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

export function WhatsAppButton() {
  const { t } = useLanguage();
  const waUrl = `https://wa.me/${siteConfig.whatsapp}`;

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="button-whatsapp"
      className="fixed bottom-6 right-6 z-50 group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-30"
      />
      <div className="relative w-14 h-14 rounded-full bg-[#25D366] shadow-lg flex items-center justify-center">
        <FaWhatsapp className="w-7 h-7 text-white" />
      </div>
      <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md">
        {t(siteConfig.whatsappButton.tooltip)}
      </span>
    </motion.a>
  );
}
