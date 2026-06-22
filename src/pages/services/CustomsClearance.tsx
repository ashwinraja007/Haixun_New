import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const CustomsClearance = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="customs-clearance"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle={t("services.customs.title")}
      defaultHeroTagline={t("services.customs.heroTagline")}
      defaultMainImage="/customclearance.png"
      defaultDescriptionTitle={t("services.customs.title")}
      defaultContent1={t("services.customs.content1")}
      defaultContent2={t("services.customs.content2")}
    />
  );
};

export default CustomsClearance;