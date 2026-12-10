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
  },
  {
    id: 6,
    nombre: "Radio CB Vintage Royce Modelo 1-648 (40 Canales, 1977 — Made in Japan)",
    precio: "$220.000",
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
    precio: "$220.000",
    descripcion: "Acoplador de bolsillo para antena magnética de lazo (Loop Tuner) marca MFJ Enterprises, modelo MFJ-9232 QRPocket. Ideal para operación portátil QRP (POTA/SOTA), balcones, hoteles o espacios reducidos, compatible directamente con equipos QRP como Xiegu X6100, Icom IC-705 o Yaesu FT-817/818.\n\n• Cobertura de frecuencia: bandas HF de 40 metros a 10 metros (7 MHz a 30 MHz) usando un simple cable flexible como antena loop.\n• Potencia máxima: hasta 25 W PEP.\n• Controles frontales: doble capacitor variable con perillas graduadas (0–10) para sintonía fina (Tuning) y acoplamiento (Matching).\n• Conexiones: conector BNC hembra para el transmisor y dos terminales con tuercas mariposa para sujetar el cable de la antena loop.\n• No requiere alimentación externa ni sistema de tierra/radiales.\n• Tamaño ultracompacto de bolsillo (aprox. 5.7 × 10.2 × 5.7 cm).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=MFJ-9232+QRPocket+Loop+Tuner",
    imagenes: [
      "fotos/07-mfj-9232/01-frente.jpg"
    ]
  },
  {
    id: 8,
    nombre: "Analizador Vectorial de Redes mRS miniVNA (0.1 – 180 MHz)",
    precio: "$450.000",
    descripcion: "Analizador vectorial de redes (VNA) y antenas portátil marca mRS (mini Radio Solutions), modelo miniVNA clásico en chasis metálico azul con conectores BNC.\n\n• Rango de frecuencia: 0.1 MHz a 180 MHz (cubre todas las bandas HF, 6 metros y 2 metros VHF).\n• Medición de 2 puertos: puerto DUT (reflexión S11 para antenas, impedancia, ROE/SWR y pérdida de retorno) y puerto DET (transmisión S21 para filtros, atenuadores, cables y amplificadores).\n• Parámetros medidos: ROE (SWR), Return Loss, impedancia compleja (Z, R, X), fase, longitud de cable y carta de Smith.\n• También funciona como generador de señales RF DDS.\n• Conexión y alimentación por USB directamente desde el PC (compatible con el software vna/J para Windows, Linux y macOS).\n• Conectores robustos tipo BNC hembra en ambos puertos (DUT y DET).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=mRS+miniVNA+analyzer",
    imagenes: [
      "fotos/08-mrs-minivna/01-frente.jpg"
    ]
  },
  {
    id: 9,
    nombre: "Receptor Escáner Sony WaveHawk ICF-SC1PC (25 – 1300 MHz) — Nuevo en Caja",
    precio: "$780.000",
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
    precio: "$85.000",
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
    precio: "$650.000",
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
    precio: "$680.000",
    descripcion: "Medidor profesional de agujas cruzadas (Cross-Needle) de ROE (SWR) y potencia RF marca Daiwa (Japón), modelo CN-901 HP Type. Referente de precisión en estaciones base de radioafición con protectores laterales de goma.\n\n• Cobertura de frecuencia: 1.8 MHz a 200 MHz (todas las bandas HF, 6 metros y 2 metros VHF).\n• 3 escalas seleccionables de potencia: 20 W, 200 W y 2.000 W (2 kW).\n• Selector de lectura AVG (promedio) y PEP (potencia pico envolvente, ideal para mediciones reales en SSB).\n• Gran pantalla analógica de agujas cruzadas que muestra simultáneamente potencia directa (Forward), reflejada (Reflected) y ROE (SWR) sin necesidad de calibrar.\n• Iluminación interna del medidor y circuito PEP alimentados a 13.8V DC.\n• Conectores coaxiales traseros SO-239 (50 ohmios). Sello holográfico de autenticidad Daiwa.",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Daiwa+CN-901HP+SWR+Meter",
    imagenes: [
      "fotos/13-daiwa-cn-901hp/01-frente.jpg"
    ]
  },
  {
    id: 14,
    nombre: "Osciloscopio Digital Portátil + Multímetro Allsun EM125 (25 MHz) — Nuevo",
    precio: "$380.000",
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
    precio: "$780.000",
    descripcion: "Uno de los acopladores automáticos de antena más compactos y legendarios del mundo para operación QRP/portátil (POTA/SOTA), fabricado en EE. UU. por Elecraft. Ideal para Yaesu FT-817/818, Icom IC-705, Elecraft KX2/KX3 o cualquier radio QRP.\n\n• Cobertura de frecuencia: 1.8 MHz a 54 MHz (todas las bandas HF de 160m a 10m + 6 metros).\n• Potencia máxima: hasta 20 W (CW/SSB) y 10 W en modos continuos (AM/FM/Digitales); dispara sintonía desde tan solo 0.5 W.\n• Red de acoplamiento en L con 7 inductores y 7 capacitores (relés biestables de consumo cero una vez sintonizado) + memoria EEPROM por banda.\n• Indicadores LED de potencia (1 / 5 / 10 W) y ROE (1:1 / 2:1 / 3:1), botón TUNE/PWR, BYP/INFO y guía rápida impresa en el panel.\n• Alimentación: batería interna de 9V con apagado automático (ultra bajo consumo).\n• Conectores superiores: BNC para Antena (ANT), BNC para Transceptor (XCVR) y bornera de latón para tierra (GND).\n• Tamaño de bolsillo (~11.2 × 6.3 × 2.3 cm, ~140 g).",
    linkReferencia: "https://www.ebay.com/sch/i.html?_nkw=Elecraft+T1+Automatic+Antenna+Tuner",
    imagenes: [
      "fotos/15-elecraft-t1/01-frente.jpg"
    ]
  },
  {
    id: 16,
    nombre: "Transceptor HF SSB SGC SG-2000 (150W PEP — Made in USA)",
    precio: "$3.400.000",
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
    precio: "$320.000",
    descripcion: "Fuente de alimentación regulada de 25 Amperios en gabinete metálico robusto con acabado texturizado blanco/crema, ideal para alimentar radios base y móviles HF, VHF y UHF sin interferencias.\n\n• Capacidad de corriente: 25 A (salida nominal 13.8V DC).\n• Panel frontal limpio con interruptor de encendido iluminado (ON/OFF), indicador LED de protección por sobrecarga (OVERLOAD) y bornes de salida frontal rojo (+) y negro (−) tipo banana/rosca.\n• Construcción metálica resistente con patas de apoyo en goma, lista para uso continuo en estación base o taller.",
    linkReferencia: "",
    imagenes: [
      "fotos/17-fuente-lineal-25a/01-frente.jpg"
    ]
  }
];
