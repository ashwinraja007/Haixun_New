import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const LinerAgency = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="liner-agency"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle="Liner Agency"
      defaultHeroTagline="Complete local representation and port agency services for ocean carriers."
      defaultMainImage="/linearagency.png"
      defaultDescriptionTitle="Liner Agency Services"
      defaultContent1={t("services.linerAgency.fullDescription") || "We offer full liner agency services representing international container shipping lines."}
      defaultContent2="We work closely with shipping lines, port authorities, and local service providers to ensure that every call is handled efficiently—from berthing and cargo handling to documentation and final delivery."
      defaultContent3="With proactive communication, real-time updates, and a dedicated customer service approach, we support both carriers and shippers with reliable liner agency representation across our network ports."
    />
  );
};

export default LinerAgency;
