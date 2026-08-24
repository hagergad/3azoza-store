import { useTranslation } from "react-i18next";

import ProductCard from "./ProductCard";

/**
 * ProductGrid
 * Renders a responsive grid of ProductCard components.
 */
export default function ProductGrid({ products }) {
  const { t } = useTranslation();

  if (!products || products.length === 0) {
    return (
      <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-border text-text-muted">
        {t("productGrid.noPiecesFound")}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}