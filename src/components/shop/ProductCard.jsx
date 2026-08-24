import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";

import { useWishlist } from "../../context/WishlistContext";

/**
 * ProductCard
 * Displays a single product tile: image, badges, wishlist button,
 * category, name, price, and rating — matching the Shop page design.
 * The whole card links through to the product details page; the
 * wishlist heart is a separate control that doesn't trigger navigation.
 */
export default function ProductCard({ product }) {
  const { t } = useTranslation();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const {
    id,
    slug,
    name,
    category,
    price,
    rating,
    reviews,
    images,
    isBestSeller,
    isNew,
  } = product;

  const mainImage = images?.[0];
  const wishlisted = isWishlisted(id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
    toast.success(
      wishlisted
        ? t("productDetails.removedFromWishlist")
        : t("productDetails.addedToWishlist"),
      { position: "top-center" }
    );
  };

  return (
    <Link to={`/product/${slug}`} className="group flex flex-col">
      {/* Image container */}
      <div className="relative overflow-hidden rounded-2xl bg-secondary aspect-square shadow-sm transition-shadow duration-500 group-hover:shadow-xl">
        {mainImage && (
          <img
            src={mainImage}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
        )}

        {/* Badge */}
        {(isBestSeller || isNew) && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${
              isBestSeller
                ? "bg-primary text-white"
                : "bg-amber-300 text-text"
            }`}
          >
            {isBestSeller ? t("product.bestseller") : t("product.new")}
          </span>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          onClick={handleWishlistClick}
          aria-label={
            wishlisted
              ? t("productDetails.removeFromWishlist")
              : t("productDetails.addToWishlist")
          }
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-text shadow-sm transition-colors duration-300 hover:bg-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={wishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={1.8}
            className={`h-4.5 w-4.5 ${wishlisted ? "text-primary" : "text-text"}`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>
      </div>

      {/* Details */}
      <div className="mt-3 flex flex-col gap-1">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          {category}
        </span>

        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg leading-snug text-text">
            {name}
          </h3>
          <span className="whitespace-nowrap font-serif text-lg text-text">
            {price.toLocaleString()} {t("common.egp")}
          </span>
        </div>

        <div className="flex items-center gap-1 text-sm text-text-muted">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-3.5 w-3.5 text-primary"
          >
            <path d="M12 2.25l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.02l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.25z" />
          </svg>
          <span>
            {Number(rating).toFixed(1)} · {reviews} {t("product.reviews")}
          </span>
        </div>
      </div>
    </Link>
  );
}