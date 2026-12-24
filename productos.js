const CONFIG = {
  telefonoWhatsApp: "573124981069", // Número con código de país (sin + ni espacios)
  nombreCatalogo: "Catálogo de Radios"
};

const PRODUCTOS = [
  {
    id: 1,
    nombre: "Acoplador de Antena MFJ-945E Mobile Tuner (HF + 6m)",
    precio: "$300.000",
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
    precio: "$320.000",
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
    precio: "$2.200.000",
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
    precio: "$2.200.000",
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
  },
  {
    id: 6,
    nombre: "Radio CB Vintage Royce Modelo 1-648 (40 Canales, 1977 — Made in Japan)",
    precio: "$100.000",
    descripcion: "Transceptor clásico de Banda Ciudadana (CB / 11 metros) marca Royce Electronics Corporation, modelo 1-648, fabricado en Japón en enero de 1977 (justo al inicio de la era de los 40 canales). Excelente pieza vintage para uso móvil o colección.\n\n• Cobertura: 40 canales en modo AM (26.965 MHz a 27.405 MHz) con sintetizador PLL.\n• Potencia de salida: 4 W RF (AM).\n• Estética clásica de los años 70 con bisel cromado, dial giratorio de 40 canales (canal 9 de emergencia resaltado) y medidor analógico redondo de potencia de transmisión / señal.\n• Controles frontales: Volumen (con encendido), Squelch, selector PA / CB y conector de micrófono de 4 pines.\n• Conexiones traseras: conector coaxial SO-239 para antena (ANT), salidas de 3.5 mm para parlante externo (EXT SP) y megafonía (PA SP), y entrada de alimentación 13.8V DC con conector trasero.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Royce+1-648+CB+Radio",
    imagenes: [
      "fotos/06-royce-1-648/01-frente.jpg",
      "fotos/06-royce-1-648/02-trasera.jpg"
    ]
  },
  {
    id: 7,
    nombre: "Acoplador de Antena Loop QRP MFJ-9232 QRPocket",
    precio: "$180.000",
    descripcion: "Acoplador de bolsillo para antena magnética de lazo (Loop Tuner) marca MFJ Enterprises, modelo MFJ-9232 QRPocket. Ideal para operación portátil QRP (POTA/SOTA), balcones, hoteles o espacios reducidos, compatible directamente con equipos QRP como Xiegu X6100, Icom IC-705 o Yaesu FT-817/818.\n\n• Cobertura de frecuencia: bandas HF de 40 metros a 10 metros (7 MHz a 30 MHz) usando un simple cable flexible como antena loop.\n• Potencia máxima: hasta 25 W PEP.\n• Controles frontales: doble capacitor variable con perillas graduadas (0–10) para sintonía fina (Tuning) y acoplamiento (Matching).\n• Conexiones: conector BNC hembra para el transmisor y dos terminales con tuercas mariposa para sujetar el cable de la antena loop.\n• No requiere alimentación externa ni sistema de tierra/radiales.\n• Tamaño ultracompacto de bolsillo (aprox. 5.7 × 10.2 × 5.7 cm).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=MFJ-9232+QRPocket+Loop+Tuner",
    imagenes: [
      "fotos/07-mfj-9232/01-frente.jpg"
    ]
  },
  {
    id: 8,
    nombre: "Analizador Vectorial de Redes mRS miniVNA (0.1 – 180 MHz)",
    precio: "$250.000",
    descripcion: "Analizador vectorial de redes (VNA) y antenas portátil marca mRS (mini Radio Solutions), modelo miniVNA clásico en chasis metálico azul con conectores BNC.\n\n• Rango de frecuencia: 0.1 MHz a 180 MHz (cubre todas las bandas HF, 6 metros y 2 metros VHF).\n• Medición de 2 puertos: puerto DUT (reflexión S11 para antenas, impedancia, ROE/SWR y pérdida de retorno) y puerto DET (transmisión S21 para filtros, atenuadores, cables y amplificadores).\n• Parámetros medidos: ROE (SWR), Return Loss, impedancia compleja (Z, R, X), fase, longitud de cable y carta de Smith.\n• También funciona como generador de señales RF DDS.\n• Conexión y alimentación por USB directamente desde el PC (compatible con el software vna/J para Windows, Linux y macOS).\n• Conectores robustos tipo BNC hembra en ambos puertos (DUT y DET).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=mRS+miniVNA+analyzer",
    imagenes: [
      "fotos/08-mrs-minivna/01-frente.jpg"
    ]
  },
  {
    id: 9,
    nombre: "Receptor Escáner Sony WaveHawk ICF-SC1PC (25 – 1300 MHz) — Nuevo en Caja",
    precio: "$400.000",
    descripcion: "Receptor escáner portátil de banda ancha marca Sony, serie WaveHawk modelo ICF-SC1PC (versión especial con control por PC). Pieza de colección descontinuada por Sony, en estado NUEVO sin uso (New Old Stock) con su caja original.\n\n• Cobertura de frecuencia: 25 MHz a 1300 MHz continua (excluyendo banda celular analógica), ideal para aviación (VHF/UHF Air), banda marina, radioaficionados, meteorología (WX), FM comercial y servicios analógicos.\n• Modos de recepción: AM, FM angosta (FM-N) y FM ancha (FM-W).\n• Memoria: 300 canales + sistema de Memoria Inteligente (almacena automáticamente frecuencias activas).\n• Acceso directo por teclas a servicios: WX, Police, Fire/EMG, Marine, Air (VHF/UHF), FM y TV.\n• Control por PC (puerto serial bidireccional con software original en CD-ROM).\n• Pantalla LCD retroiluminada, bloqueo de teclado, prioridad de canal y conector superior BNC para antena.\n• Alimentación: 4 pilas AA o adaptador externo 6V DC.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Sony+ICF-SC1PC+WaveHawk",
    imagenes: [
      "fotos/09-sony-wavehawk-icf-sc1pc/01-frente.jpg",
      "fotos/09-sony-wavehawk-icf-sc1pc/02-caja.jpg"
    ]
  },
  {
    id: 10,
    nombre: "Radio Portátil Doble Banda Greaval UV-5R (VHF / UHF)",
    precio: "$60.000",
    descripcion: "Radio portátil (handy) doble banda VHF/UHF marca Greaval, modelo UV-5R (plataforma Baofeng UV-5R con carcasa reforzada con tornillería frontal). Ideal para radioaficionados, fincas, vigilancia, excursiones y emergencias.\n\n• Frecuencias doble banda: VHF 136–174 MHz y UHF 400–520 MHz, más receptor de radio FM comercial (65–108 MHz).\n• Memoria: hasta 128 canales programables (manualmente desde teclado o por PC con software CHIRP).\n• Doble escucha (Dual Watch) y pantalla con doble lectura de frecuencia (A/B).\n• Funciones: tonos subaudibles CTCSS/DCS, función VOX (manos libres), escáner de frecuencias, bloqueo de teclado y linterna LED superior.\n• Incluye antena flexible doble banda.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Greaval+UV-5R+dual+band+radio",
    imagenes: [
      "fotos/10-greaval-uv-5r/01-frente.jpg"
    ]
  },
  {
    id: 11,
    nombre: "Interfaz Protectora de Amplificador Ameritron ARB-704",
    precio: "$240.000",
    vendido: true,
    descripcion: "Interfaz electrónica de aislamiento / buffer de conmutación (Amp-to-Transceiver Interface) marca Ameritron (Starkville, MS, EE. UU.), modelo ARB-704. Protege el circuito PTT de transceptores modernos contra altos voltajes, corrientes o polaridades negativas provenientes de amplificadores lineales.\n\n• Manejo de salida de estado sólido: hasta 200 V y 300 mA sin relés mecánicos ni desgaste.\n• Compatible con operación rápida QSK (full break-in) en CW.\n• Corriente de disparo ultrabaja (<1 mA), completamente segura para radios modernos Icom, Yaesu, Kenwood, Elecraft y otros.\n• Indicador LED frontal de transmisión (XMIT).\n• Conexiones traseras: conectores RCA para Amp, ALC y Radio, puerto Multi-Port (DIN para cables plug-and-play) y entrada Power 12V DC (rango 9–18V DC).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Ameritron+ARB-704+Interface",
    imagenes: [
      "fotos/11-ameritron-arb-704/01-frente.jpg",
      "fotos/11-ameritron-arb-704/02-trasera.jpg"
    ]
  },
  {
    id: 12,
    nombre: "Acoplador Automático de Antena MFJ-929 IntelliTuner (200W HF)",
    precio: "$550.000",
    descripcion: "Acoplador automático de antenas de alto rango marca MFJ Enterprises (Starkville, MS, EE. UU.), modelo MFJ-929 IntelliTuner. Muy apreciado por su velocidad de sintonía, pantalla LCD digital y conmutador integrado para 2 antenas.\n\n• Potencia máxima: 200 W PEP en SSB y CW.\n• Cobertura de frecuencia: 1.8 MHz a 30 MHz (todas las bandas HF continuas).\n• Rango de acoplamiento: 6 a 1600 ohmios (hasta ROE 32:1).\n• Memoria InstantRecall: 20.000 memorias no volátiles para sintonización instantánea por frecuencia y antena.\n• Pantalla LCD retroiluminada con medidor digital de ROE (SWR) y potencia (0–200 W) más botones frontales de ajuste fino (L-UP/DN, C-UP/DN, TUNE, MODE, ANT).\n• Conexiones traseras: 3 conectores SO-239 (Transmitter, Antenna 1 y Antenna 2), borne rojo para antena de hilo largo (WIRE), bornera de tierra (GROUND), puerto Radio Interface (compatible con Icom, Yaesu, Kenwood y Alinco mediante cable opcional) y entrada de alimentación 12V DC (850 mA).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=MFJ-929+IntelliTuner",
    imagenes: [
      "fotos/12-mfj-929/01-frente.jpg",
      "fotos/12-mfj-929/02-trasera.jpg"
    ]
  },
  {
    id: 13,
    nombre: "Medidor de ROE y Potencia Daiwa CN-901 HP (1.8 – 200 MHz / 2kW)",
    precio: "$400.000",
    descripcion: "Medidor profesional de agujas cruzadas (Cross-Needle) de ROE (SWR) y potencia RF marca Daiwa (Japón), modelo CN-901 HP Type. Referente de precisión en estaciones base de radioafición con protectores laterales de goma.\n\n• Cobertura de frecuencia: 1.8 MHz a 200 MHz (todas las bandas HF, 6 metros y 2 metros VHF).\n• 3 escalas seleccionables de potencia: 20 W, 200 W y 2.000 W (2 kW).\n• Selector de lectura AVG (promedio) y PEP (potencia pico envolvente, ideal para mediciones reales en SSB).\n• Gran pantalla analógica de agujas cruzadas que muestra simultáneamente potencia directa (Forward), reflejada (Reflected) y ROE (SWR) sin necesidad de calibrar.\n• Iluminación interna del medidor y circuito PEP alimentados a 13.8V DC.\n• Conectores coaxiales traseros SO-239 (50 ohmios). Sello holográfico de autenticidad Daiwa.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Daiwa+CN-901HP+SWR+Meter",
    imagenes: [
      "fotos/13-daiwa-cn-901hp/01-frente.jpg"
    ]
  },
  {
    id: 14,
    nombre: "Osciloscopio Digital Portátil + Multímetro Allsun EM125 (25 MHz) — Nuevo",
    precio: "$300.000",
    descripcion: "Instrumento portátil 2 en 1 marca Allsun, modelo EM125: osciloscopio digital de almacenamiento (25 MHz) y multímetro digital de 6000 cuentas. Equipo NUEVO con lámina protectora en la pantalla, estuche acolchado con cremallera, manual de usuario y sonda BNC 1x/10x sellada en su bolsa original.\n\n• Osciloscopio: 1 canal, ancho de banda de 25 MHz, muestreo en tiempo real de 100 MSa/s, acoplamiento AC/DC, función AUTO y RUN/HOLD.\n• Multímetro digital (6000 cuentas): voltaje DC/AC hasta 600 V, resistencia hasta 60 MΩ, capacitancia hasta 6 mF, prueba de diodos y continuidad con zumbador.\n• Pantalla LCD retroiluminada (128×64) y batería interna recargable de litio (3.7V, ~10 horas de autonomía).\n• Incluye estuche protector doble compartimento, manual y sonda BNC de osciloscopio sellada con pinza de tierra y accesorios.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Allsun+EM125+Handheld+Oscilloscope",
    imagenes: [
      "fotos/14-allsun-em125/01-estuche-frente.jpg",
      "fotos/14-allsun-em125/02-sonda-accesorios.jpg"
    ]
  },
  {
    id: 15,
    nombre: "Acoplador Automático Ultracompacto Elecraft T1 (HF – 6m, 20W QRP)",
    precio: "$800.000",
    descripcion: "Uno de los acopladores automáticos de antena más compactos y legendarios del mundo para operación QRP/portátil (POTA/SOTA), fabricado en EE. UU. por Elecraft. Ideal para Yaesu FT-817/818, Icom IC-705, Elecraft KX2/KX3 o cualquier radio QRP.\n\n• Cobertura de frecuencia: 1.8 MHz a 54 MHz (todas las bandas HF de 160m a 10m + 6 metros).\n• Potencia máxima: hasta 20 W (CW/SSB) y 10 W en modos continuos (AM/FM/Digitales); dispara sintonía desde tan solo 0.5 W.\n• Red de acoplamiento en L con 7 inductores y 7 capacitores (relés biestables de consumo cero una vez sintonizado) + memoria EEPROM por banda.\n• Indicadores LED de potencia (1 / 5 / 10 W) y ROE (1:1 / 2:1 / 3:1), botón TUNE/PWR, BYP/INFO y guía rápida impresa en el panel.\n• Alimentación: batería interna de 9V con apagado automático (ultra bajo consumo).\n• Conectores superiores: BNC para Antena (ANT), BNC para Transceptor (XCVR) y bornera de latón para tierra (GND).\n• Tamaño de bolsillo (~11.2 × 6.3 × 2.3 cm, ~140 g).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Elecraft+T1+Automatic+Antenna+Tuner",
    imagenes: [
      "fotos/15-elecraft-t1/01-frente.jpg"
    ]
  },
  {
    id: 16,
    nombre: "Transceptor HF SSB SGC SG-2000 (150W PEP — Made in USA)",
    precio: "$1.000.000",
    descripcion: "Transceptor HF SSB sintetizado de grado comercial, marino y radioafición de trabajo pesado, fabricado en EE. UU. por SGC (Bellevue, WA), modelo SG-2000 (Serial 75652233). Reconocido mundialmente por su construcción robusta y diseño con cabezal de control desmontable/remoto.\n\n• Cobertura de frecuencia: 1.6 MHz a 30 MHz en transmisión (recepción continua desde 0.5 a 30 MHz).\n• Potencia de salida: 150 W PEP de alto rendimiento.\n• Modos de operación: SSB (USB/LSB), CW y AM (A3A/A3H/A3J), con botón dedicado de emergencia marítima (2182 kHz).\n• Memorias: 644 canales ITU preprogramados + 100 canales programables por el usuario con bancos de escaneo.\n• Cabezal de control frontal desmontable con pantalla LCD amplia, teclado de acceso directo, parlante integrado y conector de micrófono de 4 pines.\n• Unidad RF trasera con puertos COUPLER (para acopladores automáticos SGC Smartuner), AUX IN/OUT, doble puerto REMOTE (hasta 2 cabezales), EXT SPK, interfaz serial/módem, conector coaxial SO-239 (50 Ω), bornera RF GND y regleta de alimentación 13.6V DC (35A máx., fusibles internos).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=SGC+SG-2000+HF+SSB+Transceiver",
    imagenes: [
      "fotos/16-sgc-sg-2000/01-frente-cabezal.jpg",
      "fotos/16-sgc-sg-2000/02-trasera-unidad.jpg",
      "fotos/16-sgc-sg-2000/03-cabezal-interior.jpg"
    ]
  },
  {
    id: 17,
    nombre: "Fuente de Poder Regulada 13.8V / 25A para Estación de Radio",
    precio: "$250.000",
    descripcion: "Fuente de alimentación regulada de 25 Amperios en gabinete metálico robusto con acabado texturizado blanco/crema, ideal para alimentar radios base y móviles HF, VHF y UHF sin interferencias.\n\n• Capacidad de corriente: 25 A (salida nominal 13.8V DC).\n• Panel frontal limpio con interruptor de encendido iluminado (ON/OFF), indicador LED de protección por sobrecarga (OVERLOAD) y bornes de salida frontal rojo (+) y negro (−) tipo banana/rosca.\n• Construcción metálica resistente con patas de apoyo en goma, lista para uso continuo en estación base o taller.",
    linkReferencia: "",
    imagenes: [
      "fotos/17-fuente-lineal-25a/01-frente.jpg"
    ]
  },
  {
    id: 18,
    nombre: "Fuente de Poder Digital Conmutada DWC30WIN (13.8V / 30A)",
    precio: "$300.000",
    descripcion: "Fuente de alimentación conmutada compacta y liviana con pantalla digital, modelo DWC30WIN (reconocida plataforma comercializada también bajo marcas como Wouxun, TYT y QYT). Diseñada especialmente para radios base/móviles HF, VHF y UHF.\n\n• Salida de voltaje: 13.8V DC fija o ajustable de 9V a 15V DC mediante selector frontal (13.8V / ADJ VOLTAGE) y perilla VOLTAGE ADJUST.\n• Capacidad de corriente: 30 A pico / 20 A continuos, con bajo rizado (<80 mVp-p) para operación limpia en radio.\n• Pantalla digital LCD frontal retroiluminada con lectura simultánea de voltaje (V) y corriente (A).\n• Salidas frontales auxiliares (OUT + / OUT − tipo banana) + bornes traseros de alta capacidad (OUT 13.8V MAX 30A).\n• Entrada AC 110V / 60Hz (conector IEC estándar con fusible F5A), ventilador trasero con rejilla protectora y protecciones contra cortocircuito y sobrecorriente.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=DWC30WIN+30A+Power+Supply",
    imagenes: [
      "fotos/18-dwc30win/01-frente.jpg",
      "fotos/18-dwc30win/02-trasera.jpg"
    ]
  },
  {
    id: 19,
    nombre: "Amplificador Lineal Móvil HYS TC-300 (HF / 10m / 11m CB)",
    precio: "$300.000",
    descripcion: "Amplificador lineal compacto de estado sólido marca HYS, modelo TC-300, con disipador de aluminio anodizado en rojo. Ideal para radios CB (11 metros), banda de 10 metros y HF móvil o de base.\n\n• Cobertura de frecuencia: 3 a 30 MHz (optimizado para 20–30 MHz / 10m y 11m CB).\n• Potencia de salida: ~150 W en AM/FM y hasta 200–300 W PEP en SSB/CW.\n• Potencia de entrada (Drive): 1–5 W en AM/FM y 2–10 W en SSB.\n• Controles frontales: interruptores iluminados ON/OFF, selector de potencia HI/LO y selector de modo SSB/AM.\n• Alimentación: 12–14V DC (consumo máx. ~21–30 A) con cableado, portafusibles en línea y medidor/sensor digital de corriente y voltaje instalado.\n• Conectores coaxiales traseros estándar SO-239.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=HYS+TC-300+Linear+Amplifier",
    imagenes: [
      "fotos/19-hys-tc-300/01-frente.jpg",
      "fotos/19-hys-tc-300/02-superior-cables.jpg"
    ]
  },
  {
    id: 20,
    nombre: "Antena HF Motorizada Tarheel (Screwdriver 80m – 10m) — Made in USA",
    precio: "$650.000",
    descripcion: "Antena móvil/base motorizada tipo Screwdriver marca Tarheel Antennas (fabricada en EE. UU.), reconocida a nivel mundial por su alta eficiencia y construcción de grado comercial en aluminio CNC y acero inoxidable.\n\n• Sintonización motorizada continua en bandas HF (80m a 10m / 3.5 a 30 MHz) mediante motor interno de 12V DC (con cableado de control y sensor de vueltas para controladores automáticos).\n• Bobina de carga de alto Q protegida por cilindro transparente en policarbonato Lexan resistente a la intemperie.\n• Incluye látigo de acero inoxidable con desconector rápido superior (Quick Disconnect) para desmontar fácilmente.\n• Incluye soporte metálico de montaje de trabajo pesado (estilo MT-1 para vehículo, parachoques o mástil).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Tarheel+Motorized+HF+Antenna",
    imagenes: [
      "fotos/20-tarheel-antena-hf/01-detalle-bobina.jpg",
      "fotos/20-tarheel-antena-hf/02-completa-latigo.jpg"
    ]
  },
  {
    id: 21,
    nombre: "Transceptor HF Clásico a Tubos R.L. Drake TR-4Cw / RIT (300W PEP — USA)",
    precio: "$450.000",
    descripcion: "Icónico transceptor HF clásico estadounidense fabricado por R.L. Drake Co. (Miamisburg, Ohio), versión tope de gama y más coleccionable de la serie: TR-4Cw con RIT (sintonía incremental de receptor), filtro CW de 500 Hz y supresor de ruidos NB integrados.\n\n• Bandas de operación: 80m, 40m, 20m, 15m y 10m (HF).\n• Modos: SSB (USB/LSB), CW y AM.\n• Potencia de entrada/salida de etapa final a tubos (6JB6): hasta ~300 W PEP en SSB y ~260 W en CW/AM.\n• Selectividad profesional: filtro de cristal de 2.1 kHz para SSB y filtro estrecho de 500 Hz para CW.\n• Oscilador PTO de alta estabilidad con dial mecánico clásico Drake (resolución de 1 kHz), control RIT frontal e interruptor NB (Noise Blanker).\n• Panel lateral con jacks para audífonos (PHONES), micrófono (MIC), manipulador CW (KEY) y ajustes VOX / ANTI-VOX / ZERO.\n• Requiere fuente externa compatible (como Drake AC-4 o DC-4). Excelente estado estético para colección o estación vintage.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Drake+TR-4Cw+RIT+Transceiver",
    imagenes: [
      "fotos/21-drake-tr-4cw-rit/01-frente.jpg",
      "fotos/21-drake-tr-4cw-rit/02-lateral-tubos.jpg"
    ]
  },
  {
    id: 22,
    nombre: "Parlante Amplificado con Filtro DSP West Mountain Radio CLRspkr",
    precio: "$250.000",
    descripcion: "Parlante de comunicaciones amplificado con procesamiento digital adaptativo de audio (ClearSpeech® DSP), marca West Mountain Radio (EE. UU.), modelo CLRspkr. Elimina drásticamente la estática de banda, ruido de fondo, zumbidos y heterodinos en cualquier radio HF, VHF, UHF o CB.\n\n• Filtro DSP ClearSpeech adaptativo con control frontal (OFF hasta MAX / hasta ~18 dB de reducción de ruido), ideal tanto para voz (SSB/AM/FM) como para telegrafía (CW).\n• Amplificador de audio integrado (7.5–10 W) con parlante de comunicaciones de 4 pulgadas para voz clara y potente.\n• Panel frontal con indicador LED de saturación (CLIP), LED de encendido (POWER), perilla de nivel DSP y salida frontal de 3.5 mm para audífonos.\n• Alimentación a 12V DC e incluye soporte metálico de montaje (bracket) y sus cables de audio y corriente.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=West+Mountain+Radio+CLRspkr",
    imagenes: [
      "fotos/22-west-mountain-clrspkr/01-frente.jpg"
    ]
  },
  {
    id: 23,
    nombre: "Amplificador Digital de Audio Kinter K3118 (2×20W Estéreo) — Nuevo en Caja",
    precio: "$140.000",
    descripcion: "Mini amplificador estéreo digital Clase D marca Kinter (KinterUSA), modelo K3118, equipado con chip Texas Instruments TPA3118. Equipo NUEVO en su caja original con espuma protectora y fuente de poder 12V DC incluida. Excelente para parlantes de estación de radio, escritorio, taller o audio doméstico.\n\n• Potencia de salida: 2 canales de hasta 20 W (chip Texas Instruments TPA3118 Clase D de alta eficiencia y bajísima distorsión <0.1%).\n• Respuesta de frecuencia: 20 Hz – 22 kHz (impedancia de parlantes de 4 a 8 ohmios).\n• Entradas de audio: estéreo RCA (L/R) y auxiliar de 3.5 mm.\n• Controles frontales: volumen principal con aro LED azul, ecualización de graves (Bass) y agudos (Treble), e interruptor Direct.\n• Chasis compacto en aluminio anodizado negro con pestañas de montaje e incluye adaptador de corriente 12V DC / 3A.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Kinter+K3118+Amplifier",
    imagenes: [
      "fotos/23-kinter-k3118/01-amplificador-caja.jpg",
      "fotos/23-kinter-k3118/02-caja.jpg"
    ]
  },
  {
    id: 24,
    nombre: "Receptor Clásico a Tubos Hallicrafters Modelo S-85 (1954–1959 — Chicago, USA)",
    precio: "$500.000",
    descripcion: "Auténtica pieza de colección de la época dorada de la radio: receptor de comunicaciones y onda corta a tubos de vacío fabricado en Chicago, EE. UU. por The Hallicrafters Co. entre 1954 y 1959, modelo S-85. Conserva su icónico diseño de doble dial circular, perillas originales y hasta su tarjeta original de sello de garantía de fábrica en la base.\n\n• Cobertura general continua: 538 kHz a 34 MHz en 4 bandas (AM comercial + onda corta internacional y bandas de radioaficionados de 80m a 10m).\n• Arquitectura clásica a 8 tubos de vacío (7 tubos + rectificador 5Y3GT), superheterodino con FI de 455 kHz y parlante interno de 5 pulgadas.\n• Doble dial circular iluminado: sintonía principal (TUNING) + ensanchador de banda calibrado (BANDSPREAD) para ajuste fino en bandas de radioafición.\n• Controles frontales: Sensitivity, Band Selector (1–4), Volume, AVC ON/OFF, Noise Limiter (ANL), AM/CW, Tone (con encendido), Pitch Control (BFO para CW/SSB), Standby/Receive y salida frontal de audífonos (PHONES).\n• Gabinete metálico pesado (~12.5 kg) con tapa superior abisagrada, bornera trasera de antena (A1/A2/G) y alimentación directa 110–125V AC / 60Hz.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Hallicrafters+S-85+Receiver",
    imagenes: [
      "fotos/24-hallicrafters-s-85/01-frente.jpg",
      "fotos/24-hallicrafters-s-85/02-trasera.jpg",
      "fotos/24-hallicrafters-s-85/03-etiqueta-original.jpg"
    ]
  },
  {
    id: 25,
    nombre: "Kit Conversor Base Plano de Tierra Tram 1465 + Adaptador Tram 1296 (NMO a UHF) — Nuevo",
    precio: "$100.000",
    descripcion: "Combo NUEVO marca Tram para convertir cualquier antena móvil VHF/UHF (montura NMO o UHF) en una antena de estación base sobre mástil, con plano de tierra completo y adaptador NMO a UHF adicional sellado.\n\n• Kit Plano de Tierra Tram 1465: soporte metálico para mástil, base NMO con salida coaxial SO-239 (UHF hembra), 3 radiales de acero inoxidable y abrazaderas metálicas en bolsa sellada.\n• Adaptador Tram 1296 (nuevo sellado en empaque original): adaptador NMO a UHF (SO-239) de alta calidad.\n• Ideal para instalar antenas móviles VHF/UHF en techo, torre o tubo con excelente ROE y rendimiento de estación fija.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Tram+1465+Ground+Plane+Kit",
    imagenes: [
      "fotos/25-tram-kit-plano-tierra/01-kit-completo.jpg"
    ]
  },
  {
    id: 26,
    nombre: "Parlante Original de Estación R.L. Drake Modelo MS-4 (Made in USA)",
    precio: "$150.000",
    descripcion: "Parlante externo original de estación marca R.L. Drake Co. (Miamisburg, Ohio, EE. UU.), modelo MS-4, diseñado estéticamente a juego con la clásica línea Drake 4-Line y C-Line (como el transceptor Drake TR-4Cw/RIT disponible en este catálogo, además de R-4A/B/C y TR-4/C).\n\n• Altavoz ovalado de comunicaciones de 5\" × 7\" (4 ohmios) optimizado para máxima inteligibilidad de voz y CW.\n• Gabinete metálico robusto con rejilla frontal perforada, emblema original MS-4 en excelente estado y patas de apoyo.\n• Doble función: su cavidad trasera amplia está diseñada de fábrica para alojar internamente la fuente de poder Drake AC-4.\n• Cable de audio original integrado. Excelente estado estético de colección.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Drake+MS-4+Speaker",
    imagenes: [
      "fotos/26-drake-ms-4/01-frente.jpg",
      "fotos/26-drake-ms-4/02-trasera-interior.jpg"
    ]
  },
  {
    id: 27,
    nombre: "VFO Remoto R.L. Drake RV-4 (con Parlante) + Fuente Drake AC-4 Instalada — USA",
    precio: "$500.000",
    descripcion: "Dúo clásico de colección marca R.L. Drake Co. (Miamisburg, Ohio, EE. UU.) montado de fábrica como una sola unidad compacta: VFO Remoto modelo RV-4 (con parlante integrado) + Fuente de Poder original Drake AC-4 instalada en su parte posterior. Pareja perfecta para el transceptor Drake TR-4Cw/RIT disponible en este mismo catálogo.\n\n• Drake RV-4 Remote VFO: permite operación en frecuencia dividida (Split TX/RX) para DX con selector frontal (OFF / RCV / RCV-XMT / XMT), dial PTO iluminado clásico Drake (80m, 40m, 20m, 15m y 10m) y parlante de estación integrado.\n• Drake AC-4 Power Supply (instalada en la parte trasera): fuente original de alto voltaje diseñada para alimentar los transceptores a tubos Drake TR-4 / TR-4C / TR-4Cw, con ajuste de BIAS, XMTG AGC, VOX RLY, fusible de 5 A y cable umbilical multiconductor original.\n• Estado estético excepcional de colección (conservado en bolsa protectora).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Drake+RV-4+AC-4",
    imagenes: [
      "fotos/27-drake-rv-4-ac-4/01-frente-rv4.jpg",
      "fotos/27-drake-rv-4-ac-4/02-trasera-ac4.jpg"
    ]
  },
  {
    id: 28,
    nombre: "Transceptor HF Híbrido a Tubos Yaesu FT-101Z (160m – 10m — Japón)",
    precio: "$600.000",
    descripcion: "Legendario transceptor HF híbrido de colección marca Yaesu (fabricado en Japón), modelo FT-101Z. Combina receptor/excitador de estado sólido de alta sensibilidad con etapa de potencia a tubos de vacío (driver 12BY7A + par de tubos finales 6146B) para un audio cálido y salida robusta.\n\n• Cobertura de bandas: 160m, 80m, 40m, 20m, 15m y 10m (10A/10B/10C/10D), más recepción WWV/JJY y posición AUX.\n• Modos de operación: LSB, USB, CW-W, CW-N y AM (incluye modo AM en el selector frontal).\n• Potencia de salida: ~100 W PEP en SSB / CW (etapa final sintonizable Plate / Loading / Preselect).\n• Funciones avanzadas para su época: control variable de ancho de banda FI (WIDTH), procesador de voz RF (PROC / COMP LEVEL), clarificador independiente RX/TX, atenuador 10/20 dB, supresor de ruidos (NB), marcador de cristal y VOX.\n• Fuente de poder AC integrada en el chasis (peso ~15 kg). Excelente estado estético frontal con todas sus perillas originales y dial impecable.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Yaesu+FT-101Z+Transceiver",
    imagenes: [
      "fotos/28-yaesu-ft-101z/01-frente.jpg"
    ]
  },
  {
    id: 29,
    nombre: "Transceptor HF SSB SGC SG-2000 PowerTalk™ ADSP (150W PEP, Integrado + Micrófono) — USA",
    precio: "$1.200.000",
    descripcion: "Versión tope de gama del legendario transceptor HF SSB comercial/marino/radioafición fabricado en EE. UU. por SGC (Bellevue, WA): modelo SG-2000 PowerTalk™ equipado con cabezal inteligente ADSP™ integrado y micrófono de mano original SGC (Serial 75655954).\n\n• Cabezal PowerTalk™ ADSP™ (Adaptive Digital Signal Processing): doble barra LED verde/roja para visualización de filtros y nivel, perilla giratoria VFO de sintonía suave, botones RX/TX/FLIP, filtros digitales ajustables LF/CF/HF, NOTCH automático, reducción de ruido NOISE y SNS.\n• Cobertura de frecuencia: 1.8 – 30 MHz en transmisión (recepción continua 0.5 – 30 MHz), modos SSB (USB/LSB), CW y AM.\n• Potencia de salida: 150 W PEP de trabajo pesado.\n• Memorias: 644 canales ITU preprogramados + 100 canales programables por el usuario con escaneo por bancos.\n• Panel trasero completo: conectores Phoenix verdes para COUPLER (Smartuner), AUX IN/OUT, doble puerto REMOTE (hasta 2 cabezales), EXT SPK, puerto RS-232, conector SO-239 (50 Ω), bornera RF GND y regleta de alimentación 13.6V DC (35A máx.).\n• Incluye micrófono original SGC.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=SGC+SG-2000+PowerTalk+ADSP",
    imagenes: [
      "fotos/29-sgc-sg-2000-powertalk-integrado/01-frente-powertalk.jpg",
      "fotos/29-sgc-sg-2000-powertalk-integrado/02-trasera.jpg",
      "fotos/29-sgc-sg-2000-powertalk-integrado/03-superior-microfono.jpg"
    ]
  },
  {
    id: 30,
    nombre: "Combo Transceptor HF SSB SGC SG-2000 PowerTalk™ ADSP (150W PEP, Kit Cabezal Remoto + Micrófono) — USA",
    precio: "$1.200.000",
    descripcion: "Estación completa en configuración remota del reconocido transceptor HF SSB fabricado en EE. UU. por SGC: unidad RF SG-2000 (150W PEP) emparejada con cabezal remoto PowerTalk™ ADSP™, soporte metálico móvil, cable de extensión largo con conector Phoenix verde y micrófono original SGC. Ideal para embarcaciones, vehículos 4×4 o escritorios limpios donde la unidad principal se instala oculta y el cabezal queda al alcance.\n\n• Cabezal Remoto PowerTalk™ ADSP™ (Adaptive Digital Signal Processing): doble barra LED verde/roja, dial VFO giratorio, controles RX/TX/FLIP, filtros DSP LF/CF/HF, NOTCH, NOISE y SNS, soporte tipo U con perillas laterales y micrófono de mano original SGC.\n• Unidad RF SG-2000 (Made in USA): 150 W PEP (1.8 – 30 MHz TX / 0.5 – 30 MHz RX), modos SSB/CW/AM, 644 canales ITU + 100 programables.\n• Conexiones traseras: bloques Phoenix verdes para COUPLER, AUX IN/OUT, doble REMOTE (conector listo para el cable largo incluido), EXT SPK, puerto RS-232, SO-239 (50 Ω), RF GND y entrada 13.6V DC (35A máx.).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=SGC+SG-2000+PowerTalk+ADSP",
    imagenes: [
      "fotos/30-sgc-sg-2000-powertalk-remoto/01-cabezal-powertalk.jpg",
      "fotos/30-sgc-sg-2000-powertalk-remoto/02-cabezal-cable-microfono.jpg",
      "fotos/30-sgc-sg-2000-powertalk-remoto/03-unidad-rf-trasera.jpg",
      "fotos/30-sgc-sg-2000-powertalk-remoto/04-unidad-rf-chasis.jpg"
    ]
  },
  {
    id: 31,
    nombre: "Transceptor HF Portátil SGC SG-2020 (20W SSB/CW + Micrófono Original — USA)",
    precio: "$800.000",
    descripcion: "Legendario transceptor HF ultracompacto de construcción robusta estilo militar/expedición fabricado en EE. UU. por SGC (Bellevue, WA), modelo SG-2020, completo con su micrófono de mano original SGC. Muy codiciado por operadores de campo, emergencias, expediciones y coleccionistas de radio QRP/portátil.\n\n• Cobertura de frecuencia: todas las bandas de radioafición HF (160m a 10m / 1.8 a 30 MHz en recepción), pasos de sintonía finos de 10 Hz.\n• Modos de operación: SSB (USB/LSB) y CW.\n• Potencia de salida regulable: 1 W a 20 W PEP (ideal para operación con batería portátil: solo ~400 mA en recepción y ~4.5 A máx. en transmisión a 10–18V DC).\n• Funciones integradas: manipulador yámbico CW interno (jacks frontales PAD y KEY), Passband Tuning (PBT), supresor de ruidos (NB), RIT, SPLIT, 20 memorias, pantalla LCD retroiluminada y barra LED de señal/potencia.\n• Chasis metálico blindado compacto (~15.2 × 7 × 17.8 cm, ~2 kg) e incluye micrófono original SGC.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=SGC+SG-2020+HF+Transceiver",
    imagenes: [
      "fotos/31-sgc-sg-2020/01-frente.jpg",
      "fotos/31-sgc-sg-2020/02-con-microfono.jpg"
    ]
  },
  {
    id: 32,
    nombre: "Transceptor HF Todo Modo Yaesu FT-757GX II (100W + Micrófono Original — Japón)",
    precio: "$500.000",
    descripcion: "Clásico transceptor HF compacto de estado sólido marca Yaesu (fabricado en Japón), modelo FT-757GX II con sistema CAT, ideal para estación base o móvil. Incluye su micrófono de mano original Yaesu.\n\n• Cobertura de frecuencia: transmisión en todas las bandas HF de 160m a 10m (incluyendo bandas WARC) y recepción continua de cobertura general desde 150 kHz hasta 30 MHz.\n• Modos de operación: todo modo — LSB, USB, CW-W, CW-N, AM y FM.\n• Potencia de salida: hasta 100 W (SSB, CW, FM) y 25 W en AM.\n• Receptor triple conversión de alta sensibilidad con filtro NOTCH, IF SHIFT, preamplificador RF, atenuador (ATT), procesador de voz (PROC), Noise Blanker (NB/T), VOX y manipulador electrónico CW con QSK completo.\n• Doble VFO (A/B) con operación SPLIT, 10 memorias, pantalla digital, medidor analógico S/PO/ALC/SWR y control por PC vía CAT System.\n• Alimentación: 13.8V DC (máx. ~19A en TX), conector coaxial SO-239 e incluye micrófono original Yaesu.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Yaesu+FT-757GXII+Transceiver",
    imagenes: [
      "fotos/32-yaesu-ft-757gxii/01-frente.jpg",
      "fotos/32-yaesu-ft-757gxii/02-con-microfono.jpg"
    ]
  },
  {
    id: 33,
    nombre: "Interfaz USB Digital y Amplificador Xiegu DE-19 — Nuevo en Caja",
    precio: "$200.000",
    descripcion: "Interfaz todo en uno de datos USB y control de amplificador marca Xiegu, modelo DE-19. Equipo NUEVO en su caja original con cable USB y cables de conexión (incluyendo cable L4001 visible en caja). Disponible para entrega inmediata en Colombia.\n\n• Tarjeta de sonido USB integrada con aislamiento galvánico de audio para operar modos digitales (FT8, FT4, JS8Call, JTDX, RTTY, PSK31, Winlink) con un solo cable USB al PC.\n• Control CAT/CIV y PTT integrados.\n• Compatibilidad directa con transceptores Xiegu G90, G106 y X5105.\n• Puerto PA dedicado para integración directa con el amplificador lineal Xiegu XPA125B (cambio automático de banda, PTT y ALC).\n• Indicadores LED frontales de estado USB, transmisión/recepción de datos, audio y PTT.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Xiegu+DE-19+USB+Interface",
    imagenes: [
      "fotos/33-xiegu-de19/01-caja-abierta.jpg"
    ]
  },
  {
    id: 34,
    nombre: "Transceptor QRP CW Portátil YouKits HB-1A (3 Bandas) — Nuevo en Caja",
    precio: "$400.000",
    descripcion: "Ultracompacto y cotizado transceptor portátil QRP de telegrafía (CW) marca YouKits, modelo HB-1A versión 3 bandas (descontinuado y muy buscado para SOTA/POTA). Equipo NUEVO en su caja original de presentación con funda de tela, cables/accesorios sellados y separador original de fábrica.\n\n• Cobertura de transmisión (3 bandas HF): 40 metros, 30 metros y 20 metros (recepción continua 5.0 – 16.0 MHz para onda corta/SWL).\n• Potencia de salida: hasta 4 – 5 W QRP (con alimentación 9–14V DC o batería interna recargable).\n• VFO digital DDS de alta estabilidad con pantalla LCD retroiluminada (frecuencia, medidor S, voltaje, RIT y ROE).\n• Filtro de cristal FI de ancho de banda ajustable (400 Hz a 3 kHz), atenuador (ATT), RIT y memoria de canales.\n• Manipulador automático CW integrado (detección automática de paleta o llave recta) con velocidad ajustable (WPM).\n• Ultraliviano y de bolsillo (~13.2 × 8.5 × 3.5 cm, ~380 g) con consumo mínimo en recepción (~85 mA).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=YouKits+HB-1A+QRP+Transceiver",
    imagenes: [
      "fotos/34-youkits-hb1a/01-caja-completa.jpg"
    ]
  },
  {
    id: 35,
    nombre: "Interfaz Protectora de Amplificador Ameritron ARB-704 — Nueva en Caja con Cables",
    precio: "$280.000",
    descripcion: "Interfaz electrónica de aislamiento / buffer de conmutación (Amp-to-Transceiver Interface) marca Ameritron (Starkville, MS, EE. UU.), modelo ARB-704. Unidad NUEVA en su caja original completa con su juego de cables RCA y cable de alimentación 12V DC sin usar (amarrados de fábrica). Protege el circuito PTT de transceptores modernos al conectar amplificadores lineales.\n\n• Salida de estado sólido: soporta hasta 200 V y 300 mA sin partes mecánicas, apta para operación rápida QSK en CW.\n• Corriente de disparo ultrabaja (<1 mA), segura para cualquier radio moderno Icom, Yaesu, Kenwood, Elecraft o Xiegu.\n• Indicador LED frontal de transmisión (XMIT).\n• Conexiones traseras: RCA (Amp, ALC, Radio), puerto Multi-Port (DIN para cables plug-and-play) y entrada Power 12V DC (9–18V DC).\n• Incluye caja original, cables de interconexión RCA y cable de alimentación DC nuevos.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Ameritron+ARB-704+Interface",
    imagenes: [
      "fotos/35-ameritron-arb-704-caja/01-frente-caja.jpg",
      "fotos/35-ameritron-arb-704-caja/02-trasera-cables.jpg"
    ]
  },
  {
    id: 36,
    nombre: "Vatímetro Direccional RF R.L. Drake Modelo W-4 (1.8 – 54 MHz / 2000W — USA)",
    precio: "$200.000",
    descripcion: "Clásico vatímetro direccional RF de precisión marca R.L. Drake Co. (Miamisburg, Ohio, EE. UU.), modelo W-4 (Serial 9886), diseñado estéticamente para completar la legendaria estación Drake 4-Line (TR-4Cw, RV-4, MS-4, disponibles en este catálogo).\n\n• Cobertura de frecuencia: 1.8 MHz a 54 MHz (todas las bandas HF + 6 metros).\n• Escalas de potencia directa (FORWARD) y reflejada (REVERSE): 0–200 W y 0–2.000 W (2 kW), precisión ±5% en sistemas de 50 ohmios.\n• Bloque acoplador direccional RF trasero desmontable (con cable de extensión integrado y conectores SO-239 LOAD / XMTR), permitiendo instalar el sensor directo en el coaxial y dejar el medidor en el escritorio.\n• Conserva su perilla original Drake y gabinete metálico robusto (el acrílico transparente del medidor presenta una fisura cosmética superficial visible en foto, sin afectar la escala ni la aguja).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Drake+W-4+Wattmeter",
    imagenes: [
      "fotos/36-drake-w-4/01-frente.jpg",
      "fotos/36-drake-w-4/02-trasera-acoplador.jpg"
    ]
  },
  {
    id: 37,
    nombre: "Fuente de Poder Profesional Samlex America SEC-1223 (13.8V / 23A)",
    precio: "$250.000",
    descripcion: "Fuente de poder conmutada de grado profesional marca Samlex America, modelo SEC-1223. Reconocida mundialmente en radioafición y comunicaciones comerciales por su filtrado RFI avanzado (libre de ruido en bandas HF/VHF/UHF), perfil ultrabajo y gran confiabilidad.\n\n• Voltaje de salida altamente regulado: 13.8V DC (±0.1V).\n• Corriente de salida: 23 Amperios continuos (límite de corriente 25A con recuperación automática), ideal para transceptores HF de 100 W y radios base VHF/UHF.\n• Entrada AC: 120V / 60Hz (conector IEC estándar removible; convertible internamente a 240V).\n• Protecciones integradas contra cortocircuito, sobrecorriente y sobrevoltaje.\n• Panel frontal minimalista con interruptor iluminado, bornes traseros de alta corriente con tornillo/banana (rojo + / negro −), certificación UL y FCC Clase B.\n• Ultracompacta y liviana (~18.5 × 20.8 × 6.1 cm, 1.6 kg).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Samlex+SEC-1223+Power+Supply",
    imagenes: [
      "fotos/37-samlex-sec-1223/01-frente.jpg",
      "fotos/37-samlex-sec-1223/02-trasera.jpg"
    ]
  },
  {
    id: 38,
    nombre: "Fuente de Poder Lineal Regulada Pyramid PS9KX (13.8V / 5A – 7A Pico)",
    precio: "$140.000",
    descripcion: "Fuente de alimentación lineal regulada (cero ruido RF de conmutación) marca Pyramid, modelo PS9KX. Ideal para radios CB (11 metros), equipos QRP (como Xiegu X6100, SGC SG-2020, YouKits), acopladores automáticos, escáneres, cargadores de radios portátiles y banco de pruebas.\n\n• Voltaje de salida: 13.8V DC regulado.\n• Capacidad de corriente: 5 Amperios constantes / 7 Amperios pico.\n• Arquitectura lineal confiable con transistor de potencia ST 2N3055 montado sobre disipador trasero de aluminio.\n• Salidas frontales: bornes tipo banana/rosca rojo (+) y negro (−) + toma central tipo encendedor de cigarrillos 12V.\n• Entrada AC: 115V / 60Hz (70W) con fusible trasero externo de 1.5 A, interruptor iluminado ON/OFF y protecciones contra cortocircuito y sobretemperatura.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Pyramid+PS9KX+Power+Supply",
    imagenes: [
      "fotos/38-pyramid-ps9kx/01-frente.jpg",
      "fotos/38-pyramid-ps9kx/02-trasera.jpg"
    ]
  },
  {
    id: 39,
    nombre: "Soporte Rápido para Antena CB / HF Barjan 300-307 (Quick Release) — Nuevo Sellado",
    precio: "$85.000",
    descripcion: "Soporte de montaje rápido (Slip Seater / Quick Release Mirror Mount) marca Barjan, modelo 300-307, NUEVO sellado en su blíster original. Permite instalar y desmontar antenas móviles CB o HF en segundos sin herramientas.\n\n• Cuerpo en aluminio resistente con doble ranura de sujeción (Double Groove) y perilla grande tipo T para fijar firmemente a brazos de espejo, barras antivuelco, barandas de balcón o tubos.\n• Incluye conector/espárrago de bronce SO-239 (entrada de coaxial PL-259) a rosca estándar 3/8\"×24 para antenas móviles CB y HF (como Hamstick, Hustler, Wilson, etc.).\n• Ideal para operación móvil, camiones, 4×4 o instalaciones portátiles POTA/balcón.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Barjan+300-307+Quick+Release+Mirror+Mount",
    imagenes: [
      "fotos/39-barjan-300-307-soporte/01-empaque-sellado.jpg"
    ]
  },
  {
    id: 40,
    nombre: "Micrófono de Escritorio Dinámico Yaesu MD-1 (8 Pines — Japón)",
    precio: "$150.000",
    descripcion: "Clásico micrófono de escritorio dinámico de alta calidad marca Yaesu (fabricado en Japón), modelo MD-1. Reconocido por su audio nítido con excelente pegada en SSB y compatibilidad con transceptores Yaesu (como FT-757GXII, FT-101ZD, FT-767, FT-980, FT-1000 y similares de 8 pines).\n\n• Cápsula dinámica de comunicaciones (600 ohmios) con interruptor de respuesta de tono integrado en el cuerpo del micrófono.\n• Base pesada de escritorio con barras frontales independientes PTT y LOCK, además de botones de control UP / DOWN / FAST.\n• Incluye cable espiralado original con conector metálico redondo de 8 pines.\n• Nota estética: el soporte superior requiere la pinza/clip estándar de sujeción de micrófono (micrófono y base completos).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Yaesu+MD-1+Desk+Microphone",
    imagenes: [
      "fotos/40-yaesu-md-1/01-frente.jpg"
    ]
  },
  {
    id: 41,
    nombre: "Micrófono Clásico de Escritorio Swan 444 (por Shure — Made in USA)",
    precio: "$80.000",
    descripcion: "Icónico micrófono vintage de escritorio de alta impedancia marca Swan Electronics (fabricado en EE. UU. por Shure sobre la legendaria plataforma Shure 444). Pareja histórica ideal para transceptores clásicos a tubos como Drake TR-4Cw/RIT, Swan, Heathkit o Collins.\n\n• Cápsula magnética controlada (Controlled Magnetic) de alta impedancia diseñada específicamente para máxima claridad y penetración de voz en SSB y AM.\n• Base clásica de escritorio con doble barra frontal (PTT momentáneo y bloqueo VOX/Lock) y emblema original Swan al frente.\n• Cable original con conector plug de 1/4\" (6.35 mm) listo para radios clásicos a tubos.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Swan+444+Shure+Microphone",
    imagenes: [
      "fotos/41-swan-444-shure/01-frente.jpg"
    ]
  },
  {
    id: 42,
    nombre: "Variómetro / Inductor Variable Cerámico RF Grado Militar (NOS)",
    precio: "$240.000",
    descripcion: "Componente RF de precisión grado militar (excedente soviético / Europa del Este — New Old Stock sin soldar): variómetro / inductor variable compacto construido en cerámica esteatita de bajas pérdidas con bobina espiral de cobre y contactos plateados.\n\n• Ideal para construcción o reparación de acopladores de antena HF (sintonizadores manuales / matchbox), amplificadores lineales, filtros RF y proyectos de radioafición de alto Q.\n• Chasis aislante en cerámica de alta frecuencia, placa de eje en bronce con tornillería sellada con laca roja de fábrica y escuadras metálicas de montaje en chasis.\n• Terminales de conexión plateados limpios (nunca soldados), estado NOS de colección técnica.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Russian+Ceramic+RF+Variometer+Inductor",
    imagenes: [
      "fotos/42-variometro-ceramico-rf/01-bobina-lateral.jpg",
      "fotos/42-variometro-ceramico-rf/02-eje-bronce.jpg",
      "fotos/42-variometro-ceramico-rf/03-extremo-tapa.jpg"
    ]
  },
  {
    id: 43,
    nombre: "Conmutador Coaxial de Transferencia Dow-Key DK78-T (4 Puertos SO-239 / 1 kW — USA)",
    precio: "$220.000",
    descripcion: "Conmutador coaxial manual de transferencia (DPDT / 4 puertos) de alta potencia y grado profesional marca Dow-Key Co. (EE. UU.), modelo DK78-T. Ideal para conectar o hacer bypass instantáneo de un amplificador lineal o acoplador, o alternar 2 radios entre 2 antenas / carga fantasma.\n\n• Manejo de potencia: hasta 1.000 W (1 kW) en 50 ohmios, cobertura hasta 500 MHz (HF, 6m, VHF y UHF).\n• Altísimo aislamiento (>80 dB en 30 MHz / >50 dB en 500 MHz) y ROE mínima (<1.05:1 en 150 MHz).\n• Mecanismo mecánico pesado de precisión (pull-to-turn) con 4 conectores coaxiales SO-239 traseros.\n• Montado en panel metálico con escuadras de fijación listas para instalar en escritorio o rack.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Dow-Key+DK78-T+Coaxial+Switch",
    imagenes: [
      "fotos/43-dowkey-dk78-t/01-frente.jpg",
      "fotos/43-dowkey-dk78-t/02-trasera-conectores.jpg"
    ]
  },
  {
    id: 44,
    nombre: "Capacitor Variable de Aire de Alta Tensión 310 pF (Loop / Amplificador — NOS)",
    precio: "$120.000",
    descripcion: "Capacitor variable de aire de alta tensión y grado transmisión/militar (New Old Stock, conservado en su papel encerado original), capacitancia máxima 310 pF. Componente muy buscado para la construcción de antenas Magnetic Loop de alta potencia, acopladores de antena HF manuales y circuitos tanque de amplificadores lineales a tubos.\n\n• Capacitancia: hasta 310 pF.\n• Construcción tipo mariposa / rotor simétrico con placas gruesas de aluminio de bordes redondeados y separación amplia para soportar altos voltajes RF sin arcos.\n• Chasis metálico rígido con rodamiento central, placas completamente alineadas sin golpes y puntos de fijación roscados en la base.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=High+Voltage+Air+Variable+Capacitor+300pF",
    imagenes: [
      "fotos/44-capacitor-variable-310pf/01-placas-frente.jpg",
      "fotos/44-capacitor-variable-310pf/02-base-310pf.jpg"
    ]
  },
  {
    id: 45,
    nombre: "Capacitor Variable Triple Blindado Militar + Dial Vernier de Precisión (0–100)",
    precio: "$260.000",
    descripcion: "Conjunto de sintonía fina de altísima precisión grado militar, compuesto por un capacitor variable de aire triple (3 secciones) blindado acoplado directamente a un dial reductor tipo Vernier graduado de 0 a 100.\n\n• Capacitor variable de 3 secciones (3-Gang): alojado en chasis fundido de aluminio con compartimentos blindados independientes, aisladores de cerámica esteatita con sellos de fábrica, placas metálicas plateadas y engranaje de bronce antibacklash (sin holgura).\n• Dial Vernier de reducción: escala nítida 0–100 con cursor de precisión, perilla ergonómica negra y acople directo al eje.\n• Ideal para construcción de VFO estables, preselectores HF, receptores regenerativos/superheterodinos, antenas loop o sintonizadores de precisión.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=3+gang+military+air+variable+capacitor+vernier+dial",
    imagenes: [
      "fotos/45-capacitor-triple-dial-vernier/01-dial-vernier.jpg",
      "fotos/45-capacitor-triple-dial-vernier/02-capacitor-triple.jpg"
    ]
  },
  {
    id: 46,
    nombre: "Capacitor Variable Antiguo en Baquelita con Dial Vernier (Años 1920–1930)",
    precio: "$220.000",
    descripcion: "Auténtica pieza antigua de los años 1920–1930 (radio a tubos regenerativa / galena / TRF): capacitor variable de aire con chasis aislante en baquelita y sección trasera vernier de placa simple, acoplado a su dial original de baquelita grabada (0–100) con doble perilla concéntrica.\n\n• Dial de baquelita original: escala grabada de 0 a 100 con perilla exterior de sintonía rápida y perilla interior concéntrica marcada VERNIER para ajuste fino.\n• Capacitor mecánico de doble acción: sección principal de múltiples placas metálicas perfectamente alineadas + placa vernier trasera independiente separada por placa aislante de baquelita.\n• Excelente estado de conservación para restauración de radios antiguos de colección, museos o proyectos retro.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=vintage+1920s+bakelite+vernier+variable+capacitor",
    imagenes: [
      "fotos/46-capacitor-vintage-baquelita-vernier/01-dial-baquelita.jpg",
      "fotos/46-capacitor-vintage-baquelita-vernier/02-capacitor-placas.jpg"
    ]
  },
  {
    id: 47,
    nombre: "Regulador Electrónico de Voltaje Halux Power 2000 (2000VA / 1200W)",
    precio: "$130.000",
    descripcion: "Regulador electrónico de voltaje de trabajo pesado en gabinete metálico marca Halux (fabricado en Colombia por ASC Electrónica S.A. / Magom Electrónica), modelo Power 2000 con certificación CIDET RETIE. Ideal para proteger estaciones de radio, fuentes de poder, equipos a tubos, amplificadores y computadores contra picos y fluctuaciones de red.\n\n• Capacidad de potencia: 2000 VA / 1200 W (monofásico 60Hz).\n• Rango de voltaje de entrada: 90 a 145 VAC → Salida regulada y protegida: 105 a 124 VAC.\n• 4 tomas traseras reguladas con polo a tierra (NEMA 5-15R), fusible externo de sobrecarga de 15 A y supresor de picos.\n• Panel frontal con monitor LED de voltaje (Reduciendo / Normal / Elevando), indicadores Protegido / Red Eléctrica e interruptor iluminado ON/OFF.",
    linkReferencia: "",
    imagenes: [
      "fotos/47-halux-power-2000/01-frente.jpg",
      "fotos/47-halux-power-2000/02-trasera.jpg"
    ]
  },
  {
    id: 48,
    nombre: "Balun 4:1 de Alta Potencia Jetstream JTBAL41B (1500W HF — Made in USA)",
    precio: "$200.000",
    descripcion: "Balun transformador 4:1 de alta potencia para antenas de hilo HF marca Jetstream (fabricado en EE. UU.), modelo JTBAL41B. Impecable, ideal para construir o alimentar dipolos fuera de centro (OCF / Windom), dipolos plegados y antenas multibanda.\n\n• Relación de transformación: 4:1 (acopla 200 ohmios a coaxial de 50 ohmios, o 300 a 75 ohmios).\n• Potencia máxima soportada: hasta 1.500 W (1.5 kW).\n• Cobertura de frecuencia: bandas HF de 3.5 a 30 MHz (80m a 10m).\n• Carcasa sellada resistente a la intemperie con orejas de sujeción superior, bornes de bronce con terminales para los brazos de antena y conector coaxial inferior SO-239.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Jetstream+JTBAL41B+4:1+Balun",
    imagenes: [
      "fotos/48-jetstream-jtbal41b/01-frente-etiqueta.jpg",
      "fotos/48-jetstream-jtbal41b/02-trasera-conector.jpg"
    ]
  },
  {
    id: 49,
    nombre: "Kit Soporte Metálico de Antena (SO-239) + 2 Latiguillos Coaxiales PL-259 — Nuevo",
    precio: "$100.000",
    descripcion: "Combo NUEVO de accesorios esenciales para instalación de antenas y estación de radioafición / CB (uno de los cables sellado en bolsa).\n\n• Soporte robusto en acero inoxidable de 4 tornillos para barra, espejo, baranda o mástil, equipado con conector pasante doble hembra SO-239 (UHF).\n• 1 latiguillo coaxial corto PL-259 a PL-259 nuevo sellado en bolsa (ideal para conectar radio ↔ acoplador / vatímetro / amplificador).\n• 1 cable coaxial PL-259 a PL-259 adicional nuevo.",
    linkReferencia: "",
    imagenes: [
      "fotos/49-kit-soporte-coaxiales-pl259/01-kit-completo.jpg"
    ]
  },
  {
    id: 50,
    nombre: "Tarjeta Filtro Pasa-Bajos (LPF) Original Kenwood TS-480SAT (X45-3650-00 B/3)",
    precio: "$150.000",
    descripcion: "Módulo original de Filtro Pasa-Bajos (LPF — Low-Pass Filter) perteneciente a la etapa final de 100 W del transceptor HF / 50 MHz Kenwood TS-480SAT (sección B/3 de la placa X45-3650-00, serigrafía PCB J72-0875-39). Entregado en bolsa rotulada.\n\n• Función: banco completo de filtros pasa-bajos multibanda para suprimir armónicos en transmisión en todas las bandas HF (160m a 10m) y 6 metros (50 MHz), hasta 100 W.\n• Componentes originales de fábrica: múltiples bobinas de aire y toroides RF, condensadores cerámicos de alta tensión y banco de relés de conmutación Omron G5V-1 (12V DC) y relés de potencia.\n• Ideal como repuesto original para reparación/mantenimiento de transceptores Kenwood TS-480SAT o para constructores de proyectos RF / amplificadores caseros de 100 W que requieran un banco LPF conmutado a 12V.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Kenwood+TS-480SAT+X45-3650-00+LPF",
    imagenes: [
      "fotos/50-kenwood-ts-480sat-lpf/01-tarjeta-lpf.jpg",
      "fotos/50-kenwood-ts-480sat-lpf/02-bolsa-referencia.jpg"
    ]
  },
  {
    id: 51,
    nombre: "Módulo Amplificador Lineal RF HF 600W LDMOS (NXP MRF300AN / MRF300BN) sobre Placa de Cobre",
    precio: "$650.000",
    marca: "NXP / LDMOS",
    descripcion: "Módulo (pallet) amplificador lineal RF de potencia de estado sólido en configuración push-pull para bandas HF (1.8 – 30 MHz / diseño clase 500–600 W), ensamblado sobre una placa gruesa de cobre macizo (peso aprox. 800 g – 1 kg) para máxima transferencia térmica hacia un disipador de aluminio.\n\n• Etapa activa push-pull: pareja complementaria de transistores LDMOS de alta potencia marca NXP / Freescale en encapsulado TO-247 con pines espejados (arquitectura MRF300AN + MRF300BN, 300 W CW cada uno, alimentación típica 48–50 V DC, baja excitación ~5 W QRP).\n• Transformador de salida RF de banda ancha: diseño tipo línea de transmisión con 4 manguitos de ferrita de gran tamaño y bobinado en cable coaxial de teflón (PTFE) azul y blanco.\n• Etapa de alimentación y entrada: choque toroidal bifilar de cobre de alta corriente, transformador binocular de ferrita en la entrada y doble potenciómetro multivuelta (Bourns 3296) para ajuste independiente de bias por transistor.\n• Base térmica profesional: placa esparcidora de cobre sólido mecanizada con perforaciones de anclaje listas para montar sobre disipador principal (requiere fuente 48–50V DC, disipador externo y filtro pasa-bajos LPF para operar).\n• Nota: se ofrece sin probar en el estado visible en foto (se puede inspeccionar personalmente con cita previa en Chía).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=MRF300AN+MRF300BN+600W+HF+amplifier+pallet",
    imagenes: [
      "fotos/51-amplificador-ldmos-600w-mrf300/01-pallet-ldmos-cobre.jpg"
    ]
  },
  {
    id: 52,
    nombre: "Tierra Artificial RF MFJ-931 (Artificial Ground, 1.8 – 30 MHz / 300W — USA)",
    precio: "$180.000",
    descripcion: "Sintonizador de tierra artificial RF (Artificial RF Ground) marca MFJ Enterprises, Inc. (Starkville, MS, EE. UU.), modelo MFJ-931. Accesorio esencial para estaciones de radioafición ubicadas en apartamentos, pisos altos o sitios donde no es posible llevar una bajada corta a tierra física.\n\n• Función principal: sintoniza un cable de contrapeso (counterpoise) o elimina la reactancia de cables largos de tierra para colocar una tierra RF de baja impedancia directamente en tu transceptor o acoplador, eliminando \"RF en el shack\", quemaduras de RF en el micrófono, retornos de audio e interferencias (RFI/TVI).\n• Cobertura de frecuencia: 1.8 MHz a 30 MHz (todas las bandas HF de 160m a 10m).\n• Manejo de potencia: hasta 300 W RF.\n• Controles frontales: medidor analógico de corriente RF de tierra (RF Ground Current), control de sensibilidad (Sensitivity MIN–MAX), selector de inductancia de 12 posiciones (A–L) y capacitor variable de ajuste fino (Capacitance 1–5).\n• Conexiones traseras: bornera con tuerca mariposa para el chasis del transmisor/acoplador y borne rojo para el cable de contrapeso o tierra.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=MFJ-931+Artificial+Ground",
    imagenes: [
      "fotos/52-mfj-931-artificial-ground/01-frente.jpg",
      "fotos/52-mfj-931-artificial-ground/02-trasera.jpg"
    ]
  },
  {
    id: 53,
    nombre: "Antena de Hilo HF Multibanda / Dipolo Plegado con Balun, Separadores y Bobina de Carga",
    precio: "$220.000",
    marca: "HF / Comercial",
    descripcion: "Antena de hilo completa para bandas HF en configuración de dipolo plegado / banda ancha (estilo T2FD / dipolo cargado multibanda), construida con herrajes y componentes de grado radioafición para estación fija o portátil de campo.\n\n• Configuración de conductores paralelos: cable gris aislado de radioafición con múltiples separadores cilíndricos rígidos (spreaders) y terminaciones entorchadas limpias que mantienen uniforme la separación e impedancia.\n• Bloque central / balun moldeado: carcasa gris claro sellada resistente a la intemperie con ojal superior de sujeción y pernos laterales en acero inoxidable para los brazos de la antena.\n• Bobina de carga / trampa RF: devanada uniformemente en alambre de cobre esmaltado rojo sobre cilindro aislante gris con terminales metálicos atornillados.\n• Aisladores cerámicos: incluye aisladores de extremo en porcelana blanca acanalada de alta tensión RF.\n• Nota: se entrega enrollada tal como aparece en las fotos, sin probar (se puede revisar y medir personalmente con cita previa en Chía).",
    linkReferencia: "",
    imagenes: [
      "fotos/53-antena-hf-dipolo-plegado/01-antena-bobina-balun.jpg",
      "fotos/53-antena-hf-dipolo-plegado/02-antena-enrollada.jpg"
    ]
  },
  {
    id: 54,
    nombre: "Capacitor Variable al Vacío Comet CVMN-500BC/10-BEC (80–500 pF, 10/6 kV — 2 Disponibles / Par $800.000)",
    precio: "$500.000",
    marca: "Comet (Suiza)",
    descripcion: "Capacitor variable al vacío en cuerpo cerámico de grado industrial y alta potencia RF marca Comet (fabricado en Suiza), modelo CVMN-500BC/10-BEC. Disponibles 2 unidades idénticas (Seriales 116968 y 289770), guardadas en cajas plásticas herméticas protectoras.\n\n• Precio por unidad: $500.000 COP — Oferta especial llevando el par (2 unidades): $800.000 COP.\n• Capacitancia variable: 80 pF a 500 pF mediante eje superior con acople rojo.\n• Voltaje nominal: 10 kV pico de prueba / 6 kV pico de trabajo (aislamiento al vacío libre de arcos y humedad).\n• Aplicaciones ideales: amplificadores lineales HF de alta potencia (1 kW – 3 kW+, sintonía Plate/Load), antenas Magnetic Loop QRO (100 W – 1 kW) y acopladores de antena de alta potencia.\n• Incluye caja hermética protectora individual (la unidad 289770 incluye además trenzas de cobre RF y perno terminal instalados).\n• Nota: se ofrecen sin probar en equipo de alto voltaje (se pueden inspeccionar y medir con cita previa en Chía).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Comet+CVMN-500BC+vacuum+variable+capacitor",
    imagenes: [
      "fotos/54-comet-cvmn-500bc/01-pareja-etiquetas.jpg",
      "fotos/54-comet-cvmn-500bc/02-pareja-cajas-hermeticas.jpg",
      "fotos/54-comet-cvmn-500bc/03-unidad-289770-trenzas.jpg",
      "fotos/54-comet-cvmn-500bc/04-unidad-116968-serial.jpg"
    ]
  },
  {
    id: 55,
    nombre: "Receptor SDR HF de Muestreo Directo Microtelecom Perseus (10 kHz – 30 MHz, con Caja y Cables — Italia)",
    precio: "$900.000",
    marca: "Microtelecom",
    descripcion: "Legendario receptor SDR HF de muestreo directo de grado profesional fabricado en Italia por Microtelecom s.r.l., modelo Perseus (Serial SN 02602). Referente mundial entre diexistas (DX), escuchas de onda corta (SWL) y radioaficionados por su extraordinario rango dinámico, selectividad y capacidad de grabación completa de espectro I/Q. Incluye su caja original y cables.\n\n• Cobertura de frecuencia continua: 10 kHz a 30 MHz (VLF, LF, MF / onda media y todas las bandas HF; modo analizador de espectro hasta 40 MHz).\n• Arquitectura de muestreo directo real: conversor ADC de 14 bits a 80 MS/s con DDC en FPGA de altísimo rendimiento.\n• Front-end analógico de élite: banco preselector pasabanda de 10 filtros de bajas pérdidas, atenuador conmutable 0 / 10 / 20 / 30 dB e IP3 > +30 dBm (rango dinámico IMD3 > 100 dB).\n• Funciones avanzadas en PC: espectro y cascada (waterfall) en tiempo real hasta 1.6 MHz de ancho de banda, grabación/reproducción de espectro RF completo en disco y compatible con software Perseus, HDSDR y SDR#.\n• Conexiones traseras: entrada de antena coaxial BNC (50 ohmios), puerto USB 2.0 y alimentación +5V DC (1A).\n• Incluye caja original y cables (próximamente fotos adicionales de la caja y accesorios; se puede ver y probar con cita previa en Chía).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Microtelecom+Perseus+SDR+HF+Receiver",
    imagenes: [
      "fotos/55-microtelecom-perseus-sdr/01-frente.jpg",
      "fotos/55-microtelecom-perseus-sdr/02-trasera-serial.jpg"
    ]
  },
  {
    id: 56,
    nombre: "Kit Antena Portátil HF Super Antenna MP1 (UM2 + SP3 + Go Bag) + Aislador RF MFJ-915",
    precio: "$500.000",
    marca: "Super Antenna / MFJ",
    descripcion: "Completo sistema de antena portátil vertical multibanda HF/6m marca Super Antenna (diseñada en California, EE. UU.), serie MP1 SuperSlider™ en sus empaques originales sellados con maletín táctico acolchado Go Bag, acompañado además de un aislador de línea RF MFJ-915 (Made in USA). Kit ideal para expediciones, POTA/SOTA, balcones, emergencias y radios portátiles como Xiegu X6100, SGC SG-2020, Elecraft o Icom IC-705.\n\n• Antena Super Antenna MP1 SuperSlider™: sintonía manual rápida por bobina deslizante calibrada (bandas HF de 40m a 10m + 6m / 7 a 54 MHz; ampliable a 60m/80m con bobinas opcionales), manejo de hasta 500 W SSB / 300 W CW-Digital y regla guía de frecuencias FG1 (SWR Ruler).\n• Montura Universal UM2 SuperMount™ (en empaque original): soporte giratorio portátil con abrazadera tipo C, perno en U y llave hexagonal para fijar en mesas, barandas, tubos o vehículos.\n• Estaca de Tierra SP3 SuperSpike™ (sellada): punta de montaje en aluminio grado aeronáutico para clavar en césped o tierra blanda.\n• Accesorios incluidos: tornillo de bloqueo TH1 ThumbScrew, adaptadores coaxiales, tornillería, manuales originales y maletín acolchado negro Super Antenna Go Bag.\n• Bonus incluido — Aislador de Línea RF MFJ-915 (Made in USA): balun de corriente 1:1 (1.8 – 30 MHz, hasta 1.500 W PEP, conectores SO-239) que elimina retornos de RF en el coaxial e interferencias RFI/TVI.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Super+Antenna+MP1+UM2+SP3",
    imagenes: [
      "fotos/56-super-antenna-mp1-mfj915/01-kit-completo-go-bag.jpg",
      "fotos/56-super-antenna-mp1-mfj915/02-detalle-empaques-mfj915.jpg"
    ]
  },
  {
    id: 57,
    nombre: "Conmutador de Antenas y Transceptores MFJ-1700C (6×6 Puertos SO-239 / 2 kW — USA)",
    precio: "$260.000",
    descripcion: "Conmutador coaxial matricial de trabajo pesado marca MFJ Enterprises (EE. UU.), modelo MFJ-1700C. Permite conectar hasta 6 transceptores (A–F) y 6 antenas (1–6) en cualquier combinación con solo girar sus dos selectores rotativos, sin volver a desconectar cables coaxiales en la estación.\n\n• Matriz 6×6 con 14 conectores SO-239: 6 puertos para antenas (1–6), 6 puertos para transmisores/radios (A–F) y 2 puertos comunes (COM) para intercalar en serie un acoplador de antena, vatímetro o amplificador lineal compartido entre todos tus equipos.\n• Alta potencia: maneja hasta 2.000 W (2 kW PEP) en sistemas de 50 a 75 ohmios, cobertura HF de 1.8 a 30 MHz.\n• Protección automática: pone a tierra automáticamente todos los puertos de antenas y transceptores no seleccionados para proteger contra estática y descargas (bornera de tierra con tuerca mariposa incluida).\n• Construcción metálica robusta con pestañas de montaje para escritorio o pared, perillas originales y excelente estado estético en todos sus conectores.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=MFJ-1700C+Antenna+Transmitter+Switch",
    imagenes: [
      "fotos/57-mfj-1700c-switch/01-frente.jpg",
      "fotos/57-mfj-1700c-switch/02-lateral-a-com-6-5.jpg",
      "fotos/57-mfj-1700c-switch/03-lateral-1-com-gnd-f-e.jpg",
      "fotos/57-mfj-1700c-switch/04-extremo-antenas-4-3-2.jpg",
      "fotos/57-mfj-1700c-switch/05-extremo-radios-d-c-b.jpg"
    ]
  },
  {
    id: 58,
    nombre: "Ponchadora de Compresión Coaxial Profesional Klein Tools VDV211-048 (F / BNC / RCA)",
    precio: "$80.000",
    marca: "Klein Tools",
    descripcion: "Ponchadora (crimpadora) compacta profesional de compresión lineal para conectores coaxiales marca Klein Tools (EE. UU.), modelo VDV211-048. Herramienta de grado industrial indispensable para armar cables coaxiales limpios y seguros en radioafición, antenas, CCTV, video y comunicaciones.\n\n• Multiconector: poncha conectores de compresión tipo BNC, F y RCA sobre cables coaxiales RG59, RG6 y RG6 Quad-Shield.\n• Émbolo universal ajustable: tornillo moleteado de ajuste rápido para adaptar la profundidad exacta según el conector sin cambiar piezas.\n• Construcción duradera: cuerpo metálico cromado resistente a la corrosión, mango ergonómico amarillo de alta visibilidad y seguro metálico integrado para mantenerla cerrada en la caja de herramientas.\n• Excelente estado estético y mecánico.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Klein+Tools+VDV211-048+Compression+Crimper",
    imagenes: [
      "fotos/58-klein-tools-vdv211-048/01-abierta-mecanismo.jpg",
      "fotos/58-klein-tools-vdv211-048/02-cerrada-seguro.jpg",
      "fotos/58-klein-tools-vdv211-048/03-mango-klein-tools.jpg"
    ]
  },
  {
    id: 59,
    nombre: "Imán de Neodimio de Alta Potencia 90 mm (D90) con Argolla M10 Inox 304 (2 Disponibles / Par $200.000)",
    precio: "$120.000",
    marca: "Neodimio / Acero 304",
    categoria: "Antenas, Baluns y Soportes",
    descripcion: "Imán de neodimio industrial de gran tamaño (diámetro aprox. 90 mm / formato D90) en copa metálica niquelada de una cara con argolla roscada en acero inoxidable 304 medida M10. Disponibles 2 unidades idénticas en excelente estado.\n\n• Precio por unidad: $120.000 COP — Oferta especial llevando el par (2 unidades): $200.000 COP.\n• Gran fuerza de sujeción: tamaño D90 (~9 cm de diámetro, clase 300–400 kg de tracción teórica sobre acero grueso plano).\n• Herraje resistente a la intemperie: copa protectora de acero niquelado que concentra el campo magnético en la base y argolla desmontable M10 en acero inoxidable grado 304 (grabada M10 / 304).\n• Múltiples usos: ideal como base magnética de altísima sujeción para antenas móviles o mástiles portátiles sobre vehículos/techos metálicos, pesca magnética pesada, taller, rescate de herramientas o sujeción industrial.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=90mm+D90+neodymium+fishing+magnet+M10+304",
    imagenes: [
      "fotos/59-imanes-neodimio-90mm-m10/01-pareja-frente-base.jpg",
      "fotos/59-imanes-neodimio-90mm-m10/02-detalle-argolla-m10.jpg",
      "fotos/59-imanes-neodimio-90mm-m10/03-detalle-acero-304.jpg"
    ]
  }
];
