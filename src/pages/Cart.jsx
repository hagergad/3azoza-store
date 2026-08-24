import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  FiX,
  FiMinus,
  FiPlus,
  FiCheck,
  FiMessageCircle,
  FiShoppingBag,
} from "react-icons/fi";

import useProducts from "../hooks/useProducts";
import { useCart } from "../context/CartContext";

// TODO: replace with the studio's real WhatsApp number (country code, no +/spaces)
const WHATSAPP_NUMBER = "01006992507";

// TODO: adjust to the studio's real signature gift-wrap price
const GIFT_WRAP_FEE = 50;

export default function Cart() {
  const { t } = useTranslation();
  const { cartItems, updateQuantity, removeFromCart } = useCart();
  const { products } = useProducts();
  const [giftWrap, setGiftWrap] = useState(true);
  const currency = t("common.egp");

  const lines = useMemo(
    () =>
      cartItems
        .map((item) => {
          const product = products.find((p) => p.id === item.productId);
          if (!product) return null;
          return { ...item, product };
        })
        .filter(Boolean),
    [cartItems, products]
  );

  const subtotal = lines.reduce(
    (sum, line) => sum + line.product.price * line.quantity,
    0
  );
  const total = subtotal + (giftWrap && lines.length > 0 ? GIFT_WRAP_FEE : 0);

  const whatsappMessage = useMemo(() => {
    if (lines.length === 0) return "";
    const itemLines = lines
      .map(
        (line) =>
          `• ${line.product.name}${line.color ? ` (${line.color})` : ""} × ${
            line.quantity
          } — ${(line.product.price * line.quantity).toLocaleString()} ${currency}`
      )
      .join("\n");

    const parts = [
      t("cart.whatsappIntro"),
      "",
      itemLines,
      "",
      t("cart.whatsappSubtotal", {
        amount: subtotal.toLocaleString(),
        currency,
      }),
    ];

    if (giftWrap) {
      parts.push(
        t("cart.whatsappGiftWrap", {
          amount: GIFT_WRAP_FEE.toLocaleString(),
          currency,
        })
      );
    }
    parts.push(
      t("cart.whatsappTotal", { amount: total.toLocaleString(), currency })
    );

    return encodeURIComponent(parts.join("\n"));
  }, [lines, subtotal, total, giftWrap, currency, t]);

  if (lines.length === 0) {
    return (
      <section className="mx-auto w-full max-w-7xl px-6 py-12 md:px-10">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
          {t("cart.eyebrow")}
        </p>
        <h1 className="mb-10 font-serif text-4xl leading-tight text-text sm:text-5xl">
          {t("cart.title")}
        </h1>

        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-surface/60 px-6 py-20 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
            <FiShoppingBag className="h-5 w-5" />
          </div>
          <p className="max-w-xs text-sm text-text-muted">
            {t("cart.emptyDesc")}
          </p>
          <Link
            to="/shop"
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-primary-hover"
          >
            {t("cart.browseShop")}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-12 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
          {t("cart.eyebrow")}
        </p>
        <h1 className="mb-10 font-serif text-4xl leading-tight text-text sm:text-5xl">
          {t("cart.title")}
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">
        {/* Items */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="divide-y divide-border"
        >
          {lines.map((line) => (
            <div
              key={`${line.productId}-${line.color}`}
              className="flex items-start gap-5 py-6 first:pt-0"
            >
              <Link
                to={`/product/${line.product.slug}`}
                className="h-24 w-24 flex-none overflow-hidden rounded-2xl bg-secondary/30"
              >
                <img
                  src={line.product.images[0]}
                  alt={line.product.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  {line.product.category}
                </span>
                <Link
                  to={`/product/${line.product.slug}`}
                  className="font-serif text-lg text-text transition-colors hover:text-primary"
                >
                  {line.product.name}
                </Link>
                {line.color && (
                  <span className="text-sm text-text-muted">
                    {t("cart.color")}: {line.color}
                  </span>
                )}

                <div className="mt-1 flex items-center gap-3 rounded-full border border-border px-3 py-1.5 w-fit">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        line.productId,
                        line.color,
                        line.quantity - 1
                      )
                    }
                    aria-label={t("cart.decreaseQuantity")}
                    className="text-text transition-colors hover:text-primary"
                  >
                    <FiMinus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-4 text-center text-sm font-medium text-text">
                    {line.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        line.productId,
                        line.color,
                        line.quantity + 1
                      )
                    }
                    aria-label={t("cart.increaseQuantity")}
                    className="text-text transition-colors hover:text-primary"
                  >
                    <FiPlus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <span className="whitespace-nowrap font-serif text-lg text-text">
                  {(line.product.price * line.quantity).toLocaleString()}{" "}
                  {currency}
                </span>
                <button
                  type="button"
                  onClick={() => removeFromCart(line.productId, line.color)}
                  aria-label={t("cart.removeItem")}
                  className="text-text-muted transition-colors hover:text-danger"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Order summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="h-fit rounded-3xl border border-border bg-surface p-6 sm:p-8"
        >
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
            {t("cart.orderSummary")}
          </p>

          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between text-text">
              <span>{t("cart.subtotal")}</span>
              <span>
                {subtotal.toLocaleString()} {currency}
              </span>
            </div>
            <div className="flex items-center justify-between text-text">
              <span>{t("cart.giftWrapping")}</span>
              <span>
                {GIFT_WRAP_FEE.toLocaleString()} {currency}
              </span>
            </div>
            <div className="flex items-center justify-between text-text">
              <span>{t("cart.delivery")}</span>
              <span className="text-text-muted">{t("cart.quotedInChat")}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setGiftWrap((prev) => !prev)}
            className="mt-6 flex w-full items-start gap-3 rounded-2xl border border-border bg-background px-4 py-4 text-left transition-colors duration-300 hover:bg-secondary/20"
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
                {t("cart.addGiftWrap")}
              </span>
              <span className="mt-0.5 block text-xs text-text-muted">
                {t("cart.giftWrapDesc")}
              </span>
            </span>
          </button>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
            <span className="text-base font-medium text-text">
              {t("cart.total")}
            </span>
            <span className="font-serif text-2xl text-text">
              {total.toLocaleString()} {currency}
            </span>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-medium text-text shadow-sm transition-all duration-300 hover:bg-secondary-hover hover:shadow-md"
          >
            <FiMessageCircle className="h-4 w-4" />
            {t("cart.completeOrder")}
          </a>

          <p className="mt-4 text-center text-xs leading-relaxed text-text-muted">
            {t("cart.disclaimer")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}