import React, { useRef, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  X,
  MapPin,
  Globe,
  ExternalLink,
  Phone,
  Mail,
  Home,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useIsMobile } from "@/hooks/use-mobile";

interface ContactSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CityData {
  id?: number;
  city_name_en: string;
  city_name_zh: string;
  address_en: string;
  address_zh: string;
  lat: number;
  lng: number;
  contacts: string[];
  email?: string;
}

interface CountryGroup {
  code: string;
  country_name_en: string;
  country_name_zh: string;
  lat: number;
  lng: number;
  cities: CityData[];
}

const fallbackCountries: CountryGroup[] = [
  {
    code: "in",
    country_name_en: "India",
    country_name_zh: "印度",
    lat: 9.9323,
    lng: 76.2996,
    cities: [
      { city_name_en: "Kerala", city_name_zh: "喀拉拉邦", address_en: "CC 59/801A Elizabeth Memorial Building, Thevara Ferry Jn, Cochin 682013, Kerala.", address_zh: "CC 59/801A Elizabeth Memorial Building, Thevara Ferry Jn, Cochin 682013, Kerala.", lat: 9.9323, lng: 76.2996, contacts: ["+91 484 4019192 / 93"] },
      { city_name_en: "Mumbai", city_name_zh: "孟买", address_en: "803 / 804, Shelton Cubix, Plot No. 87, Sector-15, CBD Belapur, Navi Mumbai, Maharastra - 400614.", address_zh: "803 / 804, Shelton Cubix, Plot No. 87, Sector-15, CBD Belapur, Navi Mumbai, Maharastra - 400614.", lat: 19.01123, lng: 73.03715, contacts: ["022-35131688 / 35113475 / 35082586"] },
      { city_name_en: "Mumbai-Andheri", city_name_zh: "孟买-安泰里", address_en: "503, Midas, Sahar Plaza Complex, Sir M.V Road, Andheri East, Mumbai 400059", address_zh: "503, Midas, Sahar Plaza Complex, Sir M.V Road, Andheri East, Mumbai 400059", lat: 19.11303, lng: 72.86848, contacts: ["+91 8879756838"] },
      { city_name_en: "Delhi", city_name_zh: "德里", address_en: "903, Surya Kiran Building K.G Marg, Connaught Place New Delhi - 110001", address_zh: "903, Surya Kiran Building K.G Marg, Connaught Place New Delhi - 110001", lat: 28.62748, lng: 77.2221, contacts: ["+91 11 493224477 / 48 /49"] },
      { city_name_en: "Bangalore", city_name_zh: "班加罗尔", address_en: "3C-964 IIIrd Cross Street, HRBR LAYOUT 1st Block, Kalayan Nagar Bannaswadi, Bengaluru - 560043.", address_zh: "3C-964 IIIrd Cross Street, HRBR LAYOUT 1st Block, Kalayan Nagar Bannaswadi, Bengaluru - 560043.", lat: 13.01855, lng: 77.64191, contacts: ["+91 9841676259"] },
      { city_name_en: "Kolkata", city_name_zh: "加尔各答", address_en: "Merlin Matrix, 3rd floor, Room No. 303 10, D. N. BLOCK, SECTOR - V SALT LAKE CITY, Kolkata – 700091", address_zh: "Merlin Matrix, 3rd floor, Room No. 303 10, D. N. BLOCK, SECTOR - V SALT LAKE CITY, Kolkata – 700091", lat: 22.5769, lng: 88.4341, contacts: ["+91 33 46025458 / 59 / 60/ 61"] }
    ]
  },
  {
    code: "my",
    country_name_en: "Malaysia",
    country_name_zh: "马来西亚",
    lat: 1.4842,
    lng: 103.7629,
    cities: [
      { city_name_en: "Pasirgudang", city_name_zh: "巴西古当", address_en: "Unit 20-03A, Level 20 Menara Zurich, 15 Jalan Dato Abdullah Tahir, 80300 Johor Bahru", address_zh: "Unit 20-03A, Level 20 Menara Zurich, 15 Jalan Dato Abdullah Tahir, 80300 Johor Bahru", lat: 1.4842, lng: 103.7629, contacts: ["+603-3319 2778 / 74 / 75, 79"] },
      { city_name_en: "Port Klang", city_name_zh: "巴生港", address_en: "MTBBT 2, 3A-5, Jalan Batu Nilam 16, The Landmark (Behind AEON Mall), Bandar Bukit Tinggi 2, 41200, Klang, Selangor D.E", address_zh: "MTBBT 2, 3A-5, Jalan Batu Nilam 16, The Landmark (Behind AEON Mall), Bandar Bukit Tinggi 2, 41200, Klang, Selangor D.E", lat: 2.9982, lng: 101.3831, contacts: ["+603 - 3319 2778 / 74 / 75"] }
    ]
  },
  {
    code: "qa",
    country_name_en: "Qatar",
    country_name_zh: "卡塔尔",
    lat: 25.276987,
    lng: 51.520008,
    cities: [
      { city_name_en: "Doha", city_name_zh: "多哈", address_en: "Office no: 48, 2nd Floor, Al matar Centre, Old Airport Road Doha", address_zh: "Office no: 48, 2nd Floor, Al matar Centre, Old Airport Road Doha", lat: 25.276987, lng: 51.520008, contacts: ["0974 33622555"] }
    ]
  },
  {
    code: "sg",
    country_name_en: "Singapore",
    country_name_zh: "新加坡",
    lat: 1.3521,
    lng: 103.8198,
    cities: [
      { city_name_en: "Singapore", city_name_zh: "新加坡", address_en: "Blk 511 Kampong Bahru Road, #03-01 Keppel Distripark, Singapore - 099447", address_zh: "Blk 511 Kampong Bahru Road, #03-01 Keppel Distripark, Singapore - 099447", lat: 1.3521, lng: 103.8198, contacts: ["+ 65 69080838"], email: "info.sg@globalconsol.com" }
    ]
  },
  {
    code: "id",
    country_name_en: "Indonesia",
    country_name_zh: "印度尼西亚",
    lat: -6.2088,
    lng: 106.8456,
    cities: [
      { city_name_en: "Jakarta", city_name_zh: "雅加达", address_en: "408, Lina Building, JL.HR Rasuna Said kav B7, Jakarta", address_zh: "408, Lina Building, JL.HR Rasuna Said kav B7, Jakarta", lat: -6.2088, lng: 106.8456, contacts: ["+62 21 529 20292, 522 4887"] },
      { city_name_en: "Surabaya", city_name_zh: "泗水", address_en: "Japfa Indoland Center, Japfa Tower 1, Lantai 4/401-A JL Jend, Basuki Rahmat 129-137, Surabaya 60271", address_zh: "Japfa Indoland Center, Japfa Tower 1, Lantai 4/401-A JL Jend, Basuki Rahmat 129-137, Surabaya 60271", lat: -7.2575, lng: 112.7521, contacts: ["+62 21 529 20292, 522 4887"] }
    ]
  },
  {
    code: "lk",
    country_name_en: "Sri Lanka",
    country_name_zh: "斯里兰卡",
    lat: 6.9271,
    lng: 79.8612,
    cities: [
      { city_name_en: "Colombo", city_name_zh: "科伦坡", address_en: "Ceylinco House, 9th Floor, No. 69, Janadhipathi Mawatha, Colombo 01, Sri Lanka", address_zh: "Ceylinco House, 9th Floor, No. 69, Janadhipathi Mawatha, Colombo 01, Sri Lanka", lat: 6.9271, lng: 79.8612, contacts: ["+94 114477499", "+94 114477494 / 98"], email: "thilanka.cmb@globalconsol.com" }
    ]
  },
  {
    code: "th",
    country_name_en: "Thailand",
    country_name_zh: "泰国",
    lat: 13.72957,
    lng: 100.53095,
    cities: [
      { city_name_en: "Bangkok", city_name_zh: "曼谷", address_en: "109 CCT Building, 3rd Floor, Rm.3, Surawong Road, Suriyawongse, Bangrak, Bangkok 10500", address_zh: "109 CCT Building, 3rd Floor, Rm.3, Surawong Road, Suriyawongse, Bangrak, Bangkok 10500", lat: 13.72957, lng: 100.53095, contacts: ["+662-634-3240", "+662-634-3942"] }
    ]
  },
  {
    code: "mm",
    country_name_en: "Myanmar",
    country_name_zh: "缅甸",
    lat: 16.8409,
    lng: 96.1735,
    cities: [
      { city_name_en: "Yangon", city_name_zh: "仰光", address_en: "No.608, Room 8B, Bo Soon Pat Tower, Merchant Street, Pabedan Township, Yangon, Myanmar", address_zh: "No.608, Room 8B, Bo Soon Pat Tower, Merchant Street, Pabedan Township, Yangon, Myanmar", lat: 16.8409, lng: 96.1735, contacts: ["+951 243158", "+951 377985, 243101"], email: "info@globalconsol.com" }
    ]
  },
  {
    code: "pk",
    country_name_en: "Pakistan",
    country_name_zh: "巴基斯坦",
    lat: 24.8608,
    lng: 67.0097,
    cities: [
      { city_name_en: "Karachi", city_name_zh: "卡拉奇", address_en: "Suite No.301, 3rd Floor, Fortune Center, Shahrah-e-Faisal, Block 6, PECHS, Karachi, Pakistan", address_zh: "Suite No.301, 3rd Floor, Fortune Center, Shahrah-e-Faisal, Block 6, PECHS, Karachi, Pakistan", lat: 24.8608, lng: 67.0097, contacts: ["+92-300-8282511", "+92-21-34302281-5"], email: "info.pk@globalconsol.com" },
      { city_name_en: "Lahore", city_name_zh: "拉合尔", address_en: "Office # 301, 3rd Floor, Gulberg Arcade Main Market, Gulberg 2, Lahore, Pakistan", address_zh: "Office # 301, 3rd Floor, Gulberg Arcade Main Market, Gulberg 2, Lahore, Pakistan", lat: 31.5204, lng: 74.3487, contacts: ["+92 42-35782306/07/08"], email: "info.pk@globalconsol.com" }
    ]
  },
  {
    code: "cn",
    country_name_en: "China",
    country_name_zh: "中国",
    lat: 22.54262,
    lng: 114.11696,
    cities: [
      { city_name_en: "Shenzhen", city_name_zh: "深圳", address_en: "13C02, Block A, Zhaoxin Huijin Plaza 3085 Shennan East Road, Luohu, Shenzhen.", address_zh: "13C02, Block A, Zhaoxin Huijin Plaza 3085 Shennan East Road, Luohu, Shenzhen.", lat: 22.54262, lng: 114.11696, contacts: [] }
    ]
  },
  {
    code: "us",
    country_name_en: "USA",
    country_name_zh: "美国",
    lat: 41.8622,
    lng: -87.7209,
    cities: [
      { city_name_en: "Chicago", city_name_zh: "芝加哥", address_en: "939 W. North Avenue, Suite 750, Chicago, IL 60642", address_zh: "939 W. North Avenue, Suite 750, Chicago, IL 60642", lat: 41.8622, lng: -87.7209, contacts: ["+1 847 254 7320"], email: "info@gglusa.us" },
      { city_name_en: "New York", city_name_zh: "纽约", address_en: "New Jersey Branch, 33 Wood Avenue South Suite 600, Iselin, NJ 08830", address_zh: "New Jersey Branch, 33 Wood Avenue South Suite 600, Iselin, NJ 08830", lat: 37.4545, lng: -122.1818, contacts: ["+1 732 456 6780"], email: "info@gglusa.us" },
      { city_name_en: "Los Angeles", city_name_zh: "洛杉矶", address_en: "2250 South Central Avenue Compton, CA 90220", address_zh: "2250 South Central Avenue Compton, CA 90220", lat: 40.533, lng: -74.3481, contacts: ["+1 310 928 3903"], email: "info@gglusa.us" }
    ]
  },
  {
    code: "gb",
    country_name_en: "UK",
    country_name_zh: "英国",
    lat: 51.5074,
    lng: -0.1278,
    cities: [
      { city_name_en: "London", city_name_zh: "伦敦", address_en: "167-169 Great Portland Street 5th Floor, London W1W 5PF, United Kingdom", address_zh: "167-169 Great Portland Street 5th Floor, London W1W 5PF, United Kingdom", lat: 51.5074, lng: -0.1278, contacts: ["+44 (0) 203 393 9508"] }
    ]
  },
  {
    code: "au",
    country_name_en: "Australia",
    country_name_zh: "澳大利亚",
    lat: -37.7064,
    lng: 144.8503,
    cities: [
      { city_name_en: "Melbourne", city_name_zh: "墨尔本", address_en: "Suite 5, 7-9 Mallet Road, Tullamarine, Victoria, 3043", address_zh: "Suite 5, 7-9 Mallet Road, Tullamarine, Victoria, 3043", lat: -37.7064, lng: 144.8503, contacts: ["Mob: +61 432254969", "Tel: +61 388205157"], email: "info@gglaustralia.com" }
    ]
  }
];

const ContactSidebar: React.FC<ContactSidebarProps> = ({ isOpen, onClose }) => {
  const { t, i18n } = useTranslation();
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [expandedCountry, setExpandedCountry] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<any | null>(null);
  const [selectedCityIndexes, setSelectedCityIndexes] = useState<{
    [countryName: string]: number;
  }>({});
  const isMobile = useIsMobile();
  const [countriesData, setCountriesData] = useState<CountryGroup[]>(fallbackCountries);
  const [mapUrl, setMapUrl] = useState("https://www.google.com/maps/d/u/0/embed?mid=1Gy9JUvlSaOBrtQaKI7OoYU2KgFymoXg&ehbc");

  const isChinese = i18n.language === "zh";

  const getCountryName = (country: CountryGroup) => {
    return isChinese ? country.country_name_zh : country.country_name_en;
  };

  const getCityName = (city: CityData) => {
    return isChinese ? city.city_name_zh : city.city_name_en;
  };

  const getAddress = (city: CityData) => {
    return isChinese ? city.address_zh : city.address_en;
  };

  // Group database list by country_code
  const groupLocations = (locationsList: any[]) => {
    const groups: { [key: string]: CountryGroup } = {};
    
    locationsList.forEach(loc => {
      const code = loc.country_code.toLowerCase();
      if (!groups[code]) {
        groups[code] = {
          code,
          country_name_en: loc.country_name_en,
          country_name_zh: loc.country_name_zh,
          lat: parseFloat(loc.lat) || 0,
          lng: parseFloat(loc.lng) || 0,
          cities: []
        };
      }
      
      let contactsArr: string[] = [];
      if (loc.contacts) {
        contactsArr = loc.contacts.split(',').map((c: string) => c.trim()).filter(Boolean);
      }
      
      groups[code].cities.push({
        id: loc.id,
        city_name_en: loc.city_name_en,
        city_name_zh: loc.city_name_zh,
        address_en: loc.address_en,
        address_zh: loc.address_zh,
        lat: parseFloat(loc.lat) || 0,
        lng: parseFloat(loc.lng) || 0,
        contacts: contactsArr,
        email: loc.email || undefined
      });
    });
    
    return Object.values(groups);
  };

  // Fetch locations & settings
  useEffect(() => {
    // 1. Fetch map settings
    fetch("http://127.0.0.1:5001/api/global-presence/settings")
      .then(res => res.json())
      .then(data => {
        if (data && data.map_url) {
          setMapUrl(data.map_url);
        }
      })
      .catch(err => console.error("Error fetching map settings:", err));

    // 2. Fetch locations list
    fetch("http://127.0.0.1:5001/api/global-presence/locations")
      .then(res => {
        if (!res.ok) throw new Error("API failed");
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const grouped = groupLocations(data);
          setCountriesData(grouped);
        }
      })
      .catch(err => {
        console.error("Error loading dynamic locations, using fallback:", err);
      });
  }, []);

  // Sort countries dynamically by current localized name
  const sortedCountries = [...countriesData].sort((a, b) =>
    getCountryName(a).localeCompare(getCountryName(b))
  );

  useEffect(() => {
    iframeRef.current = document.querySelector("iframe");
  }, []);

  // Initialize selected location on load
  useEffect(() => {
    if (sortedCountries.length > 0 && sortedCountries[0].cities.length > 0) {
      const firstCountry = sortedCountries[0];
      const firstCity = firstCountry.cities[0];
      setSelectedLocation(firstCity);
      setExpandedCountry(getCountryName(firstCountry));

      const initialIndexes: { [countryName: string]: number } = {};
      sortedCountries.forEach((country) => {
        initialIndexes[getCountryName(country)] = 0;
      });
      setSelectedCityIndexes(initialIndexes);

      navigateToLocation(firstCity.lat, firstCity.lng, firstCity, mapUrl);
    }
  }, [countriesData, i18n.language, mapUrl]);

  const navigateToLocation = (lat: number, lng: number, city: any = null, targetMapUrl = mapUrl) => {
    const iframe = document.querySelector(
      'iframe[title="Interactive Map"]'
    ) as HTMLIFrameElement;
    if (iframe) {
      try {
        const zoomLevel = city ? 12 : 9;
        const newSrc = `${targetMapUrl}&z=${zoomLevel}&ll=${lat},${lng}&hl=en&ehbc=2E312F&output=embed`;
        iframe.src = newSrc;
        if (city) {
          setSelectedLocation(city);
        }
      } catch (e) {
        console.error("Navigation failed:", e);
      }
    }
  };

  const handleCitySelection = (country: CountryGroup, cityIndex: number) => {
    const countryName = getCountryName(country);
    setSelectedCityIndexes((prev) => ({
      ...prev,
      [countryName]: cityIndex,
    }));

    const selectedCity = country.cities[cityIndex];
    navigateToLocation(selectedCity.lat, selectedCity.lng, selectedCity, mapUrl);
  };

  const isSelectedCity = (country: CountryGroup, cityIndex: number) => {
    const countryName = getCountryName(country);
    return selectedCityIndexes[countryName] === cityIndex;
  };

  return (
    <>
      {isOpen && isMobile && (
        <div
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      <div
        className={`my-3 w-full ${
          isMobile ? "max-w-[95%]" : "max-w-[520px]"
        } mx-auto px-2 md:px-0`}
      >
        <div className="flex justify-between items-center px-4 py-3 border-b bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-xl shadow-sm">
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            <h2 className="font-bold text-lg">{t("globalPresence.globalLocations") || "Global Locations"}</h2>
          </div>
          {isMobile && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-red-500/20"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <ScrollArea className="custom-scroll h-[calc(100vh-10rem)] md:h-[calc(100vh-8rem)] bg-white rounded-b-xl shadow-md">
          <div className="p-4">
            <div className="mt-4 space-y-3">
              <Accordion
                type="single"
                collapsible
                value={expandedCountry || ""}
                className="w-full space-y-3"
              >
                {sortedCountries.map((country) => (
                  <AccordionItem
                    key={country.code}
                    value={getCountryName(country)}
                    className="border border-red-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all bg-white"
                  >
                    <AccordionTrigger
                      onClick={() => {
                        setExpandedCountry(
                          expandedCountry === getCountryName(country) ? null : getCountryName(country)
                        );
                        navigateToLocation(country.lat, country.lng, null, mapUrl);
                      }}
                      className="rounded-t-md hover:bg-amber-50 transition-colors px-3 py-2"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={`/${country.code}.svg`}
                          alt={`${getCountryName(country)} flag`}
                          className="w-6 h-6 rounded-sm object-cover shadow-sm"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/placeholder.svg";
                          }}
                        />
                        <span className="font-medium">{getCountryName(country)}</span>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent className="bg-gradient-to-b from-red-50/30 to-white px-3 py-2">
                      <div className="space-y-2">
                        <div className="space-y-2">
                          {country.cities.map((city: CityData, index: number) => (
                            <div key={index} className="w-full">
                              <Button
                                variant="ghost"
                                className={cn(
                                  "w-full justify-start text-sm p-2 h-auto rounded-md border transition-all shadow-sm",
                                  isSelectedCity(country, index)
                                    ? "bg-red-100 hover:bg-red-150 border-red-300 text-red-800"
                                    : "bg-white hover:bg-red-50 border-gray-100 hover:border-red-200"
                                )}
                                onClick={() => {
                                  handleCitySelection(country, index);
                                  if (isMobile) {
                                    setTimeout(
                                      () =>
                                        setSelectedLocation({
                                          ...city,
                                        }),
                                      50
                                    );
                                  }
                                }}
                              >
                                <MapPin className="w-4 h-4 mr-2 text-red-600 flex-shrink-0" />
                                <span className="font-medium truncate">
                                  {getCityName(city)}
                                </span>
                                <ChevronRight className="w-4 h-4 ml-auto text-red-300" />
                              </Button>

                              {isSelectedCity(country, index) && (
                                  <div className="mt-2 p-3 bg-gradient-to-br from-red-50 to-white rounded-lg border border-red-200 shadow text-sm animate-in fade-in duration-300 w-full">
                                    <h4 className="font-semibold text-red-700 mb-2 pb-1 border-b border-red-100 flex items-center">
                                      <span className="bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                                        {getCityName(city)} {t("globalPresence.office") || "Office"}
                                      </span>
                                    </h4>

                                    <div className="flex items-start mb-2 group hover:bg-red-50/50 p-2 rounded-md transition-colors w-full">
                                      <Home className="w-4 h-4 mr-2 text-red-500 mt-1 flex-shrink-0 group-hover:text-red-600 transition-colors" />
                                      <p className="text-gray-700 group-hover:text-gray-900 transition-colors text-sm break-words w-full overflow-hidden">
                                        {getAddress(city)}
                                      </p>
                                    </div>

                                    {city.contacts && city.contacts.length > 0 && (
                                      <div className="flex items-start mb-2 group hover:bg-red-50/50 p-2 rounded-md transition-colors w-full">
                                        <Phone className="w-4 h-4 mr-2 text-red-500 mt-1 flex-shrink-0 group-hover:text-red-600 transition-colors" />
                                        <div className="space-y-1 w-full overflow-hidden">
                                          {city.contacts.map(
                                            (contact: string, idx: number) => (
                                              <p
                                                key={idx}
                                                className="text-gray-700 group-hover:text-gray-900 transition-colors text-sm break-words"
                                              >
                                                {contact}
                                              </p>
                                            )
                                          )}
                                        </div>
                                      </div>
                                    )}

                                    {city.email && (
                                      <div className="flex items-start group hover:bg-red-50/50 p-2 rounded-md transition-colors w-full">
                                        <Mail className="w-4 h-4 mr-2 text-red-500 mt-1 flex-shrink-0 group-hover:text-red-600 transition-colors" />
                                        <a
                                          href={`mailto:${city.email}`}
                                          className="text-red-600 hover:text-red-800 hover:underline flex items-center text-sm break-words w-full overflow-hidden"
                                        >
                                          {city.email}
                                          <ExternalLink className="ml-1 h-3 w-3" />
                                        </a>
                                      </div>
                                    )}
                                  </div>
                                )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </ScrollArea>
      </div>

     <style>
{`
  .custom-scroll [data-orientation] {
    background: transparent !important;
  }

  .custom-scroll [data-orientation] .ScrollAreaThumb,
  .custom-scroll [data-orientation] [data-scrollbar-thumb],
  .custom-scroll [data-orientation] div[style*="background"],
  .custom-scroll [data-radix-scroll-area-thumb] {
    background-color: #bc0018 !important;
    border-radius: 8px !important;
  }

  .custom-scroll [data-orientation] .ScrollAreaThumb[data-state="visible"],
  .custom-scroll [data-radix-scroll-area-thumb][data-state="visible"] {
    background-color: #9b0014 !important;
  }

  .custom-scroll div[style*="background-color"] {
    background-color: #bc0018 !important;
  }
`}
</style>
    </>
  );
};

export default ContactSidebar;
