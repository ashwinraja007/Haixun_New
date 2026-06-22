import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

type Office = {
  name: string;
  address: string;
  phone?: string;
  fax?: string;
  email?: string;
  country?: string;
};

const Footer = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [dbContent, setDbContent] = useState<any>(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:5001/api/footer?lang=${i18n.language}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setDbContent(data);
        } else {
          setDbContent(null);
        }
      })
      .catch((err) => {
        console.error("Error fetching footer data:", err);
        setDbContent(null);
      });
  }, [i18n.language]);

  const offices = useMemo(() => {
    if (dbContent && dbContent.office_name) {
      return [
        {
          name: dbContent.office_name,
          address: dbContent.office_address,
          phone: dbContent.office_phone,
          fax: dbContent.office_fax,
          email: dbContent.office_email,
          country: dbContent.office_country,
        } as Office
      ];
    }

    const keyAddresses = [
      {
        country: t("globalPresence.countries.china"),
        offices: [
          {
            name: t("footer.shenzhenOffice"),
            address: t("footer.shenzhenAddress"),
            phone: "+86 75582222447",
            fax: "+86 75582192854",
            email: "helen@haixun.co",
          } as Office,
        ],
      },
    ];

    const all = keyAddresses.flatMap((c) =>
      c.offices.map((o) => ({ ...o, country: c.country }))
    );

    const current = t("globalPresence.countries.china");

    return [
      ...all.filter((o) => o.country === current),
      ...all.filter((o) => o.country !== current),
    ];
  }, [t, i18n.language, location.pathname, dbContent]);

  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalMs = 4000;
  const slideMs = 450;

  useEffect(() => setIdx(0), [location.pathname]);

  useEffect(() => {
    if (paused || offices.length <= 1) return;
    const timer = setInterval(
      () => setIdx((i) => (i + 1) % offices.length),
      intervalMs
    );
    return () => clearInterval(timer);
  }, [paused, offices.length]);

  const current = offices[idx];

  const footerAnim = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <footer className="pt-16 pb-8 text-white relative overflow-hidden bg-[#9B111E]">
      <div className="absolute inset-0 bg-gradient-to-t from-[#6E0C13] via-[#9B111E] to-[#B92D35] opacity-90" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="h-1 bg-gradient-to-r from-white/50 via-white/30 to-white/50 rounded-full mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6 lg:gap-4">

          {/* COLUMN 1 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerAnim}
            className="flex flex-col items-start"
          >
            <div className="mb-4 p-2 rounded-xl border-2 border-white/80 bg-white/10 backdrop-blur-sm inline-block shadow-lg">
              <div className="rounded-lg bg-white p-3 shadow-md flex items-center justify-center">
                <img
                  src="/haixun-logo.svg"
                  alt="Haixun Global"
                  className="h-16 w-auto md:h-20"
                  loading="lazy"
                />
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-2">
              {dbContent?.company || t("footer.company")}
            </h3>

            <p className="text-sm md:text-base max-w-xs leading-relaxed text-white/90">
              {dbContent?.description || t("footer.description")}
            </p>
          </motion.div>

          {/* COLUMN 2 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerAnim}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-start md:items-end lg:items-start lg:pl-10"
          >
            <h3 className="font-bold text-xl mb-4">
              {dbContent?.useful_links_title || t("footer.usefulLinks")}
            </h3>

            <div className="flex flex-col gap-3">
              {[
                { name: t("nav.home"), path: "/" },
                { name: t("nav.services"), path: "/services" },
                { name: t("nav.about"), path: "/about-us" },
                { name: t("nav.news"), path: "/blog" },
                { name: t("nav.advantage"), path: "/advantages" },
                { name: t("nav.contact"), path: "/contact" },
              ].map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-white/90 hover:text-[#FFDCDC] transition flex items-center gap-2"
                >
                  <ArrowRight size={14} className="text-white/70" />
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* COLUMN 3 — CONTACT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerAnim}
            transition={{ delay: 0.4 }}
            className="lg:pl-10"
          >
            <h3 className="font-bold text-xl mb-4">
              {dbContent?.contact_us_title || t("footer.contactUs")}
            </h3>

            <div
              className="relative min-h-[240px]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={`${idx}-${i18n.language}`}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: slideMs / 1000 }}
                  className="space-y-3 min-w-0"
                >
                  <p className="font-semibold">
                    {current.name} • {current.country}
                  </p>

                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-white/80 mt-1 flex-shrink-0" />
                    <p className="whitespace-pre-line text-sm leading-relaxed text-white/90">
                      {current.address}
                    </p>
                  </div>

                  {current.phone && (
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                      <Phone size={16} className="text-white/80 flex-shrink-0" />
                      <span>{current.phone}</span>
                    </div>
                  )}

                  {current.fax && (
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                      <Phone size={16} className="text-white/80 flex-shrink-0" />
                      <span>{dbContent?.fax_label || t("footer.fax")}: {current.fax}</span>
                    </div>
                  )}

                  {/* ✅ EMAIL — FIXED */}
                  {current.email && (
                    <div className="flex items-start gap-2 min-w-0">
                      <Mail size={16} className="text-white flex-shrink-0 mt-1" />
                      <a
                        href={`mailto:${current.email}`}
                        className="text-sm text-white break-all leading-relaxed hover:underline"
                      >
                        {current.email}
                      </a>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <div className="text-center text-white/80 mt-12 pt-8 border-t border-white/20 text-sm">
          &copy; {new Date().getFullYear()} {dbContent?.company || t("footer.company")}. {dbContent?.rights || t("footer.rights")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
