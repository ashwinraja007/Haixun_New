import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const Warehousing = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="warehousing"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle={t("services.warehouse.title")}
      defaultHeroTagline={t("services.warehouse.heroTagline")}
      defaultMainImage="/warehousing.png"
      defaultDescriptionTitle={t("services.description")}
      defaultContent1={t("services.warehouse.content1")}
      defaultContent2={t("services.warehouse.content2")}
      defaultContent3={t("services.warehouse.content3") + "\n\n" + t("services.warehouse.content4") + "\n\n" + t("services.warehouse.content5")}
    />
  );
};

export default Warehousing;