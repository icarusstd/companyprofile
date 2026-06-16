import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

export function Contact() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const waMessage = `Halo Icarus Studio!\n\nSaya ${form.name} ingin konsultasi proyek.\n\nEmail: ${form.email}\nWhatsApp: ${form.whatsapp || "-"}\n\nPesan:\n${form.message}`;
    const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(waMessage)}`;

    try {
      if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: form.name,
            from_email: form.email,
            whatsapp: form.whatsapp || "-",
            message: form.message,
            to_email: siteConfig.email,
            reply_to: form.email,
          },
          EMAILJS_PUBLIC_KEY
        );
      }
      window.open(waUrl, "_blank");
      setSubmitted(true);
    } catch (err: unknown) {
      console.error("EmailJS error:", err);
      const msg = err && typeof err === "object" && "text" in err
        ? String((err as { text: unknown }).text)
        : err instanceof Error
        ? err.message
        : JSON.stringify(err);
      window.open(waUrl, "_blank");
      setError(`EmailJS: ${msg}`);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const labels = siteConfig.contactSection.formLabels;

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#F8FAFF] dark:bg-[#0A1521]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold text-[#6FC3EE] uppercase tracking-widest mb-3">
            — {t(siteConfig.contactSection.title)} —
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-5">
            {t(siteConfig.contactSection.title)}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-lg">
            {t(siteConfig.contactSection.subtitle)}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-4 p-5 bg-white dark:bg-[#1A2E42] rounded-2xl border border-gray-100 dark:border-gray-700/50 hover:border-[#6FC3EE]/40 transition-colors group"
              data-testid="link-contact-email"
            >
              <div className="w-11 h-11 rounded-xl bg-[#6FC3EE]/15 flex items-center justify-center text-[#6FC3EE] group-hover:bg-[#6FC3EE] group-hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">Email</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-white">{siteConfig.email}</p>
              </div>
            </a>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-white dark:bg-[#1A2E42] rounded-2xl border border-gray-100 dark:border-gray-700/50 hover:border-[#25D366]/40 transition-colors group"
              data-testid="link-contact-whatsapp"
            >
              <div className="w-11 h-11 rounded-xl bg-[#25D366]/15 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                <FaWhatsapp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">WhatsApp</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-white">{siteConfig.phone}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 bg-white dark:bg-[#1A2E42] rounded-2xl border border-gray-100 dark:border-gray-700/50">
              <div className="w-11 h-11 rounded-xl bg-[#6FC3EE]/15 flex items-center justify-center text-[#6FC3EE]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">{t({ id: "Lokasi", en: "Location" })}</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-white">{t(siteConfig.address)}</p>
              </div>
            </div>

            {/* WA CTA */}
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(t({ id: "Halo Icarus Studio, saya ingin konsultasi proyek.", en: "Hi Icarus Studio, I'd like to discuss a project." }))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full p-4 bg-[#25D366] hover:bg-[#1DAA56] text-white font-semibold rounded-2xl transition-colors shadow-md shadow-[#25D366]/20"
              data-testid="button-wa-contact"
            >
              <FaWhatsapp className="w-5 h-5" />
              {t({ id: "Chat Langsung via WhatsApp", en: "Chat Directly via WhatsApp" })}
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 bg-white dark:bg-[#1A2E42] rounded-3xl border border-gray-100 dark:border-gray-700/50 p-8 shadow-sm"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full min-h-[300px] flex flex-col items-center justify-center text-center py-8"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-5 ${error ? "bg-orange-100" : "bg-[#6FC3EE]/15"}`}>
                  {error ? <AlertCircle className="w-8 h-8 text-orange-500" /> : <CheckCircle2 className="w-8 h-8 text-[#6FC3EE]" />}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {t(labels.successTitle)}
                </h3>
                {error ? (
                  <p className="text-orange-500 text-sm">{error}</p>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400">{t(labels.successMessage)}</p>
                )}
                <button
                  onClick={() => { setSubmitted(false); setError(null); setForm({ name: "", email: "", whatsapp: "", message: "" }); }}
                  className="mt-6 text-sm text-[#6FC3EE] hover:underline"
                >
                  {t({ id: "Kirim pesan lain", en: "Send another message" })}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-contact">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      {t(labels.name)}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder={t(labels.namePlaceholder)}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0D1B2A] border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6FC3EE]/50 focus:border-[#6FC3EE] transition-colors text-sm"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      {t(labels.email)}
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder={t(labels.emailPlaceholder)}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0D1B2A] border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6FC3EE]/50 focus:border-[#6FC3EE] transition-colors text-sm"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    {t(labels.whatsapp)}
                  </label>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => setForm((p) => ({ ...p, whatsapp: e.target.value }))}
                    placeholder={t(labels.whatsappPlaceholder)}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0D1B2A] border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6FC3EE]/50 focus:border-[#6FC3EE] transition-colors text-sm"
                    data-testid="input-whatsapp"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    {t(labels.message)}
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder={t(labels.messagePlaceholder)}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0D1B2A] border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6FC3EE]/50 focus:border-[#6FC3EE] transition-colors text-sm resize-none"
                    data-testid="textarea-message"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full py-3.5 bg-[#6FC3EE] hover:bg-[#5AB0DC] disabled:bg-[#6FC3EE]/60 text-white font-semibold rounded-xl flex items-center justify-center gap-2.5 transition-colors shadow-md shadow-[#6FC3EE]/20"
                  data-testid="button-submit"
                >
                  {submitting ? (
                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send className="w-4.5 h-4.5" />
                  )}
                  {submitting ? t(labels.submitting) : t(labels.submit)}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
