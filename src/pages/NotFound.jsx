import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiArrowRight } from "react-icons/fi";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-4 px-6 py-32 text-center md:px-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
        404
      </p>
      <h1 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
        {t("notFound.title")}
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-text-muted">
        {t("notFound.description")}
      </p>
      <Link
        to="/"
        className="mt-4 flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-primary-hover hover:shadow-md"
      >
        {t("notFound.backHome")}
        <FiArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}