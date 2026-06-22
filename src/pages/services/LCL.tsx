import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const LCL = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="lcl"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle={t("services.lcl.title")}
      defaultHeroTagline={t("services.lcl.heroTagline")}
      defaultMainImage="/lcl1.JPG"
      defaultDescriptionTitle={t("services.description")}
      defaultContent1={t("services.lcl.content1")}
      defaultContent2={t("services.lcl.content2")}
      defaultContent3={t("services.lcl.content3")}
    />
  );
};

export default LCL;