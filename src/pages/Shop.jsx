import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FiSearch,
  FiFilter,
  FiSliders,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from "react-icons/fi";

import useProducts from "../hooks/useProducts";
import ProductGrid from "../components/shop/Productgrid";

const PRODUCTS_PER_PAGE = 9;

const SORT_KEYS = [
  { value: "featured", labelKey: "sortFeatured" },
  { value: "price-asc", labelKey: "sortPriceAsc" },
  { value: "price-desc", labelKey: "sortPriceDesc" },
  { value: "rating", labelKey: "sortRating" },
  { value: "new", labelKey: "sortNew" },
];

/**
 * Shop page
 * Renders the shop listing: sidebar (search, category filter, price
 * filter), result count, sort control, product grid, and pagination.
 */
export default function Shop() {
  const { t } = useTranslation();
  const { products } = useProducts();
  const currency = t("common.egp");

  const maxPrice = useMemo(
    () => Math.max(...products.map((p) => p.price)),
    [products]
  );
  const minPrice = useMemo(
    () => Math.min(...products.map((p) => p.price)),
    [products]
  );

  const categories = useMemo(() => {
    const counts = products.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [products]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceLimit, setPriceLimit] = useState(maxPrice);
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Reset to page 1 whenever a filter or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, priceLimit, sortBy]);

  // Products now load asynchronously from the API, so the price slider's
  // max (and the default priceLimit) isn't known on first render. Keep the
  // limit pinned to the computed max until the shopper drags the slider.
  useEffect(() => {
    if (Number.isFinite(maxPrice)) {
      setPriceLimit((prev) => (Number.isFinite(prev) ? prev : maxPrice));
    }
  }, [maxPrice]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.trim().toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesPrice = product.price <= priceLimit;
      return matchesSearch && matchesCategory && matchesPrice;
    });

    switch (sortBy) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case "new":
        result = [...result].sort(
          (a, b) => (b.isNew === true) - (a.isNew === true)
        );
        break;
      default:
        // Featured: featured items first, original order preserved otherwise
        result = [...result].sort(
          (a, b) => (b.isFeatured === true) - (a.isFeatured === true)
        );
    }

    return result;
  }, [products, searchQuery, selectedCategory, priceLimit, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  );
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filteredProducts.slice(start, start + PRODUCTS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const activeFilterCount =
    (selectedCategory !== "All" ? 1 : 0) + (priceLimit < maxPrice ? 1 : 0);

  const resetFilters = () => {
    setSelectedCategory("All");
    setPriceLimit(maxPrice);
    setSearchQuery("");
  };

  const currentSortLabel =
    t(
      `shop.${SORT_KEYS.find((option) => option.value === sortBy)?.labelKey ?? "sortFeatured"}`
    );

  const sidebarContent = (
    <div className="flex flex-col gap-8">
      {/* Search */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-muted">
          {t("shop.search")}
        </h3>
        <div className="relative">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("shop.searchPlaceholder")}
            className="w-full rounded-full border border-border bg-surface py-2.5 pl-9 pr-4 text-sm text-text placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-muted">
          {t("shop.category")}
        </h3>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`flex items-center justify-between rounded-full px-4 py-2 text-left text-sm transition-colors ${
              selectedCategory === "All"
                ? "bg-primary font-medium text-white"
                : "text-text hover:bg-secondary"
            }`}
          >
            <span>{t("shop.all")}</span>
            <span
              className={
                selectedCategory === "All" ? "text-white/80" : "text-text-muted"
              }
            >
              {products.length}
            </span>
          </button>
          {categories.map(({ name, count }) => (
            <button
              key={name}
              type="button"
              onClick={() => setSelectedCategory(name)}
              className={`flex items-center justify-between rounded-full px-4 py-2 text-left text-sm transition-colors ${
                selectedCategory === name
                  ? "bg-primary font-medium text-white"
                  : "text-text hover:bg-secondary"
              }`}
            >
              <span>{name}</span>
              <span
                className={
                  selectedCategory === name ? "text-white/80" : "text-text-muted"
                }
              >
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-text-muted">
            {t("shop.price")}
          </h3>
          <span className="text-xs font-medium text-text">
            {t("shop.upTo", { price: priceLimit.toLocaleString(), currency })}
          </span>
        </div>
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          step={10}
          value={priceLimit}
          onChange={(e) => setPriceLimit(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-border accent-primary"
        />
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="flex items-center justify-center gap-2 rounded-full border border-border py-2 text-sm text-text-muted transition-colors hover:bg-secondary hover:text-text"
        >
          <FiX className="h-3.5 w-3.5" />
          {t("shop.clearFilters")}
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Hero */}
      <div className="w-full bg-background/60 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
            {t("shop.eyebrow")}
          </p>
          <h1 className="font-serif text-5xl leading-tight text-text sm:text-6xl">
            {t("shop.titleLine1")}
            <br />
            <span className="italic text-primary">{t("shop.titleItalic")}</span>
          </h1>
        </div>
      </div>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Mobile filter toggle */}
      <div className="mb-6 flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => setIsMobileFiltersOpen((prev) => !prev)}
          className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-text shadow-sm"
        >
          <FiFilter className="h-4 w-4" />
          {t("shop.filters")}
          {activeFilterCount > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside
          className={`${
            isMobileFiltersOpen ? "block" : "hidden"
          } lg:sticky lg:top-24 lg:block lg:h-fit lg:self-start`}
        >
          {sidebarContent}
        </aside>

        {/* Main content */}
        <div>
          {/* Top bar: result count + sort */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-text-muted">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? t("shop.piece") : t("shop.pieces")}{" "}
              · {t("shop.handmadeToOrder")}
            </p>

            <div className="relative">
              <button
                type="button"
                onClick={() => setIsSortOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-text shadow-sm transition-colors hover:bg-secondary"
              >
                <FiSliders className="h-4 w-4" />
                {currentSortLabel}
                <FiChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isSortOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isSortOpen && (
                <div className="absolute right-0 z-10 mt-2 w-48 overflow-hidden rounded-2xl border border-border bg-surface shadow-lg">
                  {SORT_KEYS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setSortBy(option.value);
                        setIsSortOpen(false);
                      }}
                      className={`block w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-secondary ${
                        sortBy === option.value
                          ? "font-medium text-primary"
                          : "text-text"
                      }`}
                    >
                      {t(`shop.${option.labelKey}`)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product grid */}
          <ProductGrid products={paginatedProducts} />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                aria-label={t("shop.previousPage")}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-text transition-colors hover:bg-secondary disabled:opacity-40 disabled:hover:bg-surface"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    page === currentPage
                      ? "bg-primary text-white"
                      : "bg-surface text-text hover:bg-secondary"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                aria-label={t("shop.nextPage")}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-text transition-colors hover:bg-secondary disabled:opacity-40 disabled:hover:bg-surface"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
    </>
  );
}