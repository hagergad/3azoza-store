import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  FiUpload,
  FiPackage,
  FiStar,
  FiDroplet,
  FiHeart,
  FiCheck,
  FiMessageCircle,
  FiArrowRight,
} from "react-icons/fi";

// TODO: replace with the studio's real WhatsApp number (country code, no +/spaces)
const WHATSAPP_NUMBER = "01006992507";

// Stable internal keys — the i18n key is used both as the value stored in
// state and to look up the current-language label, so switching languages
// mid-form never loses the user's selection.
const PRODUCT_TYPE_KEYS = [
  "productTypeTeddyBear",
  "productTypeDoll",
  "productTypeAnimal",
  "productTypeGiftSet",
  "productTypeOther",
];

const COLOR_KEYS = [
  { key: "colorBlush", hex: "#F7A8C8" },
  { key: "colorRose", hex: "#D6336C" },
  { key: "colorWhite", hex: "#FFFFFF" },
  { key: "colorPastelPink", hex: "#F9D9E3" },
  { key: "colorYellow", hex: "#F4D35E" },
  { key: "colorMint", hex: "#A8DAB5" },
  { key: "colorLavender", hex: "#C9B8E8" },
  { key: "colorSkyBlue", hex: "#A9D4EC" },
  { key: "colorSage", hex: "#B7C99B" },
  { key: "colorPeach", hex: "#F0A98D" },
  { key: "colorBlack", hex: "#1F1F1F" },
];

const LIGHT_COLOR_KEYS = [
  "colorWhite",
  "colorYellow",
  "colorMint",
  "colorSkyBlue",
  "colorSage",
  "colorPastelPink",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function CustomOrder() {
  const { t } = useTranslation();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    quantity: 1,
    productType: "productTypeAnimal",
    notes: "",
  });
  const [selectedColors, setSelectedColors] = useState(["colorBlush"]);
  const [referenceImage, setReferenceImage] = useState(null);
  const [giftWrap, setGiftWrap] = useState(true);

  const INFO_CARDS = [
    {
      icon: FiStar,
      title: t("customOrder.infoCard1Title"),
      description: t("customOrder.infoCard1Desc"),
    },
    {
      icon: FiDroplet,
      title: t("customOrder.infoCard2Title"),
      description: t("customOrder.infoCard2Desc"),
    },
    {
      icon: FiPackage,
      title: t("customOrder.infoCard3Title"),
      description: t("customOrder.infoCard3Desc"),
    },
  ];

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const toggleColor = (key) => {
    setSelectedColors((prev) =>
      prev.includes(key) ? prev.filter((c) => c !== key) : [...prev, key]
    );
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    setReferenceImage(file || null);
  };

  const whatsappMessage = useMemo(() => {
    const lines = [
      t("customOrder.whatsappIntro"),
      "",
      t("customOrder.whatsappName", { value: form.name || "—" }),
      t("customOrder.whatsappNumberLine", { value: form.phone || "—" }),
      t("customOrder.whatsappProductType", { value: t(`customOrder.${form.productType}`) }),
      t("customOrder.whatsappQuantity", { value: form.quantity }),
      t("customOrder.whatsappColors", {
        value:
          selectedColors.map((key) => t(`customOrder.${key}`)).join(", ") ||
          "—",
      }),
    ];

    if (referenceImage) {
      lines.push(t("customOrder.whatsappReferenceImage"));
    }
    if (form.notes) {
      lines.push("", t("customOrder.whatsappNotes", { value: form.notes }));
    }
    if (giftWrap) {
      lines.push("", t("customOrder.whatsappGiftWrap"));
    }

    return encodeURIComponent(lines.join("\n"));
  }, [form, selectedColors, referenceImage, giftWrap, t]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (referenceImage) {
      toast(t("customOrder.attachReminder"), { icon: "📎" });
    }
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-12 md:px-10">
      {/* Hero */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
            {t("customOrder.eyebrow")}
          </p>
          <h1 className="font-serif text-5xl leading-tight text-text sm:text-6xl">
            {t("customOrder.titleLine1")}
            <br />
            <span className="italic text-primary">
              {t("customOrder.titleItalic")}
            </span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-text-muted">
            {t("customOrder.description")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-secondary/30 sm:-inset-6" />
          <div className="aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-secondary/30 shadow-lg sm:aspect-square lg:aspect-[4/5]">
            <img
              src="/images/products/33.jfif"
              alt="Hands crocheting a custom piece"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* Form + info cards */}
      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-8 rounded-3xl bg-surface p-6 sm:p-10"
        >
          {/* Contact details */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <label
                htmlFor="co-name"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
              >
                {t("customOrder.yourName")}
              </label>
              <input
                id="co-name"
                type="text"
                required
                value={form.name}
                onChange={handleChange("name")}
                className="w-full rounded-full border border-border bg-background px-5 py-3 text-sm text-text transition-colors duration-300 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label
                htmlFor="co-phone"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
              >
                {t("customOrder.whatsappNumber")}
              </label>
              <input
                id="co-phone"
                type="tel"
                required
                placeholder={t("customOrder.whatsappPlaceholder")}
                value={form.phone}
                onChange={handleChange("phone")}
                className="w-full rounded-full border border-border bg-background px-5 py-3 text-sm text-text placeholder:text-text-muted transition-colors duration-300 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label
                htmlFor="co-quantity"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
              >
                {t("customOrder.quantity")}
              </label>
              <input
                id="co-quantity"
                type="number"
                min={1}
                value={form.quantity}
                onChange={handleChange("quantity")}
                className="w-full rounded-full border border-border bg-background px-5 py-3 text-sm text-text transition-colors duration-300 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Product type */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
              {t("customOrder.productType")}
            </p>
            <div className="flex flex-wrap gap-3">
              {PRODUCT_TYPE_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, productType: key }))
                  }
                  className={`rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ${
                    form.productType === key
                      ? "border-primary bg-primary/10 font-medium text-primary"
                      : "border-border bg-background text-text hover:border-primary/50"
                  }`}
                >
                  {t(`customOrder.${key}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Preferred colors */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                {t("customOrder.preferredColors")}
              </p>
              <span className="text-xs text-text-muted">
                {t("customOrder.pickAsManyAsYouLike")}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {COLOR_KEYS.map(({ key, hex }) => {
                const selected = selectedColors.includes(key);
                const label = t(`customOrder.${key}`);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleColor(key)}
                    aria-label={label}
                    title={label}
                    style={{ backgroundColor: hex }}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                      selected
                        ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-surface"
                        : "border-border hover:scale-105"
                    }`}
                  >
                    {selected && (
                      <FiCheck
                        className={`h-4 w-4 ${
                          LIGHT_COLOR_KEYS.includes(key)
                            ? "text-text"
                            : "text-white"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            {selectedColors.length > 0 && (
              <p className="mt-3 text-sm text-text-muted">
                {selectedColors
                  .map((key) => t(`customOrder.${key}`))
                  .join(", ")}
              </p>
            )}
          </div>

          {/* Reference image */}
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-text-muted">
              {t("customOrder.referenceImage")}
            </p>
            <p className="mb-3 text-sm text-text-muted">
              {t("customOrder.referenceImageDesc")}
            </p>
            <label
              htmlFor="co-image"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-background px-5 py-4 text-sm text-text-muted transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              <FiUpload className="h-4 w-4" />
              {referenceImage
                ? referenceImage.name
                : t("customOrder.chooseImage")}
              <input
                id="co-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="co-notes"
              className="mb-3 block text-xs font-semibold uppercase tracking-wider text-text-muted"
            >
              {t("customOrder.notesForMaker")}
            </label>
            <textarea
              id="co-notes"
              rows={4}
              placeholder={t("customOrder.notesPlaceholder")}
              value={form.notes}
              onChange={handleChange("notes")}
              className="w-full resize-y rounded-3xl border border-border bg-background px-5 py-4 text-sm text-text placeholder:text-text-muted transition-colors duration-300 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Gift wrap */}
          <button
            type="button"
            onClick={() => setGiftWrap((prev) => !prev)}
            className="flex w-full items-start gap-3 rounded-2xl border border-border bg-background px-4 py-4 text-left transition-colors duration-300 hover:bg-secondary/20"
          >
            <span
              className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-md border transition-colors duration-300 ${
                giftWrap
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-surface text-transparent"
              }`}
            >
              <FiCheck className="h-3.5 w-3.5" />
            </span>
            <span>
              <span className="block text-sm font-medium text-text">
                {t("customOrder.addGiftWrap")}
              </span>
              <span className="mt-0.5 block text-xs text-text-muted">
                {t("customOrder.giftWrapDesc")}
              </span>
            </span>
          </button>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-medium text-text shadow-sm transition-all duration-300 hover:bg-secondary-hover hover:shadow-md"
          >
            <FiMessageCircle className="h-4 w-4" />
            {t("customOrder.sendOnWhatsapp")}
          </button>
        </motion.form>

        {/* Info cards */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="flex flex-col gap-5 lg:sticky lg:top-24 lg:h-fit"
        >
          {INFO_CARDS.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              className="rounded-2xl bg-surface p-6"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <h3 className="font-serif text-lg text-text">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                {description}
              </p>
            </motion.div>
          ))}

          <motion.div
            variants={fadeUp}
            className="rounded-2xl bg-primary p-6 text-white"
          >
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white">
              <FiHeart className="h-4.5 w-4.5" />
            </span>
            <p className="font-serif text-lg leading-snug">
              {t("customOrder.quoteText")}
            </p>
            <Link
              to="/shop"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-80"
            >
              {t("customOrder.shopAll")}
              <FiArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}