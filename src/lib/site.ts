export const SITE_DOMAIN = "CuantoGraba.com";
export const SITE_NAME = "CuantoGraba";
export const SITE_URL = "https://cuantograba.com";
export const SITE_TAGLINE = "Cámaras de Seguridad, Videovigilancia y Cálculo de Grabación";
export const LAUNCH_DATE_ISO = "2026-12-23";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  fullName: "CARLOS EDEN LINGAN BORJA",
  publicName: "Charlie Lingan",
  city: "Lima, Perú",
  email: "info@charlielingan.com",
  officialSite: "https://charlielingan.com",
  projects: ["You Minox", "Venzzio", "Proflimsa"],
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  description: string;
  heroSummary: string;
  accentColor: string;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "camaras-interior",
    name: "Cámaras Wi-Fi de Interior, Mascotas y Bebés",
    shortName: "Cámaras Interior",
    icon: "🏠",
    description:
      "Análisis de cámaras motorizadas 360°, obturador físico de privacidad y grabación en microSD sin cuotas de Tapo, Xiaomi, EZVIZ, Eufy, Imou, Ring y Aqara.",
    heroSummary:
      "Vigila tu piso, mascotas o bebés con nitidez 2K/4K, detección inteligente local y cero suscripciones mensuales obligatorias.",
    accentColor: "#0ea5e9",
  },
  {
    id: "camaras-exterior-wifi",
    name: "Cámaras de Seguridad Exterior Wi-Fi y con Foco",
    shortName: "Exterior Wi-Fi",
    icon: "🌧️",
    description:
      "Cámaras resistentes IP66/IP67 para fachada y jardín con visión nocturna ColorPro/Starlight, foco LED disuasorio, sirena y doble lente panorámica.",
    heroSummary:
      "Protección perimetral bajo lluvia o sol extremo con seguimiento automático de personas y grabación continua estable.",
    accentColor: "#10b981",
  },
  {
    id: "camaras-solares-bateria-4g",
    name: "Cámaras Solares, a Batería Sin Cables y 4G SIM",
    shortName: "Solares y 4G",
    icon: "☀️",
    description:
      "Videovigilancia 100% autónoma sin enchufes ni cables: cámaras con placa solar, baterías de larga duración y modelos 4G LTE con tarjeta SIM para fincas.",
    heroSummary:
      "Vigila segundas residencias, obras, parcelas o garajes sin Wi-Fi ni corriente eléctrica con autonomía solar continua.",
    accentColor: "#f59e0b",
  },
  {
    id: "sistemas-poe-grabadores-nvr",
    name: "Sistemas PoE, Grabadores NVR/DVR y Hubs",
    shortName: "PoE y NVR 24/7",
    icon: "🔌",
    description:
      "Kits cableados PoE 4K sin interferencias Wi-Fi, grabadores NVR de 8 a 36 canales, centralitas locales HomeBase y NAS Synology Surveillance Station.",
    heroSummary:
      "La arquitectura definitiva para grabación ininterrumpida 24/7 en hogares grandes, comunidades y negocios.",
    accentColor: "#6366f1",
  },
  {
    id: "timbres-video-mirillas",
    name: "Timbres con Vídeo y Mirillas Digitales",
    shortName: "Timbres y Mirillas",
    icon: "🚪",
    description:
      "Videoporteros inteligentes Wi-Fi o PoE con doble cámara para paquetes, mirillas digitales con pantalla para pisos y compatibilidad con Alexa y HomeKit.",
    heroSummary:
      "Controla quién llama a tu puerta y registra entregas con almacenamiento local o en la nube sin perder ningún detalle.",
    accentColor: "#ec4899",
  },
  {
    id: "discos-duros-videovigilancia",
    name: "Discos Duros Videovigilancia 24/7 y NAS",
    shortName: "Discos Duros NVR",
    icon: "💾",
    description:
      "Comparativas técnicas de discos CMR 24/7 (WD Purple, Purple Pro, Seagate SkyHawk, Toshiba S300) y unidades 2.5\" SATA para Eufy HomeBase 3 y NAS.",
    heroSummary:
      "Elige la capacidad exacta en TB y la tecnología CMR correcta para retener semanas de vídeo 4K sin fotogramas perdidos.",
    accentColor: "#8b5cf6",
  },
  {
    id: "tarjetas-microsd-camaras",
    name: "Tarjetas MicroSD High Endurance y Memorias Locales",
    shortName: "MicroSD Endurance",
    icon: "⚡",
    description:
      "Pruebas de durabilidad extrema en microSD diseñadas para escritura continua 24/7 (Samsung PRO Endurance, SanDisk MAX/High Endurance, Kingston y Lexar).",
    heroSummary:
      "Evita errores de tarjeta SD corrupta eligiendo memoria NAND de alta resistencia y calculando los días exactos de bucle.",
    accentColor: "#14b8a6",
  },
  {
    id: "energia-poe-accesorios",
    name: "Energía SAI/UPS, Switches PoE y Accesorios",
    shortName: "SAI, PoE y Redes",
    icon: "🔋",
    description:
      "Respaldo eléctrico ante apagones (Mini UPS DC 12V, SAI Salicru y APC), switches PoE+ silenciosos, paneles solares USB-C, cables Cat6 exterior y focos IR.",
    heroSummary:
      "Mantén tus cámaras, router y grabador NVR grabando incluso si cortan la electricidad o falla la intemperie.",
    accentColor: "#f97316",
  },
];

export function getClusterById(id: string): ClusterDef {
  return CLUSTERS.find((c) => c.id === id) || CLUSTERS[0];
}
