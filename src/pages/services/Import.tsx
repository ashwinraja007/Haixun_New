import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const ImportServices = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="import"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle={t("services.import.title")}
      defaultHeroTagline={t("services.import.heroTagline")}
      defaultMainImage="/importhero1.jpg"
      defaultDescriptionTitle={t("services.import.title")}
      defaultContent1={t("services.import.content1")}
      defaultContent2={t("services.import.content2")}
      defaultContent3={t("services.import.content3") + "\n\n" + t("services.import.content4")}
    />
  );
};

export default ImportServices;