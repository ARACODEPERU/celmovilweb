// Datos reales de CELMOVIL: catálogo, precios y contacto.
// El precio final es price - discount (igual que en el sitio actual).
const CEL = {
  "business": {
    "name": "CELMOVIL",
    "tagline": "Vehículos eléctricos",
    "city": "Trujillo, La Libertad",
    "address": "Av. América Sur 397, Urb. Aranjuez, Trujillo",
    "phones": [
      "(+51) 910 325 038",
      "(+51) 921 197 459"
    ],
    "phoneRaw": "51910325038",
    "whatsapp": "51910325038",
    "email": "ventas@celmovil.pe",
    "facebook": "https://www.facebook.com/Motoselectricastrujillo",
    "instagram": "https://www.instagram.com/celmovil_2/",
    "youtube": "https://www.youtube.com/channel/UClkH7YMr5QhaCkx-VqB375w",
    "tiktok": "https://www.tiktok.com/@celmovil_motos?lang=es",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Av.+Am%C3%A9rica+Sur+397%2C+Urb.+Aranjuez%2C+Trujillo"
  },
  "categories": [
    {
      "id": "todos",
      "label": "Todos"
    },
    {
      "id": "motos",
      "label": "Motos eléctricas"
    },
    {
      "id": "trimotos",
      "label": "Trimotos"
    },
    {
      "id": "cargueros",
      "label": "Cargueros"
    },
    {
      "id": "bicimotos",
      "label": "Bicimotos y VMP"
    },
    {
      "id": "cuatrimotos",
      "label": "Cuatrimotos"
    },
    {
      "id": "accesorios",
      "label": "Accesorios"
    }
  ],
  "products": [
    {
      "id": 267,
      "slug": "moto-tailg-optimus",
      "name": "Moto TAILG OPTIMUS",
      "cat": "motos",
      "catLabel": "Scooter Moped",
      "price": 6300,
      "discount": 301,
      "image": "assets/img/products/267.jpg",
      "desc": "TAILG OPTIMUS, la nueva generación de la Serie Mecha Deportiva. Diseño exclusivo, carácter futurista y alto rendimiento en un modelo original desarrollado para quienes buscan destacar.",
      "specs": {
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 261,
      "slug": "moto-tailg-leopard-pro-super-s",
      "name": "Moto TAILG LEOPARD PRO Super S",
      "cat": "motos",
      "catLabel": "Scooter Moped",
      "price": 5900,
      "discount": 301,
      "image": "assets/img/products/261.jpg",
      "desc": "TAILG Leopard Pro, es Moto eléctrica tipo motoviaje con motor 2000W y batería 72V35Ah plomo grafeno, equipada con gran baúl metálico, aro 12, parachoques reforzados, parabrisas y faros auxiliares. Ofrece alto rendimiento en rutas largas y terrenos exigentes, velocidad max. hasta 70km/h y autonomia de 90km , ideal para explorar ciudad y carretera con total seguridad y comodidad.",
      "specs": {
        "Motor": "2000W",
        "Batería": "72V35Ah",
        "Autonomía": "90km",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 262,
      "slug": "moto-tailg-a1-plus",
      "name": "Moto TAILG A1 PLUS",
      "cat": "motos",
      "catLabel": "Scooter Moped",
      "price": 4200,
      "discount": 201,
      "image": "assets/img/products/262.jpg",
      "desc": "TAILG A1 Plus destaca por su diseño moderno y rendimiento confiable, con motor de 1200W, batería 72V23Ah, velocidad de 50 km/h y autonomía de 65-75 km, velocidad crucero. Incluye Cajuela grande de 40L y Parachoques, amortiguadores hidráulicos delanteros y de resorte posterior, llantas 3.0-10, faro LED, puerto USB, pantalla LCD HD antirreflejos de 9″ y una guantera de 35 litros, perfecta para pasajeros y carga.",
      "specs": {
        "Motor": "1200W",
        "Batería": "72V23Ah",
        "Velocidad": "50 km/h",
        "Autonomía": "65-75 km",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 242,
      "slug": "moto-tailg-f55l-b-litio-extraible",
      "name": "Moto TAILG F55L, B. Litio Extraíble",
      "cat": "motos",
      "catLabel": "Scooter Moped",
      "price": 5600,
      "discount": 301,
      "image": "assets/img/products/242.jpg",
      "desc": "Litio extraíble LiFePO4 64V 30Ah (GreenWay), Equipada con motor de 1200W, alcanza una velocidad máxima de 55 km/h y ofrece hasta 70 km de autonomía diseñada para recorridos diarios, Sistema eléctrico inteligente desarrollado por TAILG, la F55L incorpora funciones avanzadas como velocidad crucero y activación de alarma automática, ofreciendo mayor control y seguridad en diferentes situaciones de conducción. Cuenta con llantas aro 10 y frenos de disco de alta precisión en ambas ruedas.",
      "specs": {
        "Motor": "1200W",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 240,
      "slug": "moto-m3-pro",
      "name": "Moto M3 PRO",
      "cat": "motos",
      "catLabel": "Scooter Moped",
      "price": 5500,
      "discount": 301,
      "image": "assets/img/products/240.jpg",
      "desc": "Descubre la moto eléctrica que revolucionará tu forma de moverte por la ciudad. Equipada con un potente motor de 1500W y una autonomía de hasta 75 km, ofrece el equilibrio perfecto entre eficiencia, rendimiento y seguridad. Incorpora sistema de frenos con discos, diseño reforzado con parachoques, su pantalla integra un diseño inteligente para una experiencia más simple. Disponible en elegante gris oscuro, un sofisticado plateado y un tono crema, es la compañera ideal para quienes buscan aventura, libertad y protección en cada recorrido.",
      "specs": {
        "Motor": "1500W",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 232,
      "slug": "moto-mx6",
      "name": "Moto MX6",
      "cat": "motos",
      "catLabel": "Scooter Moped",
      "price": 5800,
      "discount": 301,
      "image": "assets/img/products/232.jpg",
      "desc": "Modelo Greenline futurista con motor de 1500W de alta potencia y frenos de discos ventilados. Además cuenta con parlante integrado con bluetooth; su diseño clásico y atractivo incluye luces LED que realzan su estilo moderno.",
      "specs": {
        "Motor": "1500W",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 235,
      "slug": "moto-freedom-2500w",
      "name": "Moto Freedom 2500W",
      "cat": "motos",
      "catLabel": "Deportivos",
      "price": 5300,
      "discount": 301,
      "image": "assets/img/products/235.jpg",
      "desc": "Vive la potencia de un motor de 2500 W y batería de 72V 32Ah, que te lleva a una velocidad máxima de 70 km/h. Equipada con frenos de disco adelante y atrás para mayor seguridad, la Freedom es ideal para moverte por la ciudad con estilo.",
      "specs": {
        "Motor": "2500W",
        "Batería": "72V32Ah",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 224,
      "slug": "moto-deportiva-v10-aro-17-3000w",
      "name": "Moto Deportiva V10, Aro 17 3000W",
      "cat": "motos",
      "catLabel": "Deportivos",
      "price": 8300,
      "discount": 301,
      "image": "assets/img/products/224.jpg",
      "desc": "Vive la potencia urbana con su motor de 3000 W y batería de 72V 45Ah, que te lleva a una velocidad máxima de 75 km/h. Equipada con frenos de disco adelante y atrás para mayor seguridad, pantalla interactiva, alarma, direccionales y asiento adicional para un pasajero. Con un diseño compacto y deportivo (216 cm de largo), la V10 es ideal para moverte por la ciudad con estilo y libertad.",
      "specs": {
        "Motor": "3000W",
        "Batería": "72V45Ah",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 245,
      "slug": "moto-tailg-m1-plus",
      "name": "Moto TAILG M1 Plus",
      "cat": "motos",
      "catLabel": "Scooter Vintage",
      "price": 3900,
      "discount": 201,
      "image": "assets/img/products/245.jpg",
      "desc": "La TAILG M1 Plus es la versión mejorada de la clásica TAILG M1. Incorpora motor de 1000W, batería plomo grafeno 72V y cajuela posterior integrada, ofreciendo mayor potencia, autonomía y practicidad para la movilidad urbana.",
      "specs": {
        "Motor": "1000W",
        "Tiempo de carga": "40 PSI AIRE"
      }
    },
    {
      "id": 244,
      "slug": "moto-tailg-n6-super-s",
      "name": "Moto TAILG N6 Super S",
      "cat": "motos",
      "catLabel": "Scooter Vintage",
      "price": 4100,
      "discount": 201,
      "image": "assets/img/products/244.jpg",
      "desc": "Motor 1200W, batería de plomo grafeno 72V 23Ah, 65 km/h, brinda hasta 80 km de autonomía. Integra tecnología avanzada: NFC, retroceso, velocidad crucero y empuje asistido, TCS y el freno regenerativo optimizan la estabilidad y eficiencia energética. Guantera de 35L bajo el asiento, iluminación 360° con luces ambientales laterales, el timón estilo avión y los frenos de disco delantero y posterior.",
      "specs": {
        "Motor": "1200W",
        "Batería": "72V23Ah",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 220,
      "slug": "moto-tailg-f7-super-s",
      "name": "Moto TAILG F7 Super S",
      "cat": "motos",
      "catLabel": "Scooter Moped",
      "price": 5300,
      "discount": 301,
      "image": "assets/img/products/220.jpg",
      "desc": "La TAILG F7 ofrece potencia y autonomía con su motor de 1500W y batería de plomo grafeno 72V35Ah. Alcanza 65 km/h y hasta 80 km de recorrido. Incorpora doble freno de disco, amortiguadores hidráulicos, faro de doble lente, pantalla digital de 8” y llantas aro 12. Con gran guantera bajo el asiento y velocidad crucero, brinda seguridad, comodidad y tecnología en cada viaje.",
      "specs": {
        "Motor": "1500W",
        "Batería": "72V35Ah",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 234,
      "slug": "moto-v9-pro",
      "name": "Moto V9 PRO",
      "cat": "motos",
      "catLabel": "Scooter Moped",
      "price": 3900,
      "discount": 201,
      "image": "assets/img/products/234.jpg",
      "desc": "Moto eléctrica urbana, silenciosa y ecológica, equipada con batería de grafeno 72V 23Ah y motor de 1200W, ideal para el uso diario, con ahorro en combustible y mantenimiento.",
      "specs": {
        "Motor": "1200W",
        "Batería": "72V23Ah",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 252,
      "slug": "trimoto-tailg-sunny",
      "name": "Trimoto TAILG Sunny",
      "cat": "trimotos",
      "catLabel": "Bateria Plomo Acido",
      "price": 4300,
      "discount": 201,
      "image": "assets/img/products/252.jpg",
      "desc": "La Trimoto Sunnny está equipada con un motor de 500W, capaz de alcanzar una velocidad máxima de 35 km/h, ofreciendo un manejo eficiente y cómodo para el uso diario. Incorpora baterías de plomo ácido con grafeno de 60V 23Ah, brindando una autonomía de hasta 65 km por carga. Cuenta con sistema de retroceso, cajuela posterior de 25L y un amplio espacio de almacenamiento de 20L debajo del asiento para mayor practicidad. Además, incluye una moderna pantalla integrada de 7”, proporcionando una mejor experiencia de conducción.",
      "specs": {
        "Motor": "500W",
        "Batería": "60V23Ah",
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 250,
      "slug": "trimoto-tm6-pro-v26",
      "name": "Trimoto TM6 PRO V26",
      "cat": "trimotos",
      "catLabel": "Bateria Plomo Acido",
      "price": 4550,
      "discount": 250,
      "image": "assets/img/products/250.jpg",
      "desc": "La GreenLine TM6 Pro es una trimoto eléctrica versátil con techo protector y 3 asientos transformables, ideal para paseos familiares. Cuenta con un motor de 800W, autonomía de hasta 45 km y velocidad de 22±3 km/h, ofreciendo un viaje potente y estable gracias a sus llantas de aro 10. Destaca por su seguridad total con alarma antirrobo (bloqueo de motor), freno de mano antideslizante y función de Parking temporal. Incluye luces direccionales, reversa, canasta de carga y dos controles inalámbricos, combinando comodidad y protección en un diseño compacto.",
      "specs": {
        "Velocidad": "22±3 km/h",
        "Asientos": "3",
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 256,
      "slug": "trimoto-tc-bus-1800w-5-pasajeros",
      "name": "Trimoto TC-BUS 1800W, 5 PASAJEROS",
      "cat": "trimotos",
      "catLabel": "Bateria Plomo Acido",
      "price": 8800,
      "discount": 301,
      "image": "assets/img/products/256.jpg",
      "desc": "El GreenLine TC-BUS (2026) es una trimoto eléctrica diseñada para el transporte cómodo de hasta 4 pasajeros bajo techo. Está disponible en tres atractivas combinaciones de color. Equipado con un potente motor de 1800W y batería de 72V 58Ah, alcanza una velocidad de 40 km/h y soporta hasta 800 kg de carga, siendo la solución más compacta y rentable para transporte.",
      "specs": {
        "Motor": "1800W",
        "Batería": "72V58Ah",
        "Velocidad": "40 km/h",
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 246,
      "slug": "trimoto-tailg-n3",
      "name": "Trimoto TAILG N3",
      "cat": "trimotos",
      "catLabel": "Bateria Plomo Acido",
      "price": 4900,
      "discount": 301,
      "image": "assets/img/products/246.jpg",
      "desc": "La Trimoto N3 incorpora un motor de 500W, permitiendo alcanzar una velocidad máxima de 40 km/h para una conducción práctica y eficiente. Equipada con baterías de plomo ácido con grafeno de 60V 23Ah, ofrece una autonomía de hasta 75 km por carga. Cuenta con sistema de retroceso, velocidades alta y baja, además de una amplia zona posterior y cajuela para mayor capacidad de almacenamiento. También incluye una moderna pantalla integrada de 5.5”, brindando información clara y una mejor experiencia de manejo.",
      "specs": {
        "Motor": "500W",
        "Batería": "60V23Ah",
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 203,
      "slug": "trimoto-yp8-plus-1500w-con-camara-retroceso",
      "name": "Trimoto YP8 PLUS, 1500W con Cámara retroceso",
      "cat": "trimotos",
      "catLabel": "Bateria Plomo Acido",
      "price": 6300,
      "discount": 301,
      "image": "assets/img/products/203.jpg",
      "desc": "Trimoto de paseo, Batería de Plomo Acido 72V20AH, Motor 1500W, velocidad 35km/h y rinde autonomia de 50km, capacidad de carga 250kAsientos grandes, Freno de Pie, Disco de freno delantero, Freno de Mano Anti-Deslizar, Luz Intermitente, Luz Direccional, Función Retroceso con camara. Incluye ROOSTER",
      "specs": {
        "Motor": "1500W",
        "Batería": "72V20AH",
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 258,
      "slug": "trimoto-xy-1000w-v26",
      "name": "Trimoto XY, 1000W V26",
      "cat": "trimotos",
      "catLabel": "Bateria Plomo Acido",
      "price": 4250,
      "discount": 251,
      "image": "assets/img/products/258.jpg",
      "desc": "Trimoto de paseo, Batería de Plomo Grafeno 60V20AH, Motor 1000W, velocidad 35km/h y rinde autonomia de 50 A 55km, capacidad de carga 170kAsientos grande Posterior, Asiento para niño, Freno de Pie, Freno de Mano Anti-Deslizar, Luz Intermitente, Luz Direccional, Función Retroceso. Incluye ROOSTER.",
      "specs": {
        "Motor": "1000W",
        "Batería": "60V20AH",
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 266,
      "slug": "mini-carguero-tc2-110a-electrico",
      "name": "MINI CARGUERO TC2-110A ELECTRICO",
      "cat": "cargueros",
      "catLabel": "Cargueros",
      "price": 5300,
      "discount": 201,
      "image": "assets/img/products/266.jpg",
      "desc": "El Carguero Eléctrico GreenLine TC2-110A es una trimoto 100% ecológica con motor de 800W y batería de 60V 32Ah, ideal para tus entregas diarias. Su chasis reforzado, transmisión de alto torque y llantas de 3.0-12 aseguran gran capacidad de carga y total estabilidad. Además, ofrece un manejo cómodo, seguro y entretenido gracias a su asiento amplio, parlantes con Bluetooth, función de retroceso y sistema de doble freno.",
      "specs": {
        "Motor": "800W",
        "Batería": "60V32Ah",
        "Presión de llantas": "45"
      }
    },
    {
      "id": 263,
      "slug": "carguero-e-cargo-3-electrico",
      "name": "CARGUERO E-CARGO 3 ELECTRICO",
      "cat": "cargueros",
      "catLabel": "Cargueros",
      "price": 7300,
      "discount": 301,
      "image": "assets/img/products/263.jpg",
      "desc": "Carguero Eléctrico modelo E-CARGO 3, Batería de Plomo 60V45AH, Motor 1200W, Velocidad Máx. 35 km/h, Y una Autonomia hasta 60km, Sistema de Transmisión para Alto Torque, Luces Direccionales y 3 velocidades más retroceso.",
      "specs": {
        "Motor": "1200W",
        "Batería": "60V45AH",
        "Velocidad": "35 km/h",
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 259,
      "slug": "carguero-t2-2000w-electrico",
      "name": "CARGUERO T2 2000W ELECTRICO",
      "cat": "cargueros",
      "catLabel": "Cargueros",
      "price": 7200,
      "discount": 201,
      "image": "assets/img/products/259.jpg",
      "desc": "Carguero con Batería de Plomo 72V 68AH, Motor potente de 2000W, Velocidad de 38 km/h, Autonomia hasta 60KM, Sistema hidraulico, Luces Direccionales, Rouster para subidas, Medidas de cajón 160 x 110 x 45 cm, incluye, capacidad de carga de 800kg",
      "specs": {
        "Motor": "2000W",
        "Batería": "72V68AH",
        "Velocidad": "38 km/h",
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 254,
      "slug": "carguero-t1-volquete-1000k-electrico",
      "name": "CARGUERO T1, Volquete 1000K ELECTRICO",
      "cat": "cargueros",
      "catLabel": "Cargueros",
      "price": 8800,
      "discount": 0,
      "image": "assets/img/products/254.jpg",
      "desc": "Carguero con Batería de Plomo 72V 68AH, Motor potente de 1800W, Velocidad de 38 km/h, Autonomia hasta 60KM, Sistema hidraulico, Luces Direccionales, Rouster para subidas, Medidas de cajón 180 x 130 x 45 cm, incluye Radio/ Bluetooth, capacidad de carga de 1000kgFacilita el trabajo pesado con nuestro Volquete Eléctrico de 1 Tonelada. Sistema de elevación hidráulico y motor de alta tracción para construcción o agro.",
      "specs": {
        "Motor": "1800W",
        "Batería": "72V68AH",
        "Velocidad": "38 km/h",
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 243,
      "slug": "carguero-tc2-180a-electrico",
      "name": "CARGUERO TC2-180A ELECTRICO",
      "cat": "cargueros",
      "catLabel": "Cargueros",
      "price": 8300,
      "discount": 301,
      "image": "assets/img/products/243.jpg",
      "desc": "El Carguero Eléctrico GreenLine TC2-180A destaca por su imponente diseño con tolva basculante de gran capacidad y un robusto chasis con llantas todoterreno. Incorpora un parabrisas acrílico alto para protección del piloto, asiento ergonómico de doble nivel con defensas laterales y un avanzado sistema de iluminación LED con barra lineal integrada. Es la herramienta de trabajo definitiva, potente y segura, diseñada para el transporte comercial pesado y eficiente en la ciudad.",
      "specs": {
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 199,
      "slug": "carguero-tc2-160-power-pro-electrico",
      "name": "CARGUERO TC2-160 POWER PRO ELECTRICO",
      "cat": "cargueros",
      "catLabel": "Cargueros",
      "price": 8500,
      "discount": 301,
      "image": "assets/img/products/199.jpg",
      "desc": "Carguero con Batería de Plomo 60V 58AH, Motor potente de 1800W, Velocidad de 22±3 km/h, Sistema de Transmisión DUAL para Alto Torque , Luces Direccionales. Medidas de cajón 160 x 110 x 120 cm, capacidad de carga de 500kg",
      "specs": {
        "Motor": "1800W",
        "Batería": "60V58AH",
        "Velocidad": "22±3 km/h",
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 268,
      "slug": "bicimoto-vmp-s4-pro",
      "name": "BICIMOTO VMP S4 PRO",
      "cat": "bicimotos",
      "catLabel": "Bateria Plomo Acido",
      "price": 2500,
      "discount": 201,
      "image": "assets/img/products/268.jpg",
      "desc": "Batería de Plomo Grafeno 48V23AH, Motor 500W, Velocidad máx De 25 km/h, Autonomía 35 – 50 km, posapié ergonómico , control Inalámbrico, canasta y guanteras.",
      "specs": {
        "Motor": "500W",
        "Batería": "48V23AH",
        "Velocidad": "25 km/h",
        "Autonomía": "35 – 50 km",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 253,
      "slug": "bicimoto-vmp-s9-60v20ah",
      "name": "Bicimoto VMP S9, 60V20AH",
      "cat": "bicimotos",
      "catLabel": "Bateria Plomo Acido",
      "price": 2450,
      "discount": 151,
      "image": "assets/img/products/253.jpg",
      "desc": "La GreenLine VMP S9 destaca por su diseño robusto y su potencia superior, equipada con un motor de 500W y una batería de 60V20AH que garantizan un desempeño ágil en cualquier ruta urbana. Su estética impactante, con defensas reforzadas y un faro LED dual, se combina con la comodidad de su sistema biplaza con respaldo ergonómico y una amplia canasta frontal para tus pertenencias. Es un vehículo diseñado para la máxima eficiencia, ofreciendo velocidad crucero, luces direccionales completas y una seguridad integral mediante su sistema de alarma con control inalámbrico. Con la S9, obtienes la robustez de una motocicleta pequeña con la practicidad de una bicimoto, ideal para quienes buscan potencia, estilo y confort en sus traslados diarios.",
      "specs": {
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 227,
      "slug": "bicimoto-vmp-p01",
      "name": "Bicimoto VMP P01",
      "cat": "bicimotos",
      "catLabel": "Bateria Plomo Acido",
      "price": 2100,
      "discount": 201,
      "image": "assets/img/products/227.jpg",
      "desc": "Batería de Plomo 48V20AH, Motor 500W, Velocidad máx De 22±3 km/h, Autonomía 35 – 45 km, posapié ergonómico , control Inalámbrico, canasta y guanteras.",
      "specs": {
        "Motor": "500W",
        "Batería": "48V20AH",
        "Velocidad": "22±3 km/h",
        "Autonomía": "35 – 45 km",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 212,
      "slug": "bicimoto-vmp-luyuan-zs75-b-litio-extraible",
      "name": "Bicimoto VMP LUYUAN ZS75, B. Litio Extraíble",
      "cat": "bicimotos",
      "catLabel": "Bateria Litio",
      "price": 4250,
      "discount": 251,
      "image": "assets/img/products/212.jpg",
      "desc": "Batería de Litio Extraíble 48V24AH, Motor 800W, Velocidad máx. 32km/h, Autonomía 60 – 80 km, Bloqueo de Motor, Sistema NFC, Alarma.",
      "specs": {
        "Motor": "800W",
        "Batería": "48V24AH",
        "Autonomía": "60 – 80 km",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 28,
      "slug": "bicicleta-electrica-plegable-fl2-b-litio-extraible",
      "name": "Bicicleta Eléctrica Plegable FL2, B. Litio Extraíble",
      "cat": "bicimotos",
      "catLabel": "Vmps, Bicimotos, Bios",
      "price": 2300,
      "discount": 151,
      "image": "assets/img/products/28.jpg",
      "desc": "Plegable, batería extraíble, litio 36V 8AH, autonomía 30 – 35 km , velocidad crucero, Velocidad 25 km/h, sistema de 7 cambios SHIMANO, aro 20, faro LED, asiento regulable, claxon, luz freno y dos juego de llaves.",
      "specs": {
        "Velocidad": "25 km/h",
        "Autonomía": "30 – 35 km",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 184,
      "slug": "bicimoto-vmp-t4-b-litio-extraible",
      "name": "Bicimoto VMP T4, B. Litio Extraíble",
      "cat": "bicimotos",
      "catLabel": "Baterias Litio",
      "price": 3800,
      "discount": 201,
      "image": "assets/img/products/184.jpg",
      "desc": "Batería de Litio Extraíble 48V24AH, Motor 650W, Velocidad de 22±3 km/h, Autonomía 60 – 70 km, Puerto USB en la guantera y Maletera amplia.",
      "specs": {
        "Motor": "650W",
        "Batería": "48V24AH",
        "Velocidad": "22±3 km/h",
        "Autonomía": "60 – 70 km",
        "Presión de llantas": "40 PSI AIRE"
      }
    },
    {
      "id": 217,
      "slug": "cuatrimoto-e-quad-electrica",
      "name": "Cuatrimoto E-QUAD Eléctrica",
      "cat": "cuatrimotos",
      "catLabel": "CUATRIMOTOS",
      "price": 2200,
      "discount": 201,
      "image": "assets/img/products/217.jpg",
      "desc": "Cuatrimoto eléctrico compacto y ágil, ideal para recorridos cortos y uso recreativo. Cuenta con motor de 1000W, transmisión 100% eléctrica y batería de 48V de plomo ácido, que ofrece una autonomía aproximada de hasta 15 km en condiciones óptimas. Incorpora frenos de disco delanteros y posteriores, suspensión delantera con doble amortiguador independiente y monoshock posterior, brindando estabilidad y control. Soporta una carga máxima de 45 kg y monta neumáticos anchos para mejor tracción en distintos terrenos.",
      "specs": {
        "Presión de llantas": "25 PSI AIRE"
      }
    },
    {
      "id": 42,
      "slug": "cuatrimoto-atv-019e-electrica",
      "name": "Cuatrimoto ATV 019E Eléctrica",
      "cat": "cuatrimotos",
      "catLabel": "Cuatrimotos",
      "price": 5600,
      "discount": 601,
      "image": "assets/img/products/42.jpg",
      "desc": "Cuatrimoto de paseo, Batería de Plomo Acido 60V20AH, Motor 1200W, Velocidad 45km/h, Autonomia 50km, Freno de Mano Anti-Deslizar, Luz Direccional, Función Retroceso.",
      "specs": {
        "Motor": "1200W",
        "Batería": "60V20AH",
        "Velocidad": "45km/h",
        "Autonomía": "50km",
        "Presión de llantas": "25 PSI AIRE"
      }
    },
    {
      "id": 198,
      "slug": "casco-g502-doble-visor-abierto",
      "name": "Casco G502 Doble Visor Abierto",
      "cat": "accesorios",
      "catLabel": "Cascos",
      "price": 160,
      "discount": 0,
      "image": "assets/img/products/198.jpg",
      "desc": "Casco Doble Visor, tipo Abierto, desmontable para lavar fácilmente, diseño aerodinámico con entradas de aire para un viaje fresco y hebilla de liberación rápida..",
      "specs": {}
    },
    {
      "id": 196,
      "slug": "casco-bicimoto-vmp-c01",
      "name": "Casco Bicimoto VMP C01",
      "cat": "accesorios",
      "catLabel": "Cascos",
      "price": 90,
      "discount": 0,
      "image": "assets/img/products/196.jpg",
      "desc": "Casco con visera transparente, de triple capa con visera transparente, seguro, cómodo, ligero y resistente, ideal para riders urbanos y recreativos.",
      "specs": {}
    },
    {
      "id": 193,
      "slug": "casco-certificado-dot",
      "name": "Casco Certificado DOT",
      "cat": "accesorios",
      "catLabel": "Cascos",
      "price": 220,
      "discount": 0,
      "image": "assets/img/products/193.jpg",
      "desc": "Diseño de una sola pieza, para mayor protección de la cara, menton y la cabeza, Recomendado para uso deportivoDisponible en talla XL",
      "specs": {}
    },
    {
      "id": 185,
      "slug": "cargador-puerto-tailg-72v3a-4a5a",
      "name": "Cargador Puerto TAILG 72V3A (4A,5A)",
      "cat": "accesorios",
      "catLabel": "Cargadores",
      "price": 199,
      "discount": 0,
      "image": "assets/img/products/185.jpg",
      "desc": "Aplica para los modelos con puerto TAILG, los que equipan con bateria de 72V20AH, 72V22AH, de plomo acido o plomo con tecnología grafeno.",
      "specs": {
        "Batería": "72V20AH",
        "Tiempo de carga": "6 A 8 HORAS"
      }
    },
    {
      "id": 72,
      "slug": "12v12ah-bateria-de-plomo-acido-kit-4-und",
      "name": "12V12AH Batería de plomo ácido, KIT 4 UND",
      "cat": "accesorios",
      "catLabel": "Baterias",
      "price": 550,
      "discount": 0,
      "image": "assets/img/products/72.jpg",
      "desc": "Batería plomo ácido 12V12AH para bicimoto o moto eléctrica. Tiempo de vida entre 300 a 400 ciclos.",
      "specs": {
        "Batería": "12V12AH",
        "Vida útil": "350 A 500 CICLOS"
      }
    },
    {
      "id": 264,
      "slug": "parlante-bluetooth-portatil-moto",
      "name": "Parlante Bluetooth Portatil Moto",
      "cat": "accesorios",
      "catLabel": "Seguridad",
      "price": 100,
      "discount": 0,
      "image": "assets/img/products/264.jpg",
      "desc": "INFORMACIÓN ● Parlante Bluetooth Inalámbrico● Para bicicletas, motos y scooters● Resistencia al agua IPX7● Color negro● Soporte Incluido● Hasta 3.5 horas de reproducción● LED RGB● Bluetooth 6.0● Modo radio FM● Tarjeta Micro SD● Modo TWS",
      "specs": {}
    },
    {
      "id": 70,
      "slug": "300-8-llanta-trimoto-cst",
      "name": "3.00-8 Llanta Trimoto CST",
      "cat": "accesorios",
      "catLabel": "Llantas",
      "price": 130,
      "discount": 0,
      "image": "assets/img/products/70.jpg",
      "desc": "Llanta marca CST para trimotos eléctricas TM4, TM6, TM8",
      "specs": {
        "Presión de llantas": "45 PSI AIRE"
      }
    },
    {
      "id": 187,
      "slug": "maleta-delivery-vmp",
      "name": "Maleta Delivery VMP",
      "cat": "accesorios",
      "catLabel": "Seguridad",
      "price": 120,
      "discount": 0,
      "image": "assets/img/products/187.jpg",
      "desc": "Maleta delivery térmica, Bolsillo de mica delantero, ASA DE HOMBRO Y MANO",
      "specs": {}
    }
  ]
};
