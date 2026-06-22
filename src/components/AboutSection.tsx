import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { useTranslation } from "react-i18next";

const AboutSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const ACCENT = "#BC0018";
  const [dbContent, setDbContent] = useState<any>(null);

  useEffect(() => {
    // Fetch dynamic content based on the current active language (en/zh)
    fetch(`http://127.0.0.1:5001/api/about-section?lang=${i18n.language}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setDbContent(data);
        } else {
          setDbContent(null);
        }
      })
      .catch((err) => {
        console.error("Error fetching about section:", err);
        setDbContent(null);
      });
  }, [i18n.language]);

  return (
    <section
      className="relative py-16 md:py-20 bg-cover bg-center bg-no-repeat overflow-hidden"
    >
      {/* BOTTOM-RIGHT DECOR SHAPE — HIDDEN ON MOBILE */}
      <img
        src="/about-shape-2.png"
        alt="Decor Shape"
        className="
          hidden md:block     /* Hide on mobile, show on tablet/desktop */
          absolute 
          bottom-0 
          right-4
          w-36 md:w-48 
          opacity-100 
          pointer-events-none 
          select-none 
          animate-float-slow
          z-0
        "
      />

      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT — Image Composition */}
        <div className="relative flex justify-center lg:justify-start">
          <div
            className="absolute -top-8 -left-8 rounded-lg -z-10"
            style={{
              width: "82%",
              height: "82%",
              borderTopLeftRadius: "0.75rem",
              borderWidth: "20px",
              borderStyle: "solid",
              borderColor: ACCENT,
              borderRightColor: "transparent",
              borderBottomColor: "transparent",
            }}
          />

          <div className="relative grid grid-cols-2 gap-3 items-center">
            <img
              src="/container.png"
              alt="Container stacks"
              className="rounded-xl shadow-xl object-cover w-full h-[320px] md:h-[380px] lg:h-[420px]"
            />

            <img
              src="/service.png"
              alt="Logistics truck"
              className="rounded-xl shadow-xl object-cover w-full h-[320px] md:h-[380px] lg:h-[420px] mt-8 -ml-2"
            />

            <div
              className="
                absolute left-1/2 top-1/2 
                -translate-x-1/2 -translate-y-1/2
                flex items-center justify-center
                w-28 h-28 md:w-32 md:h-32 
                rounded-full bg-white shadow-2xl border-4
              "
              style={{ borderColor: ACCENT }}
            >
              <img
                src="/haixun-logo.svg"
                alt="Haixun Logo"
                className="w-20 h-20 object-contain"
              />
            </div>
          </div>
        </div>

        {/* RIGHT — Text */}
        <div>
          <p
            className="uppercase tracking-wide font-extrabold text-3xl"
            style={{ color: ACCENT }}
          >
            {dbContent?.who_we_are || t("about.whoWeAre")}
          </p>

          <p className="mt-5 text-gray-700 max-w-xl">
            {dbContent?.paragraph1 || t("about.paragraph1")}
          </p>

          <p className="mt-5 text-gray-700 max-w-xl">
            {dbContent?.paragraph2 || t("about.paragraph2")}
          </p>


          <div className="mt-10 flex flex-col sm:flex-row items-center gap-6">
            <Link to="/about-us">
              <Button
                className="text-white text-base font-semibold px-6 py-3 rounded-md shadow-lg transition"
                style={{ backgroundColor: ACCENT }}
              >
                {dbContent?.know_more_btn || t("about.knowMore")}
              </Button>
            </Link>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: ACCENT }}
                >
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">
                    {dbContent?.need_help_text || t("about.needHelp")}
                  </p>
                  <p className="text-lg font-bold text-gray-900">
                    {dbContent?.phone_number || "+86 75582222447"}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
