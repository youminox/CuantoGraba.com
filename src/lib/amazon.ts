export const AMAZON_TAG_ES = "charlielingan-21";
export const AMAZON_TAG_US = "charlielingan-20";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonLinkSpec {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
}

export interface AmazonProductRecommendation extends AmazonLinkSpec {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  cluster: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Latin America (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(spec: AmazonLinkSpec, region: AmazonStoreRegion): string {
  if (region === "ES") {
    if (spec.asinES) {
      return `https://www.amazon.es/dp/${spec.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(spec.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (spec.asinUS) {
    return `https://www.amazon.com/dp/${spec.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(spec.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const saved = window.localStorage.getItem("cg_amazon_region");
    if (saved === "ES" || saved === "US") return saved;
  } catch {
    // ignore storage restrictions
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export function saveUserAmazonRegion(region: AmazonStoreRegion) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("cg_amazon_region", region);
  } catch {
    // ignore
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonProductRecommendation[]> = {
  "camaras-interior": [
    {
      id: "tapo-c225",
      badge: "🏆 Top Interior Calidad-Precio",
      title: "TP-Link Tapo C225 — Cámara 2K QHD Pan/Tilt con Modo Privacidad Físico",
      subtitle:
        "Oculta físicamente la lente con un toque, soporta microSD hasta 512 GB y detecta personas, mascotas y llanto gratis.",
      features: [
        "Resolución 2K QHD (4MP) con sensor Starlight de gran apertura F1.6",
        "Ranura microSD local hasta 512 GB + compatibilidad RTSP/ONVIF sin cuotas",
        "Seguimiento inteligente 360° rápido y silencioso para mascotas y hogar",
      ],
      cluster: "camaras-interior",
      queryES: "TP-Link Tapo C225 camara seguridad 2K",
      queryUS: "TP-Link Tapo C225 2K QHD Pan Tilt security camera",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "xiaomi-c500-pro",
      badge: "🔒 Seguridad y Nitidez 3K",
      title: "Xiaomi Smart Camera C500 Pro — 3K 5MP HDR con Escudo Físico",
      subtitle:
        "Chip de seguridad MJA1 integrado, Wi-Fi doble banda 2.4/5 GHz y seguimiento inteligente en Mi Home.",
      features: [
        "Sensor de 5MP (2960x1666) con HDR real para habitaciones a contraluz",
        "Obturador físico programable desde la app para máxima privacidad",
        "Grabación en tarjeta microSD hasta 256 GB y copia en NAS SMB",
      ],
      cluster: "camaras-interior",
      queryES: "Xiaomi Smart Camera C500 Pro 3K",
      queryUS: "Xiaomi Smart Camera C500 Pro 3K 5MP",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "eufy-indoor-s350",
      badge: "🔍 Doble Lente 4K Zoom 8x",
      title: "Eufy Indoor Cam S350 — Cámara 4K Dual-Cam Interior sin Cuotas",
      subtitle:
        "Combina lente gran angular 4K y teleobjetivo 2K con zoom híbrido 8x para vigilar salones grandes o mascotas.",
      features: [
        "Doble sensor 4K UHD + teleobjetivo 2K con giro 360°",
        "Almacenamiento local microSD o integración directa con HomeBase S380",
        "Wi-Fi 6 doble banda y modo privacidad con giro automático hacia la pared",
      ],
      cluster: "camaras-interior",
      queryES: "Eufy Indoor Cam S350 4K doble camara",
      queryUS: "eufy Security Indoor Cam S350 Dual Camera 4K",
      ctaLabel: "Comprobar precio en Amazon",
    },
  ],
  "camaras-exterior-wifi": [
    {
      id: "tapo-c520ws",
      badge: "🏆 Superventas Exterior 360°",
      title: "TP-Link Tapo C520WS — Domo Exterior 2K QHD Starlight IP66",
      subtitle:
        "Visión nocturna en color real con sensor Starlight F1.6, puerto Ethernet opcional y microSD hasta 512 GB.",
      features: [
        "Cobertura motorizada 360° horizontal y 130° vertical con auto-tracking",
        "Detección gratuita de personas, vehículos y mascotas con alarma sonora",
        "Conexión Wi-Fi de doble antena o cable RJ45 con protección IP66",
      ],
      cluster: "camaras-exterior-wifi",
      queryES: "TP-Link Tapo C520WS camara exterior 2K",
      queryUS: "TP-Link Tapo C520WS 2K QHD outdoor pan tilt camera",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "ezviz-h9c-dual",
      badge: "👁️ Doble Lente Sin Puntos Ciegos",
      title: "EZVIZ H9c Dual 3K — Cámara Exterior Doble Lente Panorámica + PTZ",
      subtitle:
        "Una lente fija vigila toda la fachada mientras la inferior motorizada hace zoom y sigue al intruso automáticamente.",
      features: [
        "Doble cámara 3K + 3K sincronizada con seguimiento inteligente enlazado",
        "Compresión H.265 eficiente con soporte microSD hasta 512 GB",
        "Defensa activa con sirena, foco LED disuasorio y carcasa IP65",
      ],
      cluster: "camaras-exterior-wifi",
      queryES: "EZVIZ H9c Dual 3K camara vigilancia exterior",
      queryUS: "EZVIZ H9c Dual 3K outdoor dual lens security camera",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "eufy-floodlight-e340",
      badge: "💡 Foco 2000 lm + Grabación 24/7",
      title: "Eufy Floodlight Cam E340 — Doble Cámara 3K + Focos LED 2000 lm",
      subtitle:
        "Ilumina toda la entrada o garaje mientras graba en continuo 24/7 en microSD o HomeBase 3 sin suscripción.",
      features: [
        "Doble cámara 3K gran angular + 2K teleobjetivo con zoom híbrido 8x",
        "Paneles LED regulables de 2000 lúmenes y cobertura motorizada 360°",
        "Wi-Fi doble banda y grabación continua local hasta 128 GB microSD o 16 TB HomeBase",
      ],
      cluster: "camaras-exterior-wifi",
      queryES: "Eufy Floodlight Cam E340 camara foco exterior",
      queryUS: "eufy Security Floodlight Camera E340 dual lens",
      ctaLabel: "Comprobar precio en Amazon",
    },
  ],
  "camaras-solares-bateria-4g": [
    {
      id: "eufy-solocam-s340",
      badge: "🏆 #1 Solar Sin Centralita",
      title: "Eufy SoloCam S340 — Cámara Solar 3K Doble Lente 360° Sin Cuotas",
      subtitle:
        "Panel solar extraíble de alta eficiencia, 8 GB eMMC integrados y seguimiento panorámico sin pagar nube.",
      features: [
        "Doble lente 3K + 2K con zoom 8x y rotación 360° sin puntos ciegos",
        "Autonomía indefinida con solo 2 horas de sol directo al día",
        "Sin cuotas mensuales y ampliable hasta 16 TB al vincularla con HomeBase 3",
      ],
      cluster: "camaras-solares-bateria-4g",
      queryES: "Eufy SoloCam S340 camara solar exterior",
      queryUS: "eufy Security SoloCam S340 wireless solar camera",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "reolink-argus-4-pro",
      badge: "🌙 4K 180° ColorX Sin Focos",
      title: "Reolink Argus 4 Pro + Panel Solar — 4K Panorámica 180° ColorX",
      subtitle:
        "Visión nocturna en color real sin encender focos visibles, doble lente 180° y Wi-Fi 6 de bajo consumo.",
      features: [
        "Campo de visión ultra ancho 180° en 4K UHD sin distorsión ni puntos muertos",
        "Óptica ColorX F1.0 que ahorra hasta 30% de batería de noche frente a focos LED",
        "MicroSD hasta 128 GB y compatible con Reolink Home Hub sin cuotas",
      ],
      cluster: "camaras-solares-bateria-4g",
      queryES: "Reolink Argus 4 Pro panel solar 4K",
      queryUS: "Reolink Argus 4 Pro 4K 180 degree solar security camera",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "reolink-go-pt-ultra",
      badge: "📡 Sin Wi-Fi · Tarjeta SIM 4G",
      title: "Reolink Go PT Ultra + Panel Solar 6W — Cámara 4K 4G LTE Autónoma",
      subtitle:
        "Pensada para fincas, obras, huertos o casas de campo sin electricidad ni fibra óptica.",
      features: [
        "Funciona con tarjeta Nano SIM 4G LTE + panel solar de 6W IP65 incluido",
        "Grabación 4K 8MP con giro motorizado 355° y detección inteligente IA",
        "Almacenamiento local en microSD (incluye 32 GB, ampliable a 128 GB)",
      ],
      cluster: "camaras-solares-bateria-4g",
      queryES: "Reolink Go PT Ultra camara 4G SIM solar",
      queryUS: "Reolink Go PT Ultra 4K 4G LTE cellular solar security camera",
      ctaLabel: "Comprobar precio en Amazon",
    },
  ],
  "sistemas-poe-grabadores-nvr": [
    {
      id: "reolink-rlk8-810b4",
      badge: "🏆 Kit PoE 4K Más Vendido",
      title: "Reolink RLK8-810B4-A — Kit NVR 8 Canales 2TB + 4 Cámaras PoE 4K",
      subtitle:
        "Sistema plug-and-play cableado para grabación continua 24/7 sin depender del Wi-Fi ni pagar suscripciones.",
      features: [
        "Grabador NVR RLN8-410 con disco duro de 2 TB preinstalado (ampliable hasta 12 TB)",
        "4 cámaras metálicas IP67 4K 8MP alimentadas por un único cable Ethernet PoE",
        "Detección inteligente de personas, vehículos y mascotas + app sin cuotas",
      ],
      cluster: "sistemas-poe-grabadores-nvr",
      queryES: "Reolink RLK8-810B4-A kit camaras PoE 4K NVR",
      queryUS: "Reolink RLK8-810B4-A 4K PoE security camera system NVR",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "reolink-rlc-810a",
      badge: "🎯 Referencia PoE 4K Individual",
      title: "Reolink RLC-810A — Cámara IP PoE 4K 8MP IP67 con H.265",
      subtitle:
        "Carcasa de aluminio resistente, soporte ONVIF/RTSP para NAS y ranura microSD hasta 256 GB.",
      features: [
        "Resolución 4K UHD (3840x2160) a 25 fps con compresión H.265 eficiente",
        "Alimentación PoE IEEE 802.3af y visión nocturna IR de hasta 30 metros",
        "Compatible con NVR Reolink, Synology Surveillance Station y Home Assistant",
      ],
      cluster: "sistemas-poe-grabadores-nvr",
      queryES: "Reolink RLC-810A camara PoE 4K",
      queryUS: "Reolink RLC-810A 4K PoE security camera",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "eufy-homebase-s380",
      badge: "🧠 Centralita Local Hasta 16 TB",
      title: "Eufy HomeBase 3 (S380) — Hub Local BionicMind con Bahía SATA 2.5\"",
      subtitle:
        "Centraliza cámaras y timbres Eufy en almacenamiento cifrado local ampliable con HDD o SSD hasta 16 TB.",
      features: [
        "16 GB integrados + bahía interna SATA 2.5\" sin herramientas (hasta 16 TB)",
        "IA local BionicMind con reconocimiento facial familiar y filtrado de mascotas",
        "Sirena integrada de 100 dB y cifrado militar AES-128 sin cuotas mensuales",
      ],
      cluster: "sistemas-poe-grabadores-nvr",
      queryES: "Eufy HomeBase 3 S380 centralita almacenamiento",
      queryUS: "eufy Security HomeBase S380 HomeBase 3",
      ctaLabel: "Comprobar precio en Amazon",
    },
  ],
  "timbres-video-mirillas": [
    {
      id: "reolink-video-doorbell",
      badge: "🏆 Mejor Timbre Grabación 24/7",
      title: "Reolink Video Doorbell PoE / WiFi — 2K+ 5MP con Chime y MicroSD",
      subtitle:
        "Uno de los pocos videoporteros capaces de grabar en continuo 24/7 en microSD o NVR con pre-grabación de 6 segundos.",
      features: [
        "Sensor 2K+ 5MP ultra nítido con ángulo diagonal de 180° y HDR",
        "Pre-grabación real de 6 segundos antes de la detección de movimiento",
        "Compatible con NVR, NAS RTSP/ONVIF y microSD hasta 256 GB sin cuotas",
      ],
      cluster: "timbres-video-mirillas",
      queryES: "Reolink Video Doorbell WiFi PoE timbre camara",
      queryUS: "Reolink Video Doorbell PoE WiFi 2K+ 5MP",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "eufy-doorbell-e340",
      badge: "📦 Doble Cámara para Paquetes",
      title: "Eufy Video Doorbell E340 — Timbre 2K Doble Lente Sin Suscripción",
      subtitle:
        "Cámara frontal para rostros + cámara inferior dedicada a vigilar paquetes dejados en el felpudo.",
      features: [
        "Resolución 2K Full HD con doble luz LED para visión nocturna a color",
        "Batería extraíble de recarga rápida o conexión cableada a timbre existente",
        "8 GB locales integrados + compatibilidad directa con Eufy HomeBase 3",
      ],
      cluster: "timbres-video-mirillas",
      queryES: "Eufy Video Doorbell E340 timbre doble camara",
      queryUS: "eufy Security Video Doorbell E340 dual camera",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "ezviz-dp2c-cp4",
      badge: "🏢 Top Mirilla Digital para Pisos",
      title: "EZVIZ DP2C / CP4 — Mirilla Digital Wi-Fi con Pantalla Interior 4.3\"",
      subtitle:
        "Sustituye la mirilla óptica tradicional de tu puerta sin perforar la fachada comunitaria.",
      features: [
        "Monitor interior táctil/color de 4.3\" para ver al visitante sin abrir el móvil",
        "Cámara exterior Full HD 155° con detección PIR humana y batería 4600 mAh",
        "Grabación local en tarjeta microSD hasta 256 GB/512 GB dentro del módulo interior",
      ],
      cluster: "timbres-video-mirillas",
      queryES: "EZVIZ DP2C CP4 mirilla digital wifi",
      queryUS: "EZVIZ DP2C smart peephole door viewer camera",
      ctaLabel: "Comprobar precio en Amazon",
    },
  ],
  "discos-duros-videovigilancia": [
    {
      id: "wd-purple-4tb",
      badge: "🏆 Estándar Oro NVR 24/7",
      title: "Western Digital WD Purple (2TB / 4TB / 8TB) — Disco CMR AllFrame 4K",
      subtitle:
        "Diseñado específicamente para escritura continua 24/7 en grabadores NVR y DVR de hasta 64 cámaras HD.",
      features: [
        "Tecnología exclusiva AllFrame 4K que reduce saltos y pérdida de fotogramas",
        "Escritura magnética CMR fiable con carga de trabajo de hasta 180 TB/año",
        "Bajo consumo térmico y vibración reducida para cajas NVR compactas",
      ],
      cluster: "discos-duros-videovigilancia",
      queryES: "WD Purple 4TB disco duro videovigilancia",
      queryUS: "WD Purple 4TB surveillance internal hard drive CMR",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "seagate-skyhawk-4tb",
      badge: "⚡ Silencioso + Firmware ImagePerfect",
      title: "Seagate SkyHawk (2TB / 4TB / 8TB) — HDD 3.5\" para Videovigilancia",
      subtitle:
        "Optimizado con firmware ImagePerfect y servicio Rescue Data Recovery para sistemas NVR domésticos y PyME.",
      features: [
        "Soporta hasta 64 cámaras simultáneas con cero pérdida de frames en H.265",
        "Sensores RV integrados contra vibración en grabadores multipista",
        "Salud monitorizable SkyHawk Health Management en NVRs compatibles",
      ],
      cluster: "discos-duros-videovigilancia",
      queryES: "Seagate SkyHawk 4TB disco duro vigilancia",
      queryUS: "Seagate SkyHawk 4TB surveillance internal hard drive",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "samsung-870-evo-25",
      badge: "🔇 0 dB para Eufy HomeBase 3",
      title: "Samsung 870 EVO SATA 2.5\" (1TB / 2TB / 4TB) — SSD Silencioso",
      subtitle:
        "La ampliación interna más rápida, fresca y 100% silenciosa para la bahía de 2.5\" de Eufy HomeBase 3 (S380).",
      features: [
        "Formato 2.5\" SATA III 7 mm compatible al 100% con HomeBase 3 y mini-NVR",
        "Cero ruido mecánico, menor calor y reproducción instantánea de clips en la app",
        "Alta resistencia TBW (hasta 1200 TBW en 2TB / 2400 TBW en 4TB)",
      ],
      cluster: "discos-duros-videovigilancia",
      queryES: "Samsung 870 EVO 2TB SSD SATA 2.5",
      queryUS: "Samsung 870 EVO 2TB 2.5 inch SATA III internal SSD",
      ctaLabel: "Comprobar precio en Amazon",
    },
  ],
  "tarjetas-microsd-camaras": [
    {
      id: "samsung-pro-endurance",
      badge: "🏆 #1 Durabilidad 24/7",
      title: "Samsung PRO Endurance microSDXC (64GB / 128GB / 256GB) — Hasta 140.160 h",
      subtitle:
        "La tarjeta más fiable en pruebas de reescritura continua 24/7 para cámaras Tapo, Reolink, Xiaomi y EZVIZ.",
      features: [
        "Hasta 140.160 horas de grabación continua (versión 256 GB) con NAND empresarial",
        "Clase 10 / U3 / V30 lista para flujo 2K y 4K sin cortes ni corrupción",
        "Resistencia certificada a agua, temperatura extrema (-25 °C a 85 °C) e imanes",
      ],
      cluster: "tarjetas-microsd-camaras",
      queryES: "Samsung PRO Endurance 128GB 256GB microSD",
      queryUS: "Samsung PRO Endurance 128GB 256GB microSDXC card",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "sandisk-max-endurance",
      badge: "🛡️ Garantía Extrema 15 Años",
      title: "SanDisk MAX Endurance microSDXC (64GB / 128GB / 256GB)",
      subtitle:
        "Diseñada para cámaras de vigilancia exterior y dashcams con escritura intensiva día y noche.",
      features: [
        "Hasta 120.000 horas de grabación continua en el modelo de 256 GB",
        "Velocidades V30 / U3 (hasta 100 MB/s lectura y 40 MB/s escritura)",
        "A prueba de golpes, agua, humedad y cambios térmicos en exteriores",
      ],
      cluster: "tarjetas-microsd-camaras",
      queryES: "SanDisk MAX Endurance 128GB 256GB microSD",
      queryUS: "SanDisk MAX Endurance 128GB 256GB microSDXC card",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "sandisk-high-endurance",
      badge: "💰 Mejor Calidad-Precio",
      title: "SanDisk High Endurance microSDXC (64GB / 128GB / 256GB)",
      subtitle:
        "El equilibrio perfecto en coste por GB para cámaras Wi-Fi domésticas que graban por eventos o continuo.",
      features: [
        "Hasta 20.000 horas de grabación Full HD/2K (versión 256 GB) con adaptador SD",
        "Clasificación V30 / U3 ideal para Tapo C210, C225, C520WS y EZVIZ H8c",
        "Evita el bloqueo prematuro de solo lectura típico de tarjetas estándar",
      ],
      cluster: "tarjetas-microsd-camaras",
      queryES: "SanDisk High Endurance 128GB 256GB microSD",
      queryUS: "SanDisk High Endurance 128GB 256GB microSDXC card",
      ctaLabel: "Comprobar precio en Amazon",
    },
  ],
  "energia-poe-accesorios": [
    {
      id: "tplink-tl-sg1005p",
      badge: "🔌 Top Switch PoE+ Fanless",
      title: "TP-Link TL-SG1005P — Switch Gigabit 5 Puertos con 4 PoE+ (65W)",
      subtitle:
        "Alimenta hasta 4 cámaras IP PoE 4K con un solo cable Ethernet y cero ruido de ventiladores.",
      features: [
        "4 puertos PoE+ 802.3af/at (hasta 30W por puerto, presupuesto total 65W)",
        "Carcasa metálica compacta sin ventilador y recuperación automática PoE",
        "Plug & Play con priorización QoS para tráfico de vídeo sin microcortes",
      ],
      cluster: "energia-poe-accesorios",
      queryES: "TP-Link TL-SG1005P switch PoE camaras",
      queryUS: "TP-Link TL-SG1005P 5 port gigabit PoE switch 65W",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "marsriva-kp3-miniups",
      badge: "🔋 Router + Cámaras Sin Luz",
      title: "Marsriva KP3 / Mini UPS DC 12V-9V-5V — Respaldo para Router y Cámaras",
      subtitle:
        "Mantiene el router Wi-Fi y tus cámaras domésticas grabando y enviando alertas durante 4 a 8 horas en apagones.",
      features: [
        "Salidas simultáneas DC 12V / 9V / 5V + PoE pasivo sin pérdida de inversor",
        "Conmutación instantánea 0 ms al irse la luz para no reiniciar la cámara",
        "Tamaño compacto y silencioso ideal junto al router o estantería",
      ],
      cluster: "energia-poe-accesorios",
      queryES: "Mini UPS 12V router camaras seguridad Marsriva",
      queryUS: "Mini UPS battery backup 12V router security camera",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "apc-back-ups-bx750mi",
      badge: "🛡️ Protección NVR + Discos HDD",
      title: "APC Back-UPS BX750MI / Salicru SPS One — SAI Interactivo con AVR",
      subtitle:
        "Imprescindible para que un apagón no corrompa el disco WD Purple ni apague tu grabador NVR PoE.",
      features: [
        "Regulación automática de voltaje (AVR) contra picos y bajadas de tensión",
        "Respalda simultáneamente grabador NVR, switch PoE y router de fibra",
        "Tomas protegidas con batería y alarmas audibles configurables",
      ],
      cluster: "energia-poe-accesorios",
      queryES: "APC Back-UPS BX750MI SAI proteccion NVR",
      queryUS: "APC Back-UPS 750VA battery backup surge protector NVR",
      ctaLabel: "Comprobar precio en Amazon",
    },
  ],
};
