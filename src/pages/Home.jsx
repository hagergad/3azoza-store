import { useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiHeart,
  FiFeather,
  FiGift,
  FiDroplet,
  FiTruck,
  FiMessageCircle,
  FiStar,
  FiPlay,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import useProducts from "../hooks/useProducts";
import ProductGrid from "../components/shop/Productgrid";

// "Behind every stitch" reel thumbnails — reuses real product photos.
// Swap `video` in for an actual clip URL per item once real footage is available;
// until then these render as photo cards with a play affordance.
const STUDIO_REEL = [
  { image: "/images/products/5.jfif", alt: "Classic Crochet Teddy Bear" },
  { image: "/images/products/2.jpg", alt: "Little Crochet Bunny" },
  { image: "/images/products/4.jpg", alt: "Sweet Crochet Doll" },
  { image: "/images/products/34.jfif", alt: "Rainbow Crochet Bear" },
  { image: "/images/products/3.jpg", alt: "Bunny with Flower" },
];

// TODO: replace with the studio's real WhatsApp number (country code, no +/spaces)
const WHATSAPP_NUMBER = "01006992507";

const TESTIMONIAL_IMAGES = [
  "/images/products/6.jfif",
  "/images/products/7.jfif",
  "/images/products/8.jfif",
  "/images/products/21.jfif",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

// Categories shown on the homepage, in display order.
// Derived directly from products.json so there's no separate data file to keep in sync.
const CATEGORY_ORDER = ["Teddy Bears", "Crochet Dolls", "Baby Gifts", "Gift Sets"];
const CATEGORY_LABELS = { "Crochet Dolls": "Dolls" };

function getHomeCategories(products) {
  const groups = {};
  products.forEach((product) => {
    if (!groups[product.category]) groups[product.category] = [];
    groups[product.category].push(product);
  });

  return CATEGORY_ORDER.filter((cat) => groups[cat]?.length).map((cat) => ({
    category: cat,
    name: CATEGORY_LABELS[cat] || cat,
    count: groups[cat].length,
    image: groups[cat][0].images[0],
  }));
}

export default function Home() {
  const { t } = useTranslation();
  const { products: productsData } = useProducts();

  const bestSellers = productsData
    .filter((p) => p.isBestSeller)
    .slice(0, 6);

  const categories = [
    ...getHomeCategories(productsData),
    // No real "Bags" products in products.json yet — manually added tile
    // per request; points to the shop and shows a "New" badge instead of
    // a piece count until real bag products/photos are added.
    {
      category: "Bags",
    
      
      image: "/images/products/157.jpg",
    },
  ];

  const whyUs = [
    {
      icon: FiHeart,
      title: t("home.why1Title"),
      description: t("home.why1Desc"),
    },
    {
      icon: FiFeather,
      title: t("home.why2Title"),
      description: t("home.why2Desc"),
    },
    {
      icon: FiGift,
      title: t("home.why3Title"),
      description: t("home.why3Desc"),
    },
    {
      icon: FiDroplet,
      title: t("home.why4Title"),
      description: t("home.why4Desc"),
    },
    {
      icon: FiTruck,
      title: t("home.why5Title"),
      description: t("home.why5Desc"),
    },
  ];

  const reelRef = useRef(null);

  const scrollReel = (direction) => {
    const node = reelRef.current;
    if (!node) return;
    const amount = node.clientWidth * 0.8 * (direction === "left" ? -1 : 1);
    node.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div className="overflow-x-hidden">
      {/* ============ HERO ============ */}
      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 md:px-10 lg:grid-cols-2 lg:py-24">
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="flex flex-col items-start"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted"
          >
            {t("home.eyebrow")}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-serif text-5xl leading-tight text-text sm:text-6xl lg:text-7xl"
          >
            {t("home.heroTitleLine1")}
            <br />
            <span className="italic text-primary">
              {t("home.heroTitleItalic")}
            </span>{" "}
            {t("home.heroTitleRest")}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-md text-base leading-relaxed text-text-muted"
          >
            {t("home.heroDescription")}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-primary-hover hover:shadow-md"
            >
              {t("home.ctaShop")}
              <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            {/* <Link
              className="rounded-full border border-border px-6 py-3 text-sm font-medium text-text transition-colors duration-300 hover:bg-surface"
            >
              {t("home.ctaStory")}
            </Link> */}
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 grid w-full max-w-md grid-cols-3 gap-6 border-t border-border pt-8"
          >
            <div>
              <p className="font-serif text-3xl text-text">
                {t("home.statsPieces")}
              </p>
              <p className="mt-1 text-xs text-text-muted">
                {t("home.statsPiecesLabel")}
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-text">
                {t("home.statsCraftTime")}
              </p>
              <p className="mt-1 text-xs text-text-muted">
                {t("home.statsCraftTimeLabel")}
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-text">
                {t("home.statsHandmade")}
              </p>
              <p className="mt-1 text-xs text-text-muted">
                {t("home.statsHandmadeLabel")}
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-surface shadow-lg">
            <img
              src="/images/products/home.jpeg"

              alt="Handmade crochet teddy bear"
              className="h-full w-full object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-border bg-background/95 px-5 py-4 shadow-lg backdrop-blur"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
              <FiStar className="h-5 w-5" fill="currentColor" />
            </div>
            <div>
              <p className="text-sm font-semibold text-text">
                {t("home.ratingValue")}
              </p>
              <p className="text-xs text-text-muted">
                {t("home.ratingSuffix")}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="mx-auto w-full max-w-7xl px-6 py-16 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-4"
        >
          <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
            {t("home.categoriesTitleLine1")}
            <br />
            {t("home.categoriesTitleLine2")}
          </h2>
          <Link
            to="/shop"
            className="text-sm font-medium text-text underline decoration-border underline-offset-4 transition-colors hover:text-primary"
          >
            {t("home.browseAll")}
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {categories.map((cat) => (
            <motion.div key={cat.category} variants={fadeUp}>
              <Link
                to="/shop"
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-secondary/40"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/40" />
                <img
                  src={cat.image}
                  alt={cat.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="relative h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/50 to-transparent px-4 py-4">
                  <div>
                    <p className="font-serif text-lg text-white">
                      {cat.name}
                    </p>
                    <p className="text-xs text-white/80">
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-text transition-transform duration-300 group-hover:translate-x-1">
                    <FiArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ============ FEATURED / BEST SELLERS ============ */}
      <section className="mx-auto w-full max-w-7xl px-6 py-16 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-4"
        >
          <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
            {t("home.bestSellersTitle")}
          </h2>
          <Link
            to="/shop"
            className="text-sm font-medium text-text underline decoration-border underline-offset-4 transition-colors hover:text-primary"
          >
            {t("home.seeEverything")}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          <ProductGrid products={bestSellers} />
        </motion.div>
      </section>

      {/* ============ BRAND / STORY ============ */}
      <section className="w-full bg-surface/60 px-6 py-16 md:px-10">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
              {t("home.whyEyebrow")}
            </p>
            <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
              {t("home.whyTitle")}
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid grid-cols-1 gap-8 sm:grid-cols-2"
          >
            {whyUs.map(({ icon: Icon, title, description }) => (
              <motion.div key={title} variants={fadeUp}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1.5 text-base font-semibold text-text">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ CUSTOM ORDER CTA (WHATSAPP) ============ */}
      

      {/* ============ OUR STORY ============ */}
      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 md:px-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="aspect-square w-full overflow-hidden rounded-3xl bg-surface shadow-lg lg:order-1"
        >
          <img
            src="/images/products/33.jfif"
            alt="A single handmade crochet teddy bear"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="lg:order-2"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
            {t("home.storyEyebrow")}
          </p>
          <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
            {t("home.storyTitleLine1")}
            <br />
            <span className="italic text-primary">
              {t("home.storyTitleItalic")}
            </span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-text-muted">
            {t("home.storyDescription")}
          </p>
          {/* <Link
            to="/about"
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-text transition-colors duration-300 hover:bg-surface"
          >
            {t("home.readStory")}
            <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link> */}
        </motion.div>
      </section>

      {/* ============ BEHIND EVERY STITCH (STUDIO REEL) ============ */}
      <section className="w-full py-16">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex flex-wrap items-end justify-between gap-6"
          >
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
                {t("home.studioEyebrow")}
              </p>
              <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
                {t("home.studioTitle")}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-text-muted">
                {t("home.studioDescription")}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollReel("left")}
                aria-label={t("home.scrollLeft")}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors hover:bg-secondary/40"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollReel("right")}
                aria-label={t("home.scrollRight")}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors hover:bg-secondary/40"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>

        <div
          ref={reelRef}
          className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {STUDIO_REEL.map((clip, index) => (
            <button
              key={clip.image + index}
              type="button"
              aria-label={t("home.playClip", { name: clip.alt })}
              className="group relative aspect-[3/4] w-[220px] flex-none snap-start overflow-hidden rounded-2xl bg-secondary/30 sm:w-[260px]"
            >
              <img
                src={clip.image}
                alt={clip.alt}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-text shadow-md transition-transform duration-300 group-hover:scale-110">
                  <FiPlay className="ml-0.5 h-5 w-5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ============ REVIEWS ============ */}
      <section className="mx-auto w-full max-w-7xl px-6 py-16 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
            {t("home.reviewsEyebrow")}
          </p>
          <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
            {t("home.reviewsTitleLine1")}
            <br />
            {t("home.reviewsTitleLine2")}
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {productsData
            .filter((p) => p.isBestSeller)
            .slice(0, 4)
            .map((product, index) => (
              <motion.div
                key={product.id}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={TESTIMONIAL_IMAGES[index] || product.images[0]}
                    // alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                
              </motion.div>
            ))}
        </motion.div>
      </section>
      <section className="mx-auto w-full max-w-7xl px-6 py-16 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6 rounded-3xl bg-primary/10 px-6 py-14 text-center sm:px-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
            {t("home.customOrderEyebrow")}
          </p>
          <h2 className="max-w-xl font-serif text-3xl leading-tight text-text sm:text-4xl">
            {t("home.customOrderTitle")}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-text-muted">
            {t("home.customOrderDescription")}
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              t("home.whatsappDefaultMessage")
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-primary-hover hover:shadow-md"
          >
            <FiMessageCircle className="h-4 w-4" />
            {t("home.whatsappCta")}
          </a>
        </motion.div>
      </section>
    </div>
  );
}