import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const LiquidCargo = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="liquid-cargo"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle="Liquid Cargo Transportation"
      defaultHeroTagline="Safe tank logistics for hazardous and food-grade fluid cargo."
      defaultMainImage="/liquidtransportation.png"
      defaultDescriptionTitle="Liquid Cargo Transportation"
      defaultContent1="Specialized expertise and services for the transportation of liquid cargoes through ISO tanks, flexi tanks, and IBCs."
      defaultContent2="With a highly experienced and dedicated team, we ensure efficient logistics management for seamless door-to-door movements."
      defaultContent3="Whether your cargo is food-grade, chemical, or hazardous, we design the right transport solution to match your product characteristics."
    />
  );
};

export default LiquidCargo;
