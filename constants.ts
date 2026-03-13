import { BusinessInfo, FAQItem, ServiceCategory, Testimonial } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Nails 88",
  address: "Säterinrinne 8 B 25",
  postalCode: "02600",
  city: "Leppävaara, Espoo",
  phone: "040 181 8888",
  email: "info@nails88.fi",
  instagramUrl: "https://www.instagram.com/nails88leppavaara/",
  facebookUrl: "https://www.facebook.com/nails88leppavaara/",
  mapEmbedUrl: "https://maps.google.com/maps?q=S%C3%A4terinrinne+8,+02600+Espoo,+Finland&output=embed",
  bookingUrl: "tel:0401818888"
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
      { name: "Kynsien poisto", price: "35 €" }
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
      { name: "Ripsien poisto", price: "25 €" }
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
      { name: "Geelilakkaus (Varpaat) - Huolto", price: "60 €" }
    ]
  },
  {
    id: "jalkahoidot",
    title: "Jalkahoidot & Manikyyrit",
    description: "Hemmottelua käsille ja jaloille.",
    items: [
      { name: "Perusmanikyyri (siistiminen + lakkaus)", price: "35 €" },
      { name: "SPA Jalkahoito (kylpy, kovettumat, hieronta)", price: "59 €" },
      { name: "SPA Jalkahoito + Geelilakkaus", price: "79 €" }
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
      { name: "Geelilakan poisto", price: "20 €" }
    ]
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Mitä palveluita Nails 88 Leppävaarassa tarjoaa?",
    answer: "Nails 88 on täyden palvelun kauneushoitola Leppävaarassa, Espoossa. Erikoisosaamiseemme kuuluvat rakennekynnet (akryyli ja geeli), ripsienpidennykset (klassinen ja volyymi), geelilakkaukset sekä hemmottelevat jalkahoidot ja manikyyrit."
  },
  {
    question: "Paljonko ripsienpidennykset maksavat Leppävaarassa?",
    answer: "Meillä klassiset ripsienpidennykset (uudet) maksavat 69€ ja volyymiripset 89€. Huollot ovat edullisempia. Katso tarkka hinnastomme sivun yläosasta."
  },
  {
    question: "Onko teillä takuu rakennekynsille?",
    answer: "Kyllä, myönnämme työllemme laatutakuun. Jos kynsi lohkeaa tai irtoaa viikon sisällä normaalissa käytössä, korjaamme sen veloituksetta. Asiakastyytyväisyys on meille ensisijaisen tärkeää."
  },
  {
    question: "Missä Nails 88 sijaitsee?",
    answer: "Sijaitsemme Leppävaarassa, Espoossa osoitteessa Säterinrinne 8 B 25, 02600 Espoo. Liikkeeseemme pääsee helposti julkisilla kulkuvälineillä — Leppävaaran juna-asema on lähellä."
  },
  {
    question: "Miten voin varata ajan?",
    answer: "Voit varata ajan helpoiten soittamalla numeroon 040 181 8888 tai lähettämällä viestin lomakkeella sivun alaosassa. Tervetuloa kaunistautumaan!"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Emilia K.",
    service: "Rakennekynnet",
    rating: 5,
    text: "Olen käynyt Nails 88:ssa nyt yli vuoden. Rakennekynnet ovat aina täydelliset ja kestävät hyvin. Mahtava ammattitaito ja todella mukava palvelu!",
    date: "Maaliskuu 2026"
  },
  {
    name: "Sofia L.",
    service: "Volyymiripset",
    rating: 5,
    text: "Ripsienpidennykset ovat aivan ihastuttavat! Kestivät hyvässä kunnossa yli neljä viikkoa. Leppävaaran paras kauneushoitola ehdottomasti.",
    date: "Helmikuu 2026"
  },
  {
    name: "Niina M.",
    service: "SPA Jalkahoito",
    rating: 5,
    text: "SPA-jalkahoito oli täydellinen rentoutumiskokemus. Kädet ja jalat ovat pehmeät ja hoidetut. Suosittelen lämpimästi kaikille!",
    date: "Tammikuu 2026"
  },
  {
    name: "Anna-Kaisa P.",
    service: "Geelilakkaus",
    rating: 5,
    text: "Geelilakkaus kesti kolme viikkoa ilman lohkeamisia. Värivalikoima on laaja ja henkilökunta auttoi valitsemaan täydellisen sävyn. Tulen takaisin!",
    date: "Maaliskuu 2026"
  },
  {
    name: "Laura H.",
    service: "Babyboomer-kynnet",
    rating: 5,
    text: "Babyboomer-rakennekynnet ovat kauniimmat kuin koskaan kuvittelin! Tarkkuus ja laatu ovat huippuluokkaa. Erittäin ammattitaitoinen tekijä.",
    date: "Helmikuu 2026"
  }
];
