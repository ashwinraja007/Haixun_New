import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { useTranslation } from "react-i18next";

const ThirdPartyLogistics = () => {
  const { t } = useTranslation();
  return (
    <ServiceDetailLayout
      serviceKey="third-party-logistics"
      defaultHeroImage="/servicepagehero.jpg"
      defaultHeroTitle="Third Party Logistics (3PL)"
      defaultHeroTagline="Fulfillment, warehousing, and integrated supply chain management."
      defaultMainImage="/3pl.png"
      defaultDescriptionTitle="Third Party Logistics (3PL)"
      defaultContent1="With our cutting-edge 3PL warehouse management systems, you can optimize business operations and implement advanced fulfillment strategies."
      defaultContent2="We provide integrated 3PL solutions that cover warehousing, inventory management, order processing, distribution, and value-added services."
      defaultContent3="Our team designs tailored logistics models based on your business volume, product characteristics, and service-level expectations."
    />
  );
};

export default ThirdPartyLogistics;
