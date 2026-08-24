import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";

import useProducts from "../hooks/useProducts";
import ProductGrid from "../components/shop/Productgrid";
import { useWishlist } from "../context/WishlistContext";

/**
 * Wishlist page
 * Shows every product the visitor has saved (persisted to localStorage
 * via WishlistContext), reusing the existing ProductGrid/ProductCard.
 */
export default function Wishlist() {
  const { t } = useTranslation();
  const { wishlist } = useWishlist();
  const { products } = useProducts();

  const savedProducts = products.filter((product) =>
    wishlist.includes(product.id)
  );

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-12 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
          {t("wishlist.eyebrow")}
        </p>
        <h1 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
          {t("wishlist.title")}
        </h1>
      </motion.div>

      {savedProducts.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <ProductGrid products={savedProducts} />
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-surface/60 px-6 py-20 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
            <FiHeart className="h-5 w-5" />
          </div>
          <p className="max-w-xs text-sm text-text-muted">
            {t("wishlist.emptyDesc")}
          </p>
          <Link
            to="/shop"
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-primary-hover"
          >
            {t("wishlist.browseShop")}
          </Link>
        </div>
      )}
    </section>
  );
}