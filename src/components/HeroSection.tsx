import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Users,
  UserCircle,
  SearchCode,
  Ship,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const HeroSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [dbContent, setDbContent] = useState<any>(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:5001/api/hero?lang=${i18n.language}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setDbContent(data);
        } else {
          setDbContent(null);
        }
      })
      .catch((err) => {
        console.error("Error fetching hero section data:", err);
        setDbContent(null);
      });
  }, [i18n.language]);

  /* ---------------- PORTAL LINKS ---------------- */
  const portalLinks = useMemo(
    () => [
      {
        icon: <Users className="w-5 h-5" />,
        titleKey: "hero.consolmate",
        url: "https://consolmate.com/auth/login/10",
      },
      {
        icon: <UserCircle className="w-5 h-5" />,
        titleKey: "hero.partnerPortal",
        url: "https://pp.onlinetracking.co/auth/login/10",
      },
      {
        icon: <SearchCode className="w-5 h-5" />,
        titleKey: "hero.tracking",
        url: "http://ec2-13-229-38-56.ap-southeast-1.compute.amazonaws.com:8081/ords/f?p=107:102:::::P0_GROUP_RID:195",
      },
      {
        icon: <Ship className="w-5 h-5" />,
        titleKey: "hero.sailingSchedule",
        url: "http://ec2-13-229-38-56.ap-southeast-1.compute.amazonaws.com:8081/ords/f?p=107:104:::::P0_GROUP_RID:195",
      },
    ],
    []
  );

  /* ---------------- HERO CONTENT SLIDES ---------------- */
  const slides = useMemo(() => {
    if (dbContent) {
      return [
        {
          title: dbContent.slide1_title,
          subtitle: dbContent.slide1_subtitle,
        },
        {
          title: dbContent.slide2_title,
          subtitle: dbContent.slide2_subtitle,
        },
        {
          title: dbContent.slide3_title,
          subtitle: dbContent.slide3_subtitle,
        },
      ];
    }
    return [
      {
        title: t("hero.slide1.title"),
        subtitle: t("hero.slide1.subtitle"),
      },
      {
        title: t("hero.slide2.title"),
        subtitle: t("hero.slide2.subtitle"),
      },
      {
        title: t("hero.slide3.title"),
        subtitle: t("hero.slide3.subtitle"),
      },
    ];
  }, [dbContent, t, i18n.language]);

  /* ---------------- BACKGROUND MEDIA ---------------- */
  const heroImages = useMemo(() => {
    const s1 = dbContent?.slide1_image || "/oceanfreight.png";
    const s2 = dbContent?.slide2_image || "/airfreight.png";
    const s3 = dbContent?.slide3_image || "/truck.png";
    return [s1, s2, s3];
  }, [dbContent]);

  const videoSrc = dbContent?.video_src || "/Hero01.mp4";
  const videoPoster = dbContent?.video_poster || "/hero-poster.jpg";

  /* ---------------- REFS ---------------- */
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useRef<boolean>(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ).current;

  /* ---------------- STATES ---------------- */
  const [bgIndex, setBgIndex] = useState(0);
  const [contentIndex, setContentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [useVideo, setUseVideo] = useState(true);

  useEffect(() => {
    if (dbContent) {
      if (Number(dbContent.use_video) === 0) {
        setUseVideo(false);
      } else if (!prefersReducedMotion) {
        setUseVideo(true);
      }
    }
  }, [dbContent, prefersReducedMotion]);

  /* ---------------- VIDEO HANDLING ---------------- */
  useEffect(() => {
    if (prefersReducedMotion) {
      setUseVideo(false);
      return;
    }

    const tryPlay = async () => {
      try {
        await videoRef.current?.play();
        setUseVideo(true);
      } catch {
        setUseVideo(false);
      }
    };

    tryPlay();

    const onVis = () => {
      if (!videoRef.current) return;
      if (document.hidden) videoRef.current.pause();
      else videoRef.current.play().catch(() => setUseVideo(false));
    };

    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [prefersReducedMotion]);

  /* ---------------- BACKGROUND IMAGE AUTOPLAY (SLOWER) ---------------- */
  useEffect(() => {
    if (prefersReducedMotion || !autoPlay || useVideo) return;

    const id = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroImages.length);
    }, 9000); // ⏳ slower background slide

    return () => clearInterval(id);
  }, [heroImages.length, prefersReducedMotion, autoPlay, useVideo]);

  /* ---------------- HERO TEXT AUTOSCROLL (SLOWER) ---------------- */
  useEffect(() => {
    const id = setInterval(() => {
      setContentIndex((prev) => (prev + 1) % slides.length);
    }, 10000); // ⏳ slower text slide

    return () => clearInterval(id);
  }, [slides.length]);

  /* ---------------- CONTROLS ---------------- */
  const goNext = () => {
    setAutoPlay(false);
    setBgIndex((p) => (p + 1) % heroImages.length);
  };

  const goPrev = () => {
    setAutoPlay(false);
    setBgIndex((p) => (p - 1 + heroImages.length) % heroImages.length);
  };

  /* ================= RENDER ================= */
  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      {/* ---------- BACKGROUND ---------- */}
      <div className="absolute inset-0">
        {useVideo ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={videoPoster}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          heroImages.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                i === bgIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))
        )}
      </div>

      {/* ---------- GRADIENT OVERLAY ---------- */}
      <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent z-[5]" />

      {/* ---------- CONTENT ---------- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:left-40 lg:left-56 md:-translate-x-0 z-20 w-[calc(100%-2rem)] sm:max-w-md md:max-w-xl px-4 text-center sm:text-left">
        <div className="relative h-[150px] overflow-hidden">
          {slides.map((item, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                i === contentIndex
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
                {item.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg md:text-xl leading-relaxed text-gray-200">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center sm:justify-start">
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl bg-[#BC0018] px-6 py-3.5 text-sm font-semibold text-white shadow-xl hover:bg-[#A90015]"
          >
            {dbContent?.cta_text || t("hero.contactUs")}
          </a>
        </div>
      </div>

      {/* ---------- SLIDER CONTROLS ---------- */}
      {!useVideo && (
        <>
          <button
            onClick={goPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 text-white rounded-full z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={goNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 text-white rounded-full z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* ---------- PORTAL LINKS ---------- */}
      <div className="absolute bottom-8 left-0 right-0 z-20">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:grid-cols-4">
          {portalLinks.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white backdrop-blur-sm hover:bg-white/20"
            >
              <span className="rounded-full bg-white/20 p-2">
                {link.icon}
              </span>
              <span className="text-xs sm:text-sm font-semibold">
                {t(link.titleKey)}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
    </section>
  );
};

export default HeroSection;
