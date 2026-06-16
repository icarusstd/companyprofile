import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

const services = [
  {
    name: "Social Media Kit",
    price: "Rp1.500.000",
    label: "Termasuk:",
    items: ["12 Feed Design", "12 Story Design", "Format Canva/Figma", "File PNG Export"],
  },
  {
    name: "Flyer Design",
    price: "Rp500.000",
    label: "Cocok untuk:",
    items: ["Promo Produk", "Event", "Informasi Layanan"],
  },
  {
    name: "Poster Design",
    price: "Rp500.000",
    label: "Cocok untuk:",
    items: ["Event", "Launching Produk", "Kampanye Promosi"],
  },
  {
    name: "Banner Design",
    price: "Rp500.000",
    label: "Cocok untuk:",
    items: ["X-Banner", "Roll Banner", "Banner Toko", "Booth Event"],
  },
  {
    name: "Brochure Design",
    price: "Rp500.000",
    label: "Cocok untuk:",
    items: ["Company Profile", "Produk", "Katalog Jasa"],
  },
];

export default function CreativeDesignPage() {
  const [, navigate] = useLocation();
  const waLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Halo Icarus Studio, saya tertarik dengan layanan Creative Design. Boleh saya tahu lebih lanjut?")}`;

  return (
    <div className="min-h-screen bg-white dark:bg-[#0D1B2A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-[#6FC3EE] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6FC3EE] bg-[#6FC3EE]/10 px-4 py-1.5 rounded-full mb-4">
            Design
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Creative Design
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">
            Layanan desain visual untuk kebutuhan promosi social media, pemasaran, dan komunikasi bisnis.
          </p>
          <p className="text-2xl font-bold text-[#6FC3EE]">Mulai Rp500.000</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          {services.map((svc, i) => (
            <motion.div
              key={svc.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-gray-50 dark:bg-[#1A2E42] rounded-2xl p-5 border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-bold text-gray-900 dark:text-white">{svc.name}</h3>
                <span className="text-[#6FC3EE] font-bold text-sm shrink-0">{svc.price}</span>
              </div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">{svc.label}</p>
              <ul className="space-y-1.5">
                {svc.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-[#6FC3EE] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: services.length * 0.08 }}
            className="bg-[#6FC3EE]/10 border border-[#6FC3EE]/30 rounded-2xl p-5"
          >
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Estimasi Pengerjaan</h3>
            <p className="text-2xl font-bold text-[#6FC3EE]">7–14 Hari Kerja</p>
          </motion.div>
        </div>

        <motion.a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="flex items-center justify-center gap-3 w-full sm:w-auto sm:inline-flex bg-[#6FC3EE] hover:bg-[#5AB0DC] text-white font-bold text-lg px-10 py-4 rounded-2xl transition-colors shadow-lg shadow-[#6FC3EE]/30 hover:shadow-[#6FC3EE]/50"
        >
          <MessageCircle className="w-5 h-5" />
          Konsultasi via WhatsApp
        </motion.a>
      </div>
    </div>
  );
}
