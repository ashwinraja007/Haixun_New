import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const FCL = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="fcl"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle={t("services.fcl.title")}
      defaultHeroTagline={t("services.fcl.heroTagline")}
      defaultMainImage="/container.jpg"
      defaultDescriptionTitle={t("services.description")}
      defaultContent1={t("services.fcl.content1")}
      defaultContent2={t("services.fcl.content2")}
      defaultContent3={t("services.fcl.content3") + "\n\n" + t("services.fcl.content4")}
    />
  );
};

export default FCL;
