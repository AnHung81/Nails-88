import { BusinessInfo, FAQItem, ServiceCategory } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Nails 88",
  address: "Säterinrinne 8 B 25",
  postalCode: "02600",
  city: "Espoo",
  phone: "040 181 8888",
  mapEmbedUrl: "https://www.google.com/maps?q=S%C3%A4terinrinne%208%20B%2025,%2002600%20Espoo&output=embed",
  bookingUrl: "tel:0401818888" // Direct call to action for this example
};

export const SERVICES: ServiceCategory[] = [
  {
    id: "rakennekynnet",
    title: "Rakennekynnet",
    description: "Geeli tai Akryyli. Hinnat sisältävät lakkauksen.",
    items: [
      { name: "Uudet kynnet (Luonnollinen / Yksi väri)", price: "80 €" },
      { name: "Uudet kynnet (Ranskalainen / Babyboomer)", price: "85 €" },
      { name: "Uudet kynnet (Erikoispitkät)", price: "alk. 90 €" },
      { name: "Huolto (Luonnollinen / Yksi väri)", price: "65 €" },
      { name: "Huolto (Ranskalainen / Babyboomer)", price: "70 €" },
      { name: "Huolto (Erikoispitkät)", price: "alk. 75 €" },
      { name: "Kynsien poisto", price: "35 €" },
    ]
  },
  {
    id: "ripsienpidennykset",
    title: "Ripsienpidennykset",
    description: "Korosta katsettasi laadukkailla ripsienpidennyksillä.",
    items: [
      { name: "Klassiset ripset - Uudet", price: "69 €" },
      { name: "Klassiset ripset - Huolto", price: "59 €" },
      { name: "Volyymiripset - Uudet", price: "89 €" },
      { name: "Volyymiripset - Huolto", price: "69 €" },
      { name: "Megavolyymit - Uudet", price: "99 €" },
      { name: "Megavolyymit - Huolto", price: "79 €" },
      { name: "Ripsien poisto", price: "25 €" },
    ]
  },
  {
    id: "geelilakkaus",
    title: "Geelilakkaus",
    description: "Kestävä lakkaus omalle kynnelle.",
    items: [
      { name: "Geelilakkaus (Kädet) - Yksi väri", price: "45 €" },
      { name: "Geelilakkaus (Kädet) - Ranskalainen", price: "50 €" },
      { name: "Geelilakkaus (Kädet) - Huolto", price: "50 €" },
      { name: "Geelilakkaus (Varpaat)", price: "55 €" },
      { name: "Geelilakkaus (Varpaat) - Huolto", price: "60 €" },
    ]
  },
  {
    id: "jalkahoidot",
    title: "Jalkahoidot & Manikyyrit",
    description: "Hemmottelua käsille ja jaloille.",
    items: [
      { name: "Perusmanikyyri (siistiminen + lakkaus)", price: "35 €" },
      { name: "SPA Jalkahoito (kylpy, kovettumat, hieronta)", price: "59 €" },
      { name: "SPA Jalkahoito + Geelilakkaus", price: "79 €" },
    ]
  },
  {
    id: "lisapalvelut",
    title: "Lisäpalvelut",
    description: "Pienet lisät ja korjaukset.",
    items: [
      { name: "Yhden kynnen korjaus", price: "10 €" },
      { name: "Koristelut (2 kynttä)", price: "5 €" },
      { name: "Timantit / Erikoiskoristelut", price: "alk. 5 €" },
      { name: "Geelilakan poisto", price: "20 €" },
    ]
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Mitä palveluita Nails 88 Espoo tarjoaa?",
    answer: "Nails 88 on täyden palvelun kauneushoitola Espoon Leppävaarassa. Erikoisosaamiseemme kuuluvat rakennekynnet (akryyli ja geeli), ripsienpidennykset (klassinen ja volyymi), geelilakkaukset sekä hemmottelevat jalkahoidot ja manikyyrit."
  },
  {
    question: "Paljonko ripsienpidennykset maksavat Espoossa?",
    answer: "Meillä klassiset ripsienpidennykset (uudet) maksavat 69€ ja volyymiripset 89€. Huollot ovat edullisempia. Katso tarkka hinnastomme sivun yläosasta."
  },
  {
    question: "Onko teillä takuu rakennekynsille?",
    answer: "Kyllä, myönnämme työllemme laatutakuun. Jos kynsi lohkeaa tai irtoaa viikon sisällä normaalissa käytössä, korjaamme sen veloituksetta. Asiakastyytyväisyys on meille ensisijaisen tärkeää."
  },
  {
    question: "Missä Nails 88 sijaitsee?",
    answer: "Sijaitsemme Espoon Leppävaarassa osoitteessa Säterinrinne 8 B 25, 02600 Espoo. Liikkeeseemme on helppo tulla ja lähistöllä on hyvät pysäköinti- ja julkisen liikenteen yhteydet."
  },
  {
    question: "Miten voin varata ajan?",
    answer: "Voit varata ajan helpoiten soittamalla numeroon 040 181 8888. Tervetuloa kaunistautumaan!"
  }
];