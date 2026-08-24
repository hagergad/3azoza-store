import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiInstagram, FiFacebook, FiMessageCircle } from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";

// TODO: replace with the brand's real Instagram/Facebook/TikTok handles
const INSTAGRAM_URL = "https://instagram.com/3azoza";
const FACEBOOK_URL = "https://facebook.com/3azoza";
const TIKTOK_URL = "https://tiktok.com/@3azoza";
const WHATSAPP_URL = "https://wa.me/01006992507";


function Footer() {
  const { t } = useTranslation();

  const shopLinks = [
    { name: t("footer.allPieces"), href: "/shop" },
    { name: t("footer.teddyBears"), href: "/shop/teddy-bears" },
    { name: t("footer.dolls"), href: "/shop/dolls" },
    { name: t("footer.giftSets"), href: "/shop/gift-sets" },
  ];

  const studioLinks = [
    { name: t("footer.ourStory"), href: "/about" },
    { name: t("footer.theMaker"), href: "/maker" },
    { name: t("footer.customOrders"), href: "/custom-order" },
  ];

  const careLinks = [
    { name: t("footer.contact"), href: "/contact" },
    { name: t("footer.giftWrapping"), href: "/gift-wrapping" },
    { name: t("footer.faq"), href: "/faq" },
  ];

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-serif text-text mb-3">3AZOZA</h2>

          <p className="text-text-muted text-sm leading-relaxed mb-5">
            {t("footer.tagline")}
          </p>

          <div className="flex items-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-text hover:text-secondary transition-all duration-300"
            >
              <FiInstagram size={16} />
            </a>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-text hover:text-secondary transition-all duration-300"
            >
              <FiFacebook size={16} />
            </a>

            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-text hover:text-secondary transition-all duration-300"
            >
              <FaTiktok size={15} />
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-text hover:text-secondary transition-all duration-300"
            >
              <FiMessageCircle size={16} />
            </a>
          </div>
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-xs tracking-widest font-semibold text-text mb-4">
            {t("footer.shop")}
          </h3>

          <ul className="flex flex-col gap-3">
            {shopLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    isActive
                      ? "text-secondary font-medium"
                      : "text-text-muted hover:text-secondary text-sm transition-all duration-300"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Studio */}
        <div>
          <h3 className="text-xs tracking-widest font-semibold text-text mb-4">
            {t("footer.studio")}
          </h3>

          <ul className="flex flex-col gap-3">
            {studioLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    isActive
                      ? "text-secondary font-medium"
                      : "text-text-muted hover:text-secondary text-sm transition-all duration-300"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Care */}
        <div>
          <h3 className="text-xs tracking-widest font-semibold text-text mb-4">
            {t("footer.care")}
          </h3>

          <ul className="flex flex-col gap-3">
            {careLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    isActive
                      ? "text-secondary font-medium"
                      : "text-text-muted hover:text-secondary text-sm transition-all duration-300"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-text-muted">
        </div>
      </div>
    </footer>
  );
}

export default Footer;

