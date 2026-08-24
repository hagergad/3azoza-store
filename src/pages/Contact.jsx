import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  FiMessageCircle,
  FiInstagram,
  FiFacebook,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";

// TODO: replace with the studio's real WhatsApp number (country code, no +/spaces)
const WHATSAPP_NUMBER = "01006992507";
// TODO: replace with the studio's real social links
const INSTAGRAM_URL = "https://instagram.com/3azoza";
const FACEBOOK_URL = "https://facebook.com/3azoza";
const TIKTOK_URL = "https://tiktok.com/@3azoza";
const CONTACT_EMAIL = "hello@3azoza.com";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const CONTACT_METHODS = [
    {
      icon: FiMessageCircle,
      title: t("contact.whatsappTitle"),
      description: t("contact.whatsappDesc"),
      cta: t("contact.chatNow"),
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      highlighted: true,
    },
    {
      icon: FiInstagram,
      title: t("contact.instagramTitle"),
      description: t("contact.instagramDesc"),
      cta: t("contact.follow"),
      href: INSTAGRAM_URL,
    },
    {
      icon: FiFacebook,
      title: t("contact.facebookTitle"),
      description: t("contact.facebookDesc"),
      cta: t("contact.visit"),
      href: FACEBOOK_URL,
    },
    {
      icon: FaTiktok,
      title: t("contact.tiktokTitle"),
      description: t("contact.tiktokDesc"),
      cta: t("contact.follow"),
      href: TIKTOK_URL,
    },
  ];

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      form.subject || t("contact.defaultSubject")
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    toast.success(t("contact.openingEmail"));
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-12 md:px-10">
      {/* Intro */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <h1 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
          {t("contact.titleLine1")}
          <br />
          <span className="italic text-primary">{t("contact.titleItalic")}</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-text-muted">
          {t("contact.description")}
        </p>
      </motion.div>

      {/* Contact method cards */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {CONTACT_METHODS.map(
          ({ icon: Icon, title, description, cta, href, highlighted }) => (
            <motion.a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              className={`group flex flex-col justify-between gap-10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                highlighted
                  ? "bg-primary text-white"
                  : "bg-surface text-text"
              }`}
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full ${
                  highlighted ? "bg-white/20 text-white" : "bg-white text-primary"
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
              </span>

              <div>
                <h3 className="font-serif text-xl">{title}</h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    highlighted ? "text-white/85" : "text-text-muted"
                  }`}
                >
                  {description}
                </p>
              </div>

              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                {cta}
                <FiArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </motion.a>
          )
        )}
      </motion.div>

      {/* Note form */}
      <div className="mt-8 rounded-3xl bg-surface p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
              {t("contact.orSendNote")}
            </p>
            <h2 className="font-serif text-3xl leading-tight text-text sm:text-4xl">
              {t("contact.formTitle")}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-text-muted">
              {t("contact.formDesc")}
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-6 inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary-hover"
            >
              <FiMail className="h-4 w-4" />
              {CONTACT_EMAIL}
            </a>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
                >
                  {t("contact.yourName")}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  className="w-full rounded-full border border-border bg-background px-5 py-3 text-sm text-text transition-colors duration-300 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
                >
                  {t("contact.email")}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange("email")}
                  className="w-full rounded-full border border-border bg-background px-5 py-3 text-sm text-text transition-colors duration-300 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
              >
                {t("contact.subject")}
              </label>
              <input
                id="contact-subject"
                type="text"
                placeholder={t("contact.subjectPlaceholder")}
                value={form.subject}
                onChange={handleChange("subject")}
                className="w-full rounded-full border border-border bg-background px-5 py-3 text-sm text-text placeholder:text-text-muted transition-colors duration-300 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
              >
                {t("contact.message")}
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                placeholder={t("contact.messagePlaceholder")}
                value={form.message}
                onChange={handleChange("message")}
                className="w-full resize-y rounded-3xl border border-border bg-background px-5 py-4 text-sm text-text placeholder:text-text-muted transition-colors duration-300 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <button
              type="submit"
              className="w-fit rounded-full bg-primary px-7 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-primary-hover hover:shadow-md"
            >
              {t("contact.sendMessage")}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}