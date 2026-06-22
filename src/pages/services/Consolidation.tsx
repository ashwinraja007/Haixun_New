import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const Consolidation = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="consolidation"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle={t("services.consolidation.title")}
      defaultHeroTagline={t("services.consolidation.heroTagline")}
      defaultMainImage="/consolidationmini.jpg"
      defaultDescriptionTitle={t("services.consolidation.title")}
      defaultContent1={
        t("services.consolidation.exportDirectNavaSheva") + "\n" + t("services.consolidation.navaShevaPorts") + "\n\n" +
        t("services.consolidation.exportDirectConsol") + "\n" + t("services.consolidation.directConsolPorts")
      }
      defaultContent2={
        t("services.consolidation.exportConsolViaSingapore") + "\n" + t("services.consolidation.singaporeHubDest")
      }
      defaultContent3={
        t("services.consolidation.importConsolidation") + "\n" + t("services.consolidation.importConsolRegions") + "\n\n" +
        t("services.consolidation.facilities") + "\n" + t("services.consolidation.facilitiesDesc")
      }
    />
  );
};

export default Consolidation;