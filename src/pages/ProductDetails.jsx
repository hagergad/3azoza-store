import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  FiStar,
  FiHeart,
  FiMinus,
  FiPlus,
  FiMessageCircle,
  FiShoppingBag,
  FiClock,
  FiDroplet,
  FiGift,
  FiChevronRight,
} from "react-icons/fi";

import useProducts from "../hooks/useProducts";
import ProductGrid from "../components/shop/Productgrid";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

// TODO: replace with the studio's real WhatsApp number (country code, no +/spaces)
const WHATSAPP_NUMBER = "201006992507";

const COLOR_HEX = {
  Beige: "#E8D5B7",
  Blue: "#7EA6D9",
  Brown: "#8B5E3C",
  Chocolate: "#5A3825",
  Cream: "#F5EEDD",
  Custom: "conic-gradient(from 0deg, #F7A8C8, #F4D35E, #7EA6D9, #F7A8C8)",
  Golden: "#D9A441",
  Gray: "#A0A5AB",
  Green: "#7BAE7F",
  Honey: "#D2914B",
  Lavender: "#C6B6E2",
  Orange: "#E38B4A",
  "Pastel Blue": "#BFDCEB",
  "Pastel Pink": "#F5D3E0",
  Pink: "#F2A6C6",
  Rainbow: "conic-gradient(from 0deg, #F7A8C8, #F4D35E, #7BAE7F, #7EA6D9, #C6B6E2, #F7A8C8)",
  Red: "#C4544A",
  White: "#FFFFFF",
  Yellow: "#F4D35E",
};

export default function ProductDetails() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  // The backend's single-product endpoint (GET /api/products/:id) looks up
  // by Mongo _id, not slug, so we reuse the already-fetched product list
  // (GET /api/products) and find by slug client-side, same as before.
  const { products: productsData, loading: productsLoading } = useProducts();

  const product = useMemo(
    () => productsData.find((p) => p.slug === slug),
    [productsData, slug]
  );

  const [minDelayDone, setMinDelayDone] = useState(false);

  useEffect(() => {
    setMinDelayDone(false);
    const timer = setTimeout(() => setMinDelayDone(true), 350);
    return () => clearTimeout(timer);
  }, [slug]);

  const isLoading = productsLoading || !minDelayDone;

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]);
  const [quantity, setQuantity] = useState(1);

  // Always show exactly 3 thumbnail slots, padding with the main image
  // when a product has fewer than 3 photos on file.
  const thumbnails = useMemo(() => {
    const images = product?.images ?? [];
    if (images.length === 0) return [];
    const result = images.slice(0, 3);
    while (result.length < 3) {
      result.push(images[0]);
    }
    return result;
  }, [product]);

  const FEATURES = [
    { icon: FiClock, label: t("productDetails.feature1") },
    { icon: FiDroplet, label: t("productDetails.feature2") },
    { icon: FiGift, label: t("productDetails.feature3") },
  ];

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = productsData.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    if (sameCategory.length >= 4) return sameCategory.slice(0, 4);

    const fallback = productsData.filter(
      (p) => p.id !== product.id && !sameCategory.includes(p)
    );
    return [...sameCategory, ...fallback].slice(0, 4);
  }, [product]);

  if (isLoading) {
    return (
      <section className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-4 px-6 py-32 text-center md:px-10">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-border border-t-primary" />
        <p className="text-sm text-text-muted">{t("productDetails.loading")}</p>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 px-6 py-24 text-center md:px-10">
        <h1 className="font-serif text-3xl text-text">
          {t("productDetails.notFoundTitle")}
        </h1>
        <p className="text-sm text-text-muted">
          {t("productDetails.notFoundDesc")}
        </p>
        <Link
          to="/shop"
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-primary-hover"
        >
          {t("productDetails.backToShop")}
        </Link>
      </section>
    );
  }

  const wishlisted = isWishlisted(product.id);

  const handleWishlistClick = () => {
    toggleWishlist(product.id);
    toast.success(
      wishlisted
        ? t("productDetails.removedFromWishlist")
        : t("productDetails.addedToWishlist"),
      { position: "top-center" }
    );
  };

  const handleAddToCart = () => {
    addToCart(product.id, selectedColor, quantity);
    toast.success(
      t("productDetails.addedToCart", { quantity, name: product.name }),
      { position: "top-center" }
    );
  };

  const whatsappMessage = encodeURIComponent(
    t("productDetails.whatsappMessage", {
      name: product.name,
      colorPart: selectedColor
        ? t("productDetails.whatsappColorPart", { color: selectedColor })
        : "",
      quantity,
    })
  );

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10 md:px-10">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-1.5 text-xs text-text-muted">
        <Link to="/" className="transition-colors hover:text-primary">
          {t("productDetails.home")}
        </Link>
        <FiChevronRight className="h-3 w-3" />
        <Link to="/shop" className="transition-colors hover:text-primary">
          {t("productDetails.shop")}
        </Link>
        <FiChevronRight className="h-3 w-3" />
        <span className="text-text">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-secondary/30 cursor-zoom-in">
            <img
              src={thumbnails[activeImage] || product.images[0]}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-out hover:scale-105"
            />
          </div>

          {thumbnails.length > 1 && (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {thumbnails.map((img, index) => (
                <button
                  key={img + index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`aspect-square overflow-hidden rounded-2xl bg-secondary/30 transition-all duration-300 ${
                    activeImage === index
                      ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                      : "opacity-80 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            {product.category}
          </span>

          <h1 className="mt-2 font-serif text-3xl leading-snug text-text sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-1.5 text-sm text-text-muted">
            <FiStar className="h-4 w-4 text-primary" fill="currentColor" />
            {Number(product.rating).toFixed(1)} · {product.reviews}{" "}
            {t("productDetails.reviews")}
          </div>

          <p className="mt-4 font-serif text-2xl text-text">
            {product.price.toLocaleString()} {t("common.egp")}
          </p>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-text-muted">
            {product.description}
          </p>

          {/* Colors */}
          {product.colors?.length > 0 && (
            <div className="mt-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                {t("productDetails.color")} · {selectedColor}
              </p>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-label={color}
                    title={color}
                    style={{ background: COLOR_HEX[color] || "#D9D9D9" }}
                    className={`h-8 w-8 rounded-full border transition-all duration-300 ${
                      selectedColor === color
                        ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "border-border"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to cart + Wishlist */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-4 rounded-full border border-border px-4 py-2.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label={t("productDetails.decreaseQuantity")}
                className="text-text transition-colors hover:text-primary"
              >
                <FiMinus className="h-4 w-4" />
              </button>
              <span className="w-4 text-center text-sm font-medium text-text">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label={t("productDetails.increaseQuantity")}
                className="text-text transition-colors hover:text-primary"
              >
                <FiPlus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-primary-hover hover:shadow-md sm:flex-none"
            >
              <FiShoppingBag className="h-4 w-4" />
              {t("productDetails.addToCart")}
            </button>

            <button
              type="button"
              onClick={handleWishlistClick}
              aria-label={
                wishlisted
                  ? t("productDetails.removeFromWishlist")
                  : t("productDetails.addToWishlist")
              }
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-text transition-colors duration-300 hover:bg-surface"
            >
              <FiHeart
                className={`h-4.5 w-4.5 ${wishlisted ? "text-primary" : "text-text"}`}
                fill={wishlisted ? "currentColor" : "none"}
              />
            </button>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-medium text-text shadow-sm transition-all duration-300 hover:bg-secondary-hover"
          >
            <FiMessageCircle className="h-4 w-4" />
            {t("productDetails.orderViaWhatsapp")}
          </a>

          {/* Feature list */}
          <ul className="mt-8 flex flex-col gap-3 border-t border-border pt-6">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 text-sm text-text-muted"
              >
                <Icon className="h-4 w-4 text-primary" />
                {label}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl text-text">
              {t("productDetails.youMayAlsoLove")}
            </h2>
            <Link
              to="/shop"
              className="text-sm font-medium text-text underline decoration-border underline-offset-4 transition-colors hover:text-primary"
            >
              {t("productDetails.shopAll")}
            </Link>
          </div>
          <ProductGrid products={relatedProducts} />
        </div>
      )}
    </section>
  );
}