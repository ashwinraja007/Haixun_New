import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const AirFreight = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="air-freight"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle={t("services.air.title")}
      defaultHeroTagline={t("services.air.heroTagline")}
      defaultMainImage="/loadingaircraft.jpg"
      defaultDescriptionTitle={t("services.air.leadingTitle")}
      defaultContent1={t("services.air.content1")}
      defaultContent2={t("services.air.content2")}
    />
  );
};

export default AirFreight;