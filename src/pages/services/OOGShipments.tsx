import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const OOGShipments = () => {
  const { t } = useTranslation();
  
  const contentBullets = [
    t("services.oog.content1"),
    t("services.oog.content2"),
    t("services.oog.content3"),
    t("services.oog.content4"),
    t("services.oog.content5"),
    t("services.oog.content6"),
    t("services.oog.content7"),
    t("services.oog.content8"),
    t("services.oog.content9")
  ].filter(Boolean).map(bullet => `• ${bullet}`).join("\n");

  return (
    <ServiceDetailLayout
      serviceKey="oog-shipments"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle={t("services.oog.title")}
      defaultHeroTagline={t("services.oog.heroTagline")}
      defaultMainImage="/oogbanner.jpg"
      defaultDescriptionTitle={t("services.oog.title")}
      defaultContent1={t("services.oog.servicesOffered")}
      defaultContent2={contentBullets}
    />
  );
};

export default OOGShipments;
