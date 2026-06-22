import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const SeaFreight = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="sea-freight"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle="Sea Freight Services"
      defaultHeroTagline="Ocean shipping solutions covering major global trade lanes."
      defaultMainImage="/oceanfreight.png"
      defaultDescriptionTitle="Sea Freight Services"
      defaultContent1="At GC, we possess our own fleet of containers, which includes specialized equipment designed to cater to the unique requirements of our customers."
      defaultContent2="When it comes to container shipping, FCL (Full Container Load) is the most cost-effective and efficient option, considering the cargo's volume and weight."
      defaultContent3="In the case of import bookings, we collaborate with our overseas partners in the absence of our own network to ensure smooth cargo delivery."
    />
  );
};

export default SeaFreight;
