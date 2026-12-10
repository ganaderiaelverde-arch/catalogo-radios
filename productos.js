const CONFIG = {
  telefonoWhatsApp: "573000000000", // Cambia esto por tu número con código de país (sin + ni espacios)
  nombreCatalogo: "Catálogo de Radios"
};

const PRODUCTOS = [
  {
    id: 1,
    nombre: "Acoplador de Antena MFJ-945E Mobile Tuner (HF + 6m)",
    precio: "$380.000",
    descripcion: "Acoplador de antena manual compacto marca MFJ Enterprises (Starkville, MS, EE. UU.), modelo MFJ-945E. Ideal para estaciones móviles, portátiles o de base en radioafición.\n\n• Cobertura de frecuencia: 1.8 MHz a 60 MHz (bandas HF de 160m a 10m + 6 metros y bandas WARC).\n• Potencia máxima: hasta 300 W PEP.\n• Medidor de agujas cruzadas (Cross-Needle) que muestra simultáneamente potencia directa (Forward), reflejada (Reflected) y ROE (SWR) en rangos de 300/60 W y 30/6 W.\n• Iluminación de medidor con entrada de 12V DC e interruptor frontal ON/OFF.\n• Interruptor Bypass (TUNE/BPS) para usar el medidor sin acoplar.\n• Selector de inductancia de 12 posiciones (A–L) y controles independientes de Transmisor y Antena.\n• Conectores traseros SO-239 (Transmitter / Antenna) y bornera de tierra física (GND).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=MFJ-945E+Mobile+Tuner",
    imagenes: [
      "fotos/01-mfj-945e/01-frente.jpg",
      "fotos/01-mfj-945e/02-trasera.jpg"
    ]
  },
  {
    id: 2,
    nombre: "Analizador de Antenas y Cables RigExpert AA-35 ZOOM",
    precio: "$850.000",
    descripcion: "Analizador gráfico portátil de antenas y cables coaxiales marca RigExpert (fabricado en Ucrania), modelo AA-35 ZOOM. Incluye estuche protector negro con correa y aún conserva la lámina protectora en la pantalla.\n\n• Rango de frecuencia: 60 kHz a 35 MHz (resolución de 1 Hz), ideal para todas las bandas HF.\n• Pantalla TFT a color (320×240) con función ZOOM para inspeccionar gráficas en detalle.\n• Mediciones: ROE (SWR), pérdida de retorno (Return Loss), resistencia (R), reactancia (X), impedancia (Z), ángulo de fase y modo Multi-SWR.\n• Sistemas soportados: 25, 50, 75 y 100 ohmios.\n• Herramientas para análisis de cables coaxiales (pérdidas, stubs) y memoria interna para guardar hasta 10 mediciones.\n• Conexión USB para PC (software AntScope y actualizaciones de firmware).\n• Alimentación: 2 pilas AA o vía puerto USB. Conector superior SO-239 (UHF).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=RigExpert+AA-35+ZOOM",
    imagenes: [
      "fotos/02-rigexpert-aa35-zoom/01-frente.jpg",
      "fotos/02-rigexpert-aa35-zoom/02-trasera.jpg",
      "fotos/02-rigexpert-aa35-zoom/03-estuche.jpg"
    ]
  },
  {
    id: 3,
    nombre: "Fuente de Poder TekPower TP30SWII (13.8V / 30A)",
    precio: "$360.000",
    descripcion: "Fuente de alimentación regulada conmutada (Switching Power Supply) marca TekPower, modelo TP30SWII, diseñada especialmente para equipos de radioafición HF/VHF/UHF y comunicaciones.\n\n• Salida de voltaje: 13.8V DC fija o ajustable de 9V a 15V DC (con selector trasero 13.8V / ADJUST y perilla frontal).\n• Corriente máxima: 30 Amperios en bornes principales traseros de alta capacidad.\n• Control Noise Offset: perilla frontal para desplazar y eliminar el ruido de conmutación (RF) en bandas de radio.\n• Medidor analógico frontal iluminado con selector de Voltios (0–16V) y Amperios (0–32A).\n• Salidas frontales auxiliares: toma tipo encendedor de cigarrillos (máx. 10A) y terminales rápidos de presión (máx. 3A).\n• Entrada AC: 110V / 60Hz (conector IEC estándar con portafusible F8A 250V) y ventilador trasero de refrigeración.\n• Protecciones contra cortocircuito, sobrecarga y sobrecalentamiento.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=TekPower+TP30SWII+Power+Supply",
    imagenes: [
      "fotos/03-tekpower-tp30swii/01-frente.jpg",
      "fotos/03-tekpower-tp30swii/02-trasera.jpg"
    ]
  },
  {
    id: 4,
    nombre: "Amplificador Lineal Xiegu XPA125B (100W HF + 6m con ATU) — Nuevo",
    precio: "$2.750.000",
    descripcion: "Amplificador lineal de potencia de estado sólido marca Xiegu, modelo XPA125B, con acoplador automático de antenas (ATU) integrado. Equipo NUEVO, disponible para entrega inmediata en Colombia (sin demoras ni sobrecostos de importación). Ideal para radios QRP como Xiegu G90, X6100, X5105, Icom IC-705 o Yaesu FT-817/818.\n\n• Estado: Nuevo (lote QC PASS 2023.08).\n• Cobertura de frecuencia: 1.8 MHz a 54 MHz (todas las bandas HF + 6 metros).\n• Potencia de salida: hasta 100 W en HF (≥110 W típicos) y ~90 W en 6 metros.\n• Potencia de excitación (RF Input): máximo 5 W (perfecto para equipos QRP).\n• Acoplador automático (ATU) integrado para bandas HF (1.8 – 30 MHz), rango de impedancia de 14 Ω a 500 Ω.\n• Pantalla LCD frontal que muestra potencia de salida, ROE (SWR), voltaje, corriente, banda y estado del PA/ATU.\n• Alimentación: 12V – 14.5V DC (conector trasero Anderson Powerpole, consumo máx. ~30A en transmisión).\n• Conectores traseros: SO-239 (ANT y TRX), puerto ACC, puerto COMM (3.5 mm) y bornera de tierra (GND).\n• Protecciones integradas contra alta ROE, sobrevoltaje, sobrecorriente y sobretemperatura.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Xiegu+XPA125B+Amplifier",
    imagenes: [
      "fotos/04-xiegu-xpa125b/01-frente.jpg",
      "fotos/04-xiegu-xpa125b/02-trasera.jpg",
      "fotos/04-xiegu-xpa125b/03-etiqueta.jpg",
      "fotos/04-xiegu-xpa125b/04-lateral.jpg",
      "fotos/04-xiegu-xpa125b/05-superior.jpg"
    ]
  },
  {
    id: 5,
    nombre: "Transceptor SDR Portátil Xiegu X6100 (HF / 50 MHz) — Nuevo en Caja",
    precio: "$2.750.000",
    descripcion: "Transceptor QRP portátil SDR todo modo marca Xiegu, modelo X6100. Equipo NUEVO en su caja original con lámina protectora de fábrica en la pantalla, micrófono de mano sellado, cables y tarjeta de garantía. Disponible para entrega inmediata en Colombia (sin esperas ni sobrecostos de importación). Además hace pareja directa con el amplificador Xiegu XPA125B.\n\n• Cobertura de recepción: 0.5 MHz a 30 MHz y 50 MHz a 54 MHz (cobertura general + 6 metros).\n• Transmisión en todas las bandas de radioafición HF (160m a 10m) y 6 metros (50–54 MHz).\n• Modos de operación: SSB, CW, AM, FM y modos digitales (FT8, JS8Call, etc.) mediante tarjeta de sonido USB integrada.\n• Potencia de salida: hasta 10 W PEP con fuente externa (9–15V DC) y 5 W con su batería interna recargable de litio (3000 mAh).\n• Pantalla LCD a color de 4 pulgadas (800×480) con espectro y cascada (waterfall) en tiempo real.\n• Acoplador automático de antenas (ATU) integrado, escáner de ROE (SWR), micrófono/parlante integrados y conectividad Bluetooth/Wi-Fi.\n• Conectividad completa: BNC para antena, salida I/Q, 2 puertos USB-C (DEV y HOST), ranura microSD, RJ45 para micrófono, ACC, KEY y S/P.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Xiegu+X6100+Transceiver",
    imagenes: [
      "fotos/05-xiegu-x6100/01-frente.jpg",
      "fotos/05-xiegu-x6100/02-caja-abierta.jpg",
      "fotos/05-xiegu-x6100/03-lateral-izq.jpg",
      "fotos/05-xiegu-x6100/04-lateral-der.jpg",
      "fotos/05-xiegu-x6100/05-caja-frente.jpg",
      "fotos/05-xiegu-x6100/06-caja-tapa.jpg"
    ]
  }
];
