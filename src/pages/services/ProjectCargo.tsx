import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const ProjectCargo = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="project-cargo"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle={t("services.projectCargo.title")}
      defaultHeroTagline={t("services.projectCargo.heroTagline")}
      defaultMainImage="/projectcargo.png"
      defaultDescriptionTitle={t("services.projectCargo.title")}
      defaultContent1={t("services.projectCargo.content1")}
      defaultContent2={t("services.projectCargo.content2")}
      defaultContent3={t("services.projectCargo.content3") + "\n\n" + t("services.projectCargo.content4")}
    />
  );
};

export default ProjectCargo;