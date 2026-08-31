// Datos de demostración para maquetado y prueba de interfaz.
// Este contenido será reemplazado por información real y verificada en una etapa posterior.
export type Lugar = {
  id: number;
  nombre: string;
  categoria: string;
  tipo: string;
  descripcion: string;
  direccion: string;
  telefono: string;
  whatsapp: string;
  instagram: string;
  web: string;
  maps: string;
  imagen: string;
  destacado?: boolean;
  horario?: string;
  localidad?: string;
  verificado?: boolean;
  fechaActualizacion?: string;
  demo?: boolean;
  registroMunicipal?: boolean;
  servicios?: string[];
};

export const categorias = [
  { nombre: "Alojamientos", slug: "alojamientos" },
  { nombre: "Gastronomía", slug: "gastronomia" },
  { nombre: "Agencias de turismo", slug: "agencias-de-turismo" },
  { nombre: "Museos", slug: "museos" },
  { nombre: "Farmacias", slug: "farmacias" },
  { nombre: "Supermercados", slug: "supermercados" },
  { nombre: "Bodegas", slug: "bodegas" },
  { nombre: "Servicios", slug: "servicios" },
  { nombre: "Salud", slug: "salud" },
  { nombre: "Información útil", slug: "informacion-util" },
] as const;

const lugaresDemo: Lugar[] = [
  {
    id: 1,
    nombre: "Cabañas del Sol",
    categoria: "Alojamientos",
    tipo: "Cabañas",
    descripcion: "Ejemplo de alojamiento para probar la interfaz del directorio. Este contenido será reemplazado por información real y verificada.",
    direccion: "Calle Demo 123, Sector Demo, Cafayate, Salta",
    telefono: "+54 9 000 000-0000",
    whatsapp: "5490000000000",
    instagram: "@demo.cafayate",
    web: "https://guia-cafayate-demo.local",
    maps: "https://maps.google.com/?q=Cafayate+Sector+Demo",
    imagen:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    destacado: true,
    horario: "Check-in 14:00 - Check-out 10:00",
    localidad: "Cafayate, Salta",
    verificado: false,
    fechaActualizacion: "2026-08-12",
    demo: true,
  },
  {
    id: 2,
    nombre: "La Cosecha Wine Hotel",
    categoria: "Alojamientos",
    tipo: "Hotel",
    descripcion: "Ejemplo de hotel de prueba para validar maquetado y flujo de navegación sin representar un negocio real.",
    direccion: "Avenida Demo 480, Barrio Demo, Cafayate",
    telefono: "+54 9 000 000-0000",
    whatsapp: "5490000000001",
    instagram: "@demo.cafayate",
    web: "https://guia-cafayate-demo.local",
    maps: "https://maps.google.com/?q=Cafayate+Barrio+Demo",
    imagen:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    destacado: true,
    horario: "Todos los días, 24 hs",
    localidad: "Cafayate, Salta",
    verificado: false,
    fechaActualizacion: "2026-08-12",
    demo: true,
  },
  {
    id: 3,
    nombre: "Bodega El Valle",
    categoria: "Turismo",
    tipo: "Bodega",
    descripcion: "Registro de ejemplo para probar la categoría de turismo y la presentación visual de experiencias de la zona.",
    direccion: "Ruta Demo 68, Valle Demo, Cafayate",
    telefono: "+54 9 000 000-0000",
    whatsapp: "5490000000002",
    instagram: "@demo.cafayate",
    web: "https://guia-cafayate-demo.local",
    maps: "https://maps.google.com/?q=Cafayate+Valle+Demo",
    imagen:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
    destacado: true,
    horario: "Lun a Dom, 10:00 - 18:00",
    localidad: "Cafayate, Salta",
    verificado: false,
    fechaActualizacion: "2026-08-12",
    demo: true,
  },
  {
    id: 4,
    nombre: "Café del Viento",
    categoria: "Gastronomía",
    tipo: "Cafetería",
    descripcion: "Ejemplo de lugar gastronómico para validar el diseño del listado y la experiencia de detalle del negocio.",
    direccion: "Belgrano Demo 230, Centro Demo, Cafayate",
    telefono: "+54 9 000 000-0000",
    whatsapp: "5490000000003",
    instagram: "@demo.cafayate",
    web: "https://guia-cafayate-demo.local",
    maps: "https://maps.google.com/?q=Cafayate+Centro+Demo",
    imagen:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    destacado: true,
    horario: "Lun a Dom, 08:00 - 20:00",
    localidad: "Cafayate, Salta",
    verificado: false,
    fechaActualizacion: "2026-08-12",
    demo: true,
  },
  {
    id: 5,
    nombre: "Parrilla de la Plaza",
    categoria: "Gastronomía",
    tipo: "Parrilla",
    descripcion: "Ejemplo de restaurante para probar el formato del listado y los detalles de cada negocio en la interfaz.",
    direccion: "Plaza Demo 112, Cafayate",
    telefono: "+54 9 000 000-0000",
    whatsapp: "5490000000004",
    instagram: "@demo.cafayate",
    web: "https://guia-cafayate-demo.local",
    maps: "https://maps.google.com/?q=Cafayate+Plaza+Demo",
    imagen:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    horario: "Lun a Dom, 12:00 - 23:30",
    localidad: "Cafayate, Salta",
    verificado: false,
    fechaActualizacion: "2026-08-12",
    demo: true,
  },
  {
    id: 6,
    nombre: "Vino y Artesanías",
    categoria: "Comercios",
    tipo: "Artesanías",
    descripcion: "Registro de ejemplo para comprobar la visualización de comercios locales dentro del directorio.",
    direccion: "Mitre Demo 315, Cafayate",
    telefono: "+54 9 000 000-0000",
    whatsapp: "5490000000005",
    instagram: "@demo.cafayate",
    web: "https://guia-cafayate-demo.local",
    maps: "https://maps.google.com/?q=Cafayate+Mitre+Demo",
    imagen:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    horario: "Lun a Dom, 09:00 - 19:00",
    localidad: "Cafayate, Salta",
    verificado: false,
    fechaActualizacion: "2026-08-12",
    demo: true,
  },
  {
    id: 7,
    nombre: "Remis Valle Sur",
    categoria: "Servicios",
    tipo: "Remises",
    descripcion: "Ejemplo de servicio de traslado para probar la categoría de servicios y la navegación por detalle de negocio.",
    direccion: "Terminal Demo, Cafayate",
    telefono: "+54 9 000 000-0000",
    whatsapp: "5490000000006",
    instagram: "@demo.cafayate",
    web: "https://guia-cafayate-demo.local",
    maps: "https://maps.google.com/?q=Cafayate+Terminal+Demo",
    imagen:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
    horario: "24 hs por reservas",
    localidad: "Cafayate, Salta",
    verificado: false,
    fechaActualizacion: "2026-08-12",
    demo: true,
  },
  {
    id: 8,
    nombre: "Farmacia del Valle",
    categoria: "Farmacias",
    tipo: "Farmacia",
    descripcion: "Dato de ejemplo para probar la categoría de salud dentro del portal sin representar un establecimiento real.",
    direccion: "San Martín Demo 620, Cafayate",
    telefono: "+54 9 000 000-0000",
    whatsapp: "5490000000007",
    instagram: "@demo.cafayate",
    web: "https://guia-cafayate-demo.local",
    maps: "https://maps.google.com/?q=Cafayate+San+Martin+Demo",
    imagen:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
    horario: "Lun a Dom, 08:00 - 22:00",
    localidad: "Cafayate, Salta",
    verificado: false,
    fechaActualizacion: "2026-08-12",
    demo: true,
  },
  {
    id: 9,
    nombre: "Municipalidad de Cafayate",
    categoria: "Información útil",
    tipo: "Municipalidad",
    descripcion: "Ejemplo de información útil para validar el contenido informativo más general del portal.",
    direccion: "Avenida Demo 100, Cafayate",
    telefono: "+54 9 000 000-0000",
    whatsapp: "5490000000008",
    instagram: "@demo.cafayate",
    web: "https://guia-cafayate-demo.local",
    maps: "https://maps.google.com/?q=Cafayate+Municipalidad+Demo",
    imagen:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    horario: "Lun a Vie, 08:00 - 17:00",
    localidad: "Cafayate, Salta",
    verificado: false,
    fechaActualizacion: "2026-08-12",
    demo: true,
  },
  {
    id: 10,
    nombre: "Ciclismo Valle Adentro",
    categoria: "Turismo",
    tipo: "Alquiler de bicicletas",
    descripcion: "Dato de ejemplo para validar la categoría de turismo activo dentro del portal sin afirmar una actividad real.",
    direccion: "Avenida Demo 255, Cafayate",
    telefono: "+54 9 000 000-0000",
    whatsapp: "5490000000009",
    instagram: "@demo.cafayate",
    web: "https://guia-cafayate-demo.local",
    maps: "https://maps.google.com/?q=Cafayate+Avenida+Demo",
    imagen:
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=1200&q=80",
    horario: "Lun a Dom, 09:00 - 18:00",
    localidad: "Cafayate, Salta",
    verificado: false,
    fechaActualizacion: "2026-08-12",
    demo: true,
  },
];

const imagenAlojamiento =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80";

function registroMunicipal(
  id: number,
  nombre: string,
  tipo: string,
  direccion: string,
  telefono: string,
  servicios: string[],
  web = "",
): Lugar {
  return {
    id,
    nombre,
    categoria: "Alojamientos",
    tipo,
    descripcion: `Alojamiento incluido en la grilla municipal de Cafayate. ${servicios.slice(0, 3).join(", ")}.`,
    direccion,
    telefono,
    whatsapp: "",
    instagram: "",
    web,
    maps: `https://maps.google.com/?q=${encodeURIComponent(`${nombre}, Cafayate, Salta`)}`,
    imagen: imagenAlojamiento,
    localidad: "Cafayate, Salta",
    verificado: true,
    registroMunicipal: true,
    fechaActualizacion: "2026-06-30",
    servicios,
  };
}

// Fuente: "Grilla de Alojamientos de Cafayate", Municipalidad de Cafayate,
// actualización indicada en el documento: 30/06/2026.
export const alojamientosMunicipales: Lugar[] = [
  registroMunicipal(101, "Patios de Cafayate - Hotel & Wine Spa", "Hotel boutique", "Intersección RN 40 y RN 68", "3868 422 229 / 3868 412 686", ["Desayuno buffet", "pileta", "estacionamiento"], "https://www.patiosdecafayate.com"),
  registroMunicipal(102, "Hotel Grace Cafayate", "Hotel boutique", "Ruta Nacional 40, km 4340", "3868 427 000", ["Villas y suites", "spa", "piscina"], "https://www.gracehotels.com"),
  registroMunicipal(103, "Castillos de Cafayate", "Hotel boutique", "RN 68 km 18,5, Finca La Punilla", "3868 638 421", ["Desayuno", "piscina", "gastronomía"], "https://www.castillosdecafayate.com.ar"),
  registroMunicipal(104, "Villa Vicuña", "Hotel boutique", "Belgrano 76", "3868 422 145", ["Desayuno", "baño privado", "wi-fi"], "https://www.villavicuna.com.ar"),
  registroMunicipal(105, "La Casa de la Bodega", "Hotel boutique", "RN 68 km 18,5, Finca La Punilla", "3868 465 669", ["Desayunos", "piscina", "cochera"], "https://www.lacasadelabodega.com.ar"),
  registroMunicipal(106, "Iraola Hotel Boutique", "Hotel boutique", "Miguel Hurtado 128", "3868 408 444 / 3868 421 317", ["Desayuno buffet", "pileta", "estacionamiento"], "https://www.iraolahotel.ar"),
  registroMunicipal(107, "Luna de Cafayate", "Hotel boutique", "Barrio El Tránsito, manzana 4, lote 8", "381 4625143", ["Desayuno", "baño privado", "wi-fi"], "https://www.lunadecafayate.com.ar"),
  registroMunicipal(108, "Piattelli Wine Resort", "Hotel boutique", "RP 2, km 3", "261 405-8333 / 3868 455000", ["Piscina", "spa", "gastronomía"], "https://www.piattelliwineresort.com.ar"),
  registroMunicipal(109, "Alta La Luna - Tolombón", "Hotel", "RN 40, km 4326", "387 5824 501", ["Desayuno buffet", "spa", "pileta"]),
  registroMunicipal(110, "Portal del Santo", "Hotel", "Silverio Chavarría 250", "3868 422 500 / 3868 409128", ["Desayuno", "pileta", "cochera"], "https://www.portaldelsanto.com.ar"),
  registroMunicipal(111, "Hotel Asturias", "Hotel", "Av. Güemes Sur 154", "3868 421 328 / 3868 421 040", ["Desayuno", "spa", "gym"], "https://www.cafayateasturias.com"),
  registroMunicipal(112, "Wine Resort Viñas de Cafayate", "Hotel", "25 de Mayo s/n, Finca Calchaquí", "3868 452 883 / 3868 405024", ["Piscina", "restaurant gourmet", "pet friendly"], "https://www.cafayatewineresort.com"),
  registroMunicipal(113, "Hotel Los Sauces", "Hotel", "Calchaquí 62", "3868 421 158 / 3868 638925", ["Desayuno", "piscina", "gastronomía"], "https://www.hotellossaucescafayate.com"),
  registroMunicipal(114, "Hotel Sanidad Cafayate", "Hotel", "Calchaquí 30", "3868 422 022", ["Desayuno", "pileta", "cochera"], "https://www.hotelsanidadcafayate.com"),
  registroMunicipal(115, "Hotel Tinkunaku", "Hotel", "Calixto Mamaní 12", "387 4123 446", ["Desayuno", "wi-fi", "piscina"], "https://www.hoteltinkunaku.com"),
  registroMunicipal(116, "Hotel Asembal", "Hotel", "Gral. Güemes Norte esquina Calixto Mamaní", "3868 421 065", ["Desayuno", "cochera", "apto mascotas"]),
  registroMunicipal(117, "El Hospedaje", "Hotel", "Salta 13", "3868 421680 / 3868 403124", ["Desayuno", "wi-fi", "piscina"]),
  registroMunicipal(118, "Hotel Don Emilio", "Hotel", "Av. Güemes Norte 254", "3868 422093", ["Desayuno", "baño privado", "wi-fi"]),
  registroMunicipal(119, "Hotel Emperador", "Hotel", "Av. Güemes Sur 46", "3868 421268 / 3868 639222", ["Desayuno", "wi-fi", "teléfono"]),
  registroMunicipal(120, "Confort", "Hotel", "Av. Güemes Norte 232", "3868 421091", ["Baño privado", "TV", "wi-fi"], "https://www.chaletseis.com.ar"),
  registroMunicipal(121, "Hotel Real Cafayate", "Hotel", "Av. Güemes Sur 128", "387 3013610", ["Desayuno", "wi-fi", "pileta"]),
  registroMunicipal(122, "Munay", "Hotel", "Silverio Chavarría 64", "3868 421189", ["Desayuno", "cochera", "pileta"], "https://www.munayhotel.com.ar"),
  registroMunicipal(123, "Los Toneles", "Hotel", "Camila Quintana de Niño 38", "3868 422301 / 387 6059684", ["Desayuno", "pileta", "estacionamiento"], "https://www.lostoneleshotel.com.ar"),
  registroMunicipal(124, "Tía Florita", "Hotel", "Salta 59", "3868 421258", ["Desayuno", "cochera", "pileta"], "https://www.hosteriatiaflorita.com.ar"),
  registroMunicipal(125, "Vieja Posada", "Hotel", "Calixto Mamaní 87", "3868 422251 / 387 4107337", ["Desayuno buffet", "pileta", "gastronomía"]),
  registroMunicipal(126, "Piedra del Inca", "Cabañas", "Las Vertientes, lote 66", "381 4636697", ["Cabañas equipadas", "piscina", "quincho"], "https://www.piedradelinca.com"),
  registroMunicipal(127, "Cabañas Luna y Sol", "Cabañas", "9 de Julio 40", "3868 421 852", ["Cabañas equipadas", "piscina", "parrilla"], "https://www.cabaniascafayate.com"),
  registroMunicipal(128, "Pasillos del Viñedo", "Cabañas", "Barrio El Tránsito, manzana 3, lotes 7/8", "3868 401260", ["Cabañas equipadas", "piscina", "quincho"]),
  registroMunicipal(129, "Cabañas Shamballa", "Cabañas", "Ruta Provincial 68", "387 4470 075", ["Cabañas equipadas", "piscina", "parrilla"], "https://www.shamballacafayate.com.ar"),
  registroMunicipal(130, "Cabañas Las Marías", "Cabañas", "Intendente Brachieri 50", "3868 638869", ["Cabañas equipadas", "piscina", "quincho"]),
  registroMunicipal(131, "Cabañas Magnolia", "Cabañas", "Vicario Toscano 375", "3868 566 423", ["Cabañas equipadas", "pileta", "estacionamiento"]),
  registroMunicipal(132, "Cabañas Chalet Seis", "Cabañas", "Camila Quintana de Niño 170", "3868 462 472 / 3868 421091", ["Cabañas equipadas", "pileta", "apto mascotas"]),
  registroMunicipal(133, "Cabañas Don Celedonio", "Cabañas", "Banda de Abajo, Pasaje Santa María 61", "3868 412484", ["Cabañas equipadas", "pileta", "apto mascotas"]),
  registroMunicipal(134, "Cabañas Yamasu Huasi", "Cabañas", "San Martín 253", "387 4042534", ["Desayuno", "pileta", "parrilla"], "https://www.yamasuhuasi.com.ar"),
  registroMunicipal(135, "Domos del Viento", "Domos", "RN 68, km 14, lote 2", "3868 639646", ["Domos equipados", "naturaleza", "desayuno"]),
  registroMunicipal(136, "Camping Sindicato Luz y Fuerza", "Camping", "Ruta Nacional 40, medidor 55", "387 4875249", ["Zona de acampe", "asadores", "agua caliente"]),
  registroMunicipal(137, "Camping El Algarrobal", "Camping", "Ruta Nacional 40", "387 4158429", ["Zona de acampe", "asadores", "abierto enero y febrero"]),
  registroMunicipal(138, "Hospedaje San Cayetano", "Residencial", "Vicario Toscano 279", "387 3085555", ["Desayuno", "TV", "apto mascotas"]),
  registroMunicipal(139, "Hostal Benito", "Residencial", "Lerma 40", "381 4903 360", ["Baño privado", "aire acondicionado", "cocina"], "https://www.hosteldonbenito.com"),
  registroMunicipal(140, "Hostal Benjamín", "Residencial", "Catamarca 267", "3868 567 408 / 3868 400759", ["Pileta", "cocina", "apto mascotas"]),
  registroMunicipal(141, "Hostal San Jorge", "Residencial", "Calixto Mamaní 105", "3868 422 388", ["Desayuno", "TV", "wi-fi"]),
  registroMunicipal(142, "La Ramada", "Residencial", "Miguel Hurtado esquina Silverio Chavarría", "3868 422 452", ["Desayuno", "TV", "estacionamiento"]),
  registroMunicipal(143, "Cerro de la Cruz", "Residencial", "Colón esquina Coronel Santos", "3868 422 372 / 3868 400990", ["Desayuno", "estacionamiento", "apto mascotas"], "https://www.cerrodelacruzhotel.com.ar"),
  registroMunicipal(144, "Mirador del Valle", "Residencial", "Alvarado 550", "3868 422 014", ["Piscina", "zona de camping", "adaptado" ]),
  registroMunicipal(145, "Hostal Ñusta", "Residencial", "Catamarca 15", "3868 421 852", ["Desayuno", "TV", "wi-fi"], "https://www.aparthotelcafayate.com"),
  registroMunicipal(146, "Ensueño", "Residencial", "Rivadavia 222", "3868 411484", ["Desayuno", "baño privado", "wi-fi"]),
  registroMunicipal(147, "Altos del Valle", "Residencial", "San Lorenzo, manzana 3, casa 36", "3868 469 709 / 3868 414429", ["Desayuno", "wi-fi", "estacionamiento"]),
  registroMunicipal(148, "Tierra de Vinos", "Residencial", "Camila Quintana de Niño 160", "3868 421 359 / 387 4561074", ["Desayuno", "TV", "wi-fi"]),
  registroMunicipal(149, "Hostal del Suri", "Residencial", "Miguel Hurtado 127", "3868 454 492", ["Piscina", "solárium", "aire acondicionado"], "https://www.hostaldelsuri.com"),
  registroMunicipal(150, "Hostal Casa del Sol", "Residencial", "San Martín 285", "3868 405068", ["Desayuno", "estacionamiento", "apto mascotas"], "https://www.casadelsolcafayate.com.ar"),
  registroMunicipal(151, "Rusty'k Hostal", "Residencial", "Rivadavia 281", "3868 566 878 / 3868 422031", ["Baño privado", "TV", "aire acondicionado"], "https://www.rustykhostal.com.ar"),
  registroMunicipal(152, "Hostal Candelaria", "Residencial", "25 de Mayo 342", "3868 422 325 / 3868 452737", ["Baño privado", "TV", "aire acondicionado"], "https://www.candelariahostal.com.ar"),
  registroMunicipal(153, "Hostal del Valle", "Residencial", "San Martín 243", "3868 421 039 / 3868 416068", ["Baño privado", "TV", "wi-fi"]),
  registroMunicipal(154, "Residencial Docente Cafayate", "Residencial", "Güemes Norte 160", "3868 421 810 / 3868 405075", ["Alojamiento residencial", "Cafayate", "Salta"]),
  registroMunicipal(155, "Plaza", "Residencial", "Belgrano 9", "3868 422 025 / 381 6817788", ["Desayuno", "piscina", "estacionamiento"]),
  registroMunicipal(156, "El Balcón", "Residencial", "Pasaje 20 de Febrero 110", "3868 467 313 / 3868 457112", ["Baño privado", "aire acondicionado", "apto mascotas"]),
  registroMunicipal(157, "Cielito Lindo", "Residencial", "Vicario Toscano 151", "3407 513549", ["Desayuno", "cocina", "zona de picnic"]),
  registroMunicipal(158, "El Portal de las Viñas", "Residencial", "Ntra. Sra. del Rosario 155", "387 5758 000 / 3868 421098", ["Desayuno", "estacionamiento", "aire acondicionado"], "https://www.hostalportalvinias.com.ar"),
  registroMunicipal(159, "Shalom Hostal", "Residencial", "Av. Güemes Norte 352", "3868 422181", ["Alojamiento residencial", "Cafayate", "Salta"]),
  registroMunicipal(160, "Hostería Killa Cafayate", "Hostería", "Arnaldo Etchart 47", "3868 422 254", ["Piscina", "alquiler de bicicletas", "masajes"], "https://www.killacafayate.com.ar"),
  registroMunicipal(161, "Kallpa", "Hostería", "Belgrano 121", "3868 422 444 / 387 4829656", ["Desayuno", "aire acondicionado", "estacionamiento"], "https://www.kallpacafayate.com"),
  registroMunicipal(162, "Hospedaje Neny", "Hostería", "Vicario Toscano 235", "387 5100 037 / 3868 422578", ["Desayuno", "wi-fi", "aire acondicionado"]),
  registroMunicipal(163, "Mamaku Huasi", "Hostería", "Rivadavia 249/51", "3868 421 286 / 3868 455695", ["Desayuno", "quincho", "apto mascotas"]),
  registroMunicipal(164, "Hostal Amancay", "Hostería", "San Martín 554", "3868 421 765 / 387 5337695", ["Desayuno", "wi-fi", "aire acondicionado"]),
  registroMunicipal(165, "Portal del Valle", "Hostería", "Alvarado 357", "3868 639 272", ["Desayuno", "TV", "apto mascotas"]),
  registroMunicipal(166, "Lo de Silvia y José", "Hostería", "Pje. Ejército Argentino 58", "3868 422 439 / 3868 566 594", ["Desayuno", "wi-fi", "aire acondicionado"]),
  registroMunicipal(167, "Hostería La Montaña", "Hostería", "Camila Quintana de Niño 131", "3868 421 666 / 3868 408890", ["Desayuno", "estacionamiento", "aire acondicionado"]),
  registroMunicipal(168, "Rancho del Sol", "Hostería", "Chacabuco 120", "3868 421 415 / 387 5022025", ["Wi-fi", "baño privado", "aire acondicionado"], "https://www.ranchodelsol.com.ar"),
  registroMunicipal(169, "El Antigal", "Hostería", "12 de Octubre 265", "3868 422 154", ["Desayuno", "estacionamiento", "aire acondicionado"]),
  registroMunicipal(170, "Lo de Peñalba", "Hostería", "Nuestra Sra. del Rosario 73", "387 4158 361 / 3868 422213", ["Wi-fi", "baño privado", "aire acondicionado"], "https://www.hosterialodepeñalbacafayate.com.ar"),
  registroMunicipal(171, "Casa de Felisa", "Hostería", "Vicario Toscano 537", "387 5526 439 / 3868 468300", ["Wi-fi", "baño privado", "aire acondicionado"]),
  registroMunicipal(172, "Divina Presencia", "Hostería", "Pje. Jorge Vázquez 170", "3868 421 257 / 11 58154752", ["Desayuno", "wi-fi", "aire acondicionado"], "https://www.dphhostalcafayate.com.ar"),
  registroMunicipal(173, "Altos de la Pacha", "Hostería", "Arnaldo Etchart 190", "3868 422 253 / 3868 454674", ["Piscina", "estacionamiento", "apto mascotas"]),
  registroMunicipal(174, "Sol Naciente", "Hostería", "Vicario Toscano 378", "3868 421 308", ["Desayuno", "estacionamiento", "aire acondicionado"]),
  registroMunicipal(175, "Posada del Musiquero", "Hostería", "Barrio El Tránsito, manzana 9, 25", "3868 483811", ["Desayuno", "estacionamiento", "aire acondicionado"]),
  registroMunicipal(176, "Huaka", "Hostería", "Camila Quintana de Niño 130", "3868 455605", ["Desayuno", "lockers", "quincho"]),
  registroMunicipal(177, "La Morada", "Hostería", "Miguel Hurtado 111", "3868 422 094", ["Desayuno", "wi-fi", "aire acondicionado"]),
  registroMunicipal(178, "Texas Cafayate", "Hostería", "Banda de Arriba", "3868 464 010 / 3868 638153", ["Pileta", "aire acondicionado", "apto mascotas"]),
  registroMunicipal(179, "Hostería El Zaguán", "Hostería", "Güemes Norte 39", "3868 421695 / 3868 402357", ["Desayuno", "wi-fi", "cocina"]),
  registroMunicipal(180, "Álamo", "Hostería", "Calixto Mamaní 72", "3868 421400", ["Desayuno", "TV por cable", "calefacción"]),
  registroMunicipal(181, "Luna Vallista", "Hostería", "San Martín 162", "387 5352718", ["Desayuno", "caballos", "alojamiento rural"]),
  registroMunicipal(182, "Sala Estancia Chimpa", "Hostería", "Ruta 68, km 10", "387 4123990", ["Alojamiento rural", "Cafayate", "Salta"]),
  registroMunicipal(183, "Kamay Apart", "Apart hotel", "Pje. Jorge B. Vázquez 193", "3868 422 437", ["Cocina", "estacionamiento", "apto mascotas"], "https://www.kaymantacafayate.com.ar"),
  registroMunicipal(184, "Sommer y Sol", "Apart hotel", "Miguel Hurtado 129", "3868 400308 / 3868 459919", ["Cocina", "estacionamiento", "aire acondicionado"]),
  registroMunicipal(185, "Amaru Apart", "Apart hotel", "Barrio El Tránsito, manzana 1, lote 4", "3868 400429", ["Cocina", "quincho", "apto mascotas"]),
  registroMunicipal(186, "Cafayate Departamentos", "Apart hotel", "RN 40 km 4343, manzana 2, lote 34", "387 4590481", ["Cocina", "pileta", "quincho"]),
  registroMunicipal(187, "Nono Huasi", "Apart hotel", "Mitre 178", "387 5197068", ["Cocina", "TV", "aire acondicionado"]),
  registroMunicipal(188, "El Colonial", "Apart hotel", "Calixto Mamaní 132", "387 4680213", ["Cocina", "pileta", "espacios verdes"]),
  registroMunicipal(189, "Luna y Cumbres", "Apart hotel", "Chacabuco 330", "387 4429951", ["Departamentos equipados", "estacionamiento", "recibe mascotas"]),
  registroMunicipal(190, "Buenos Vientos Apartament", "Apart hotel", "Urbanización Wine Village 43", "387 2751111", ["Cocina equipada", "pileta", "parrilla"], "https://www.buenosapart.com.ar"),
  registroMunicipal(191, "Casa Santa Teresita", "Alquiler temporario", "Club Vertientes Eco Pueblo, lote 54", "387 6056 463", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(192, "Kokó", "Alquiler temporario", "25 de Mayo 375", "387 4427283 / 3868 455631", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(193, "Las Casitas de Cafayate I", "Alquiler temporario", "Barrio Las Vertientes Ecopueblo, lote 148, casa 1", "387 2209370", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(194, "Las Casitas de Cafayate II", "Alquiler temporario", "Barrio Las Vertientes Ecopueblo, lote 148, casa 2", "387 2209370", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(195, "Pacha House", "Alquiler temporario", "Av. La Arenosa, Pueblo Nuevo, manzana 77, 21", "387 5008413", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(196, "Sol de Barro", "Alquiler temporario", "Silverio Chavarría 319", "3868 481218", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(197, "Casa de Hugo", "Alquiler temporario", "Pasaje Ismael Sueldo 562", "3868 566464", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(198, "Departamentos de Hugo", "Alquiler temporario", "Pasaje Ismael Sueldo 562", "3868 566464", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(199, "Hostal Virgen del Rosario Cafayate", "Alquiler temporario", "San Martín 73", "3868 639483", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(200, "Las Tipas Miniloft Cafayate", "Alquiler temporario", "Pje. Ara Gral. Belgrano 49", "3868 414410", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(201, "Ortiz Fernández Juan Pablo", "Alquiler temporario", "Vertientes Eco Pueblo, lote 46", "387 5043333", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(202, "La Justina", "Alquiler temporario", "Riveras de Cafayate, manzana B, lote 18", "387 5104743", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(203, "Colores de la Quebrada", "Alquiler temporario", "Barrio Wine Village, manzana 2, lote 36", "387 4444659", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(204, "Casa Cafa", "Alquiler temporario", "San Martín 387", "387 455091", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(205, "Tampu The Container House", "Alquiler temporario", "Barrio Pueblo Nuevo, manzana 98, lote 15", "11 32093870", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(206, "El Pedregal", "Alquiler temporario", "Banda de Arriba, medidor 10", "", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(207, "Kakan I", "Alquiler temporario", "Arnaldo Etchart 395, departamento 1", "3868 639043", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(208, "Abril", "Alquiler temporario", "Pueblo Nuevo, El Ceibo, manzana 32, casa 4", "3868 639102", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(209, "Casa El Mortero", "Alquiler temporario", "Mitre 180, departamentos 1, 2 y 3", "3868 456945", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(210, "Casa Rufina", "Alquiler temporario", "Barrio Las Vertientes 65", "11 32348230", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(211, "Hospedaje Viña Nueva", "Alquiler temporario", "Vicario Toscano 188", "3868 400759", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(212, "Casas Malvón I y II", "Alquiler temporario", "Barrio Paseo Las Viñas, manzana M, casa 9", "11 36380293", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(213, "Casa Prana", "Alquiler temporario", "La Estancia, lote E 21", "", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(214, "Luz de Vino", "Alquiler temporario", "Barrio El Tránsito, manzana 11, lote 19", "3482 278927", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(215, "Las Pircas I y II", "Alquiler temporario", "Alvarado 66", "11 37002560 / 3868 482201", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(216, "Vistas del Yastá", "Alquiler temporario", "Las Vertientes, lote 32", "387 4628505", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(217, "Casa de Alquileres Turay", "Alquiler temporario", "Pasaje Tannat, barrio Paseo Las Viñas, manzana C, casa 6", "3868 404960", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(218, "Casa Melita I", "Alquiler temporario", "Vicario Toscano 1230, Vertientes, lote 11", "", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(219, "Complejo Los Rosales I y II", "Alquiler temporario", "Barrio Paseo Las Viñas, manzana L, casa 2", "3868 453200 / 3868 418068", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(220, "Ortiz Jiménez Tomás Gustavo", "Alquiler temporario", "Las Vertientes, lote 48", "387 4124509", ["Alquiler temporario", "Cafayate", "Salta"]),
  registroMunicipal(221, "Cabañas Vistas de Cafayate - Hwala", "Alquiler temporario", "Las Vertientes, lote 103", "2257 582226", ["Cabañas", "alquiler temporario", "Cafayate"]),
  registroMunicipal(222, "Cabañas Vistas de Cafayate - Pachamama", "Alquiler temporario", "Las Vertientes, lote 103", "2257 582226", ["Cabañas", "alquiler temporario", "Cafayate"], "https://www.cabañasvistasdecafayate.com"),
];

const imagenBodega =
  "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80";

function bodegaMunicipal(
  id: number,
  nombre: string,
  direccion: string,
  telefono: string,
  servicios: string[],
  web = "",
): Lugar {
  return {
    id,
    nombre,
    categoria: "Bodegas",
    tipo: "Bodega",
    descripcion: `Bodega incluida en la guía municipal de Cafayate. ${servicios.slice(0, 3).join(", ")}.`,
    direccion,
    telefono,
    whatsapp: "",
    instagram: "",
    web,
    maps: `https://maps.google.com/?q=${encodeURIComponent(`${nombre}, Cafayate, Salta`)}`,
    imagen: imagenBodega,
    localidad: "Cafayate, Salta",
    verificado: true,
    registroMunicipal: true,
    fechaActualizacion: "2026-06-28",
    servicios,
  };
}

// Fuente: guía municipal "Bodegas", con actualizaciones individuales indicadas en el documento.
export const bodegasMunicipales: Lugar[] = [
  bodegaMunicipal(301, "Nanni", "Silverio Chavarría 151", "3868 421 527 / 3868 638465", ["Visitas", "degustaciones", "gastronomía"], "https://www.bodegananni.com"),
  bodegaMunicipal(302, "El Tránsito Vinos Orgánicos", "Belgrano 102", "387 500 0686", ["Visitas", "degustaciones", "apto mascotas"]),
  bodegaMunicipal(303, "Stutz", "Belgrano 151", "3868 467 111", ["Degustación", "accesible", "apto mascotas"]),
  bodegaMunicipal(304, "Salvador Figueroa", "Pasaje 20 de Junio 25", "387 413 9794", ["Visita", "degustación", "accesible"]),
  bodegaMunicipal(305, "El Porvenir", "Córdoba 32", "387 473 2557", ["Visitas con reserva", "degustación", "gastronomía"], "https://es.elporvenirwines.com/reservas"),
  bodegaMunicipal(306, "Domingo Hermanos", "RN 40, esquina 25 de Mayo", "3868 469800 / 3868 452870", ["Degustación", "visitas", "apto mascotas"]),
  bodegaMunicipal(307, "Lavaque", "RN 40, km 4340", "3868 638 163", ["Degustación", "visitas", "apto mascotas"]),
  bodegaMunicipal(308, "Estancia Los Cardones", "Camino a Hualinchay, km 7", "387 486 3421", ["Visita y degustación", "gastronomía", "apto mascotas"], "https://wosbooking.com/mro/estancia-los-cardones"),
  bodegaMunicipal(309, "Destilería Etchart & Argerich", "RN 40, km 4323", "3868 465 853", ["Visita", "degustación de grapa", "accesible"]),
  bodegaMunicipal(310, "Tukma", "RN 40, km 4327, Hotel Alta La Luna", "387 582 4501", ["Degustación", "gastronomía", "alojamiento"], "https://www.altalaluna.com"),
  bodegaMunicipal(311, "Vasija Secreta", "RN 40, km 4343", "387 419 1938 / 387 543 0852", ["Visita sin costo", "degustación", "gastronomía"], "https://www.vasijasecreta.com.ar"),
  bodegaMunicipal(312, "El Esteco", "RN 40, km 4343", "3868 422 184 / 3868 422 229", ["Visita guiada", "degustaciones", "gastronomía"], "https://elesteco.com.ar"),
  bodegaMunicipal(313, "Burbujas de Altura", "RN 40, km 4347,4", "3868 401 524", ["Visitas con reserva", "degustaciones", "accesible"], "https://www.burbujasdealtura.com.ar"),
  bodegaMunicipal(314, "Viñas en Flor", "RN 40, km 4348", "3868 457 102", ["Visitas con reserva", "gastronomía", "tienda"], "https://meitre.com/es/vinas-en-flor"),
  bodegaMunicipal(315, "Tierra Colorada", "RN 68, km 10", "387 502 0105", ["Visita", "degustación", "gastronomía"], "https://bodegatierracolorada.com.ar"),
  bodegaMunicipal(316, "Peña Veyrat Durbex", "RN 68, km 18,5", "387 503 3573", ["Visita con reserva", "degustación", "alojamiento"], "https://www.labodegadecafayate.com.ar/la-bodega"),
  bodegaMunicipal(317, "Hemsy", "RN 68, km 9, Chimpa", "387 450 4542", ["Visitas", "degustaciones", "Cafayate"]),
  bodegaMunicipal(318, "Amalaya Wine Bar", "RP 1, km 4,5, calle 25 de Mayo", "387 313 3859", ["Degustaciones", "gastronomía", "circuitos de caminata"], "https://wosbooking.com/mro/amalaya"),
  bodegaMunicipal(319, "Finca Las Nubes", "RP 1, camino al Divisadero", "3868 461 472", ["Visitas con reserva", "degustaciones", "gastronomía"]),
  bodegaMunicipal(320, "Piattelli Vineyards", "RP 2, km 2", "261 205-1033 / 261 405-8333", ["Visitas", "degustaciones", "gastronomía"], "https://www.piattellivineyards.com"),
  bodegaMunicipal(321, "Domingo Molina", "RP 2, km 8, Yacochuya Norte", "3868 639 920 / 3868 469800", ["Visitas guiadas", "degustación", "gastronomía"]),
  bodegaMunicipal(322, "Yacochuya", "RP 2, km 6", "387 459 4684", ["Visitas guiadas", "degustación", "apto mascotas"]),
  bodegaMunicipal(323, "Trassoles", "Calle Pachamama 1095, Banda de Arriba", "3868 638 715", ["Visitas", "degustaciones", "sin reserva"]),
  bodegaMunicipal(324, "Utama", "Banda de Arriba, calle Pachamama, medidor 791", "3868 467 552 / 3868 467 595", ["Visita con reserva", "degustación", "arte y producción artesanal"]),
  bodegaMunicipal(325, "Solín Terraza", "RP 1, paraje El Divisadero", "3868 406 001 / 3868 407 815", ["Visitas", "degustaciones", "apto mascotas"]),
  bodegaMunicipal(326, "Inicios Nawpa", "25 de Mayo 227", "3868 639 866", ["Degustaciones", "visitas", "Cafayate"]),
  bodegaMunicipal(327, "Vestigios", "Calixto Mamaní 124", "", ["Degustaciones", "visitas", "Cafayate"]),
];

const imagenGastronomia =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80";

function gastronomicoMunicipal(
  id: number,
  nombre: string,
  tipo: string,
  direccion: string,
  telefono: string,
  especialidades: string[],
): Lugar {
  return {
    id,
    nombre,
    categoria: "Gastronomía",
    tipo,
    descripcion: `Establecimiento gastronómico incluido en el registro municipal 2026. ${especialidades.slice(0, 3).join(", ")}.`,
    direccion,
    telefono,
    whatsapp: "",
    instagram: "",
    web: "",
    maps: `https://maps.google.com/?q=${encodeURIComponent(`${nombre}, Cafayate, Salta`)}`,
    imagen: imagenGastronomia,
    localidad: "Cafayate, Salta",
    verificado: true,
    registroMunicipal: true,
    fechaActualizacion: "2026-05-14",
    servicios: especialidades,
  };
}

// Fuente: "Registro de Gastronómicos 2026", Municipalidad de Cafayate, actualizado 14/05/2026.
export const gastronomicosMunicipales: Lugar[] = [
  gastronomicoMunicipal(401, "Il Cavalino", "Restaurante", "Vicario Toscano esquina Ntra. Sra. del Rosario", "3868 407765", ["Menú a la carta", "vegetariano", "restaurante"]),
  gastronomicoMunicipal(402, "La Carreta de Don Olegario", "Restaurante", "Av. Güemes Sur 20", "3868 401584", ["Menú a la carta", "comida regional", "restaurante"]),
  gastronomicoMunicipal(403, "El Cardón - Pizza Metro", "Restaurante", "Calixto Mamaní esquina Salta", "3868 638793", ["Regional", "pizzería", "vegetariano"]),
  gastronomicoMunicipal(404, "El Hornito", "Restaurante", "Rivadavia 266", "", ["Pastas", "pizzería", "celíaco y vegetariano"]),
  gastronomicoMunicipal(405, "Como en Casa", "Restaurante", "Calchaquí 4", "3868 451985", ["Pizzería", "empanadas", "celíaco y vegetariano"]),
  gastronomicoMunicipal(406, "Club House", "Restaurante", "RN 40, km 4340", "387 4084839", ["Menú a la carta", "pastas", "vegano"]),
  gastronomicoMunicipal(407, "Peña y Parrillada de la Plaza", "Restaurante", "Ntra. Sra. del Rosario esquina Vicario Toscano", "", ["Menú a la carta", "parrilla", "restaurante"]),
  gastronomicoMunicipal(408, "Chikan", "Restaurante", "Vicario Toscano 50", "3868 403028", ["Menú a la carta", "restaurante", "Cafayate"]),
  gastronomicoMunicipal(409, "Macacha", "Restaurante", "Av. Güemes Norte 28", "3868 422319", ["Menú a la carta", "restaurante", "Cafayate"]),
  gastronomicoMunicipal(410, "Bad Brothers", "Restaurante", "Camila Quintana de Niño 63", "3868 460943", ["Gourmet", "vinos", "menú a la carta"]),
  gastronomicoMunicipal(411, "El Hospedaje", "Restaurante", "Salta 13", "3868 638444", ["Regional", "parrilla", "vegetariano"]),
  gastronomicoMunicipal(412, "Baco", "Restaurante", "Rivadavia 5", "3868 421102", ["Menú a la carta", "restaurante", "Cafayate"]),
  gastronomicoMunicipal(413, "Ampi", "Restaurante", "Vicario Toscano 28", "3868 456454", ["Menú a la carta", "vegano", "vegetariano"]),
  gastronomicoMunicipal(414, "Pacha Cocina de Autor", "Restaurante", "Av. Güemes Sur 86", "3868 426033", ["Cocina de autor", "gourmet", "celíaco y vegetariano"]),
  gastronomicoMunicipal(415, "La Gioconda", "Restaurante", "El Divisadero", "3868 639761", ["Pastas", "pescados y mariscos", "vegetariano"]),
  gastronomicoMunicipal(416, "Las Chuecas", "Restaurante", "Cafayate", "3868 422426", ["Pizzería", "pastas", "vegano"]),
  gastronomicoMunicipal(417, "El Zorrito", "Restaurante", "Cafayate", "3868 421543", ["Pizzería", "pastas", "vegetariano"]),
  gastronomicoMunicipal(418, "La Casa de las Empanadas", "Restaurante", "Cafayate", "3868 462249", ["Regional", "empanadas", "menú a la carta"]),
  gastronomicoMunicipal(419, "El Pusk'no", "Restaurante", "Cafayate", "387 5707211", ["Regional", "pizzería", "vegano"]),
  gastronomicoMunicipal(420, "El Criollo", "Restaurante", "Cafayate", "3868 422093", ["Regional", "parrilla", "vegano"]),
  gastronomicoMunicipal(421, "Finca Las Nubes Resto", "Restaurante", "Cafayate", "3868 461472", ["Menú a la carta", "pastas", "vegetariano"]),
  gastronomicoMunicipal(422, "La Rosa Piattelli Vineyards", "Restaurante", "Intersección RN 40 y RP 68", "3868 422229", ["Parrilla", "pescados y mariscos", "vegano"]),
  gastronomicoMunicipal(423, "El Rancho Black Tote", "Restaurante", "Ruta Provincial 2, camino a Yacochuya", "261 4058333", ["Regional", "pescados y mariscos", "pastas"]),
  gastronomicoMunicipal(424, "Güemes 125", "Restaurante", "Vicario Toscano 4", "3868 421206", ["Regional", "pastas", "celíaco y vegetariano"]),
  gastronomicoMunicipal(425, "Retoño", "Restaurante", "Av. Güemes Norte 375", "3868 464002", ["Regional", "pastas", "vegano"]),
  gastronomicoMunicipal(426, "Don Francesco", "Restaurante", "San Martín esquina Mitre", "3868 421713", ["Regional", "pizzería", "vegano"]),
  gastronomicoMunicipal(427, "Pueblo Mío", "Restaurante", "San Martín 15", "387 2154208", ["Minutas", "parrillada", "pastas"]),
  gastronomicoMunicipal(428, "La Despensa", "Restaurante", "Salta esquina Calixto Mamaní", "387 5781613", ["Desayunos y meriendas", "pescados y mariscos", "menú a la carta"]),
  gastronomicoMunicipal(429, "Carlos & Carlos", "Restaurante", "Coronel Santos 180", "3868 465299", ["Regional", "mariscos", "vegano"]),
  gastronomicoMunicipal(430, "Pausa - Cocina de Finca y Fuegos", "Restaurante", "Belgrano esquina Jujuy", "3868 406965", ["Cocina de finca", "fuegos", "celíaco y vegetariano"]),
  gastronomicoMunicipal(431, "Milla7", "Restaurante", "Ruta 68, km 11", "3868 408460", ["Comida regional", "degustaciones", "menú infantil"]),
  gastronomicoMunicipal(432, "La Estancia", "Restaurante", "San Martín 25", "", ["Menú a la carta", "vegano", "vegetariano"]),
  gastronomicoMunicipal(433, "Capac Yac", "Restaurante", "Vicario Toscano 38", "381 2515100", ["Menú a la carta", "restaurante", "Cafayate"]),
  gastronomicoMunicipal(434, "Árbol Negro", "Restaurante", "Ntra. Sra. del Rosario 81", "3868 407980", ["Menú a la carta", "bodega garage", "restaurante"]),
  gastronomicoMunicipal(435, "Parador del Norte", "Restaurante", "Av. Güemes Norte 429", "3868 422368", ["Regional", "minutas", "vegano"]),
  gastronomicoMunicipal(436, "La Zona", "Comedor", "Av. Güemes Norte esquina Intendente Brachieri", "3868 421523", ["Menú a la carta", "celíaco", "vegano"]),
  gastronomicoMunicipal(437, "La Nueva Esquina", "Comedor", "Av. Güemes Norte 298", "3868 422196", ["Minutas", "comida regional", "vegano"]),
  gastronomicoMunicipal(438, "Del Mercado", "Comedor", "Pasaje 11 de Noviembre s/n", "3868 461379", ["Menú a la carta", "pizzería", "vegetariano"]),
  gastronomicoMunicipal(439, "La Dora", "Comedor", "Alvarado 268", "3868 460427", ["Menú diario", "regional", "celíaco y vegano"]),
  gastronomicoMunicipal(440, "Café Las Viñas", "Confitería", "Av. Güemes Sur 50", "", ["Sandwichería", "ensaladas", "empanadas"]),
  gastronomicoMunicipal(441, "Chinita", "Confitería", "Rivadavia esquina Buenos Aires", "3868 461136", ["Desayunos", "meriendas", "cafetería"]),
  gastronomicoMunicipal(442, "Café del Viento", "Confitería", "Mitre esquina Pasaje 20 de Febrero", "3868 452920", ["Panadería", "pastelería", "cafetería"]),
  gastronomicoMunicipal(443, "Pastelería Flor del Valle", "Confitería", "Av. Güemes Norte 188", "3868 422393", ["Panadería", "pastelería", "cafetería"]),
  gastronomicoMunicipal(444, "Automóvil Club Argentino", "Cafetería", "Av. Güemes Norte 290", "3868 421885", ["Desayunos", "meriendas", "cafetería"]),
  gastronomicoMunicipal(445, "Oasis del Café", "Confitería", "Alvarado esquina 12 de Octubre", "3868 437506", ["Desayunos", "meriendas", "cafetería"]),
  gastronomicoMunicipal(446, "Lavanda", "Confitería", "Catamarca 290", "3868 410226", ["Panadería", "pastelería", "cafetería"]),
  gastronomicoMunicipal(447, "Reina Mataca", "Confitería", "Salta 325", "387 5348809", ["Menú a la carta", "cafetería", "confitería"]),
  gastronomicoMunicipal(448, "Pizzería Máxima Cafayate", "Confitería", "Rivadavia 81", "387 5416501", ["Pizzas", "desayunos", "meriendas"]),
  gastronomicoMunicipal(449, "IZAN", "Confitería", "12 de Octubre 355", "387 5466973", ["Confitería", "cafetería", "Cafayate"]),
  gastronomicoMunicipal(450, "Rikísimo Sabor Express", "Confitería", "Rivadavia 126", "387 5794398", ["Postres", "productos naturales", "confitería"]),
  gastronomicoMunicipal(451, "Plaza Café", "Confitería", "Centro Comercial de Cafayate", "3868 404064", ["Panadería", "pastelería", "cafetería"]),
  gastronomicoMunicipal(452, "El Nuevo Almacén", "Confitería", "Cafayate", "", ["Panadería", "pastelería", "cafetería"]),
  gastronomicoMunicipal(453, "Antigal", "Peña", "Mitre 25", "", ["Cafetería", "desayunos", "vegetariano"]),
  gastronomicoMunicipal(454, "Doña Argentina", "Peña", "Ntra. Sra. del Rosario 156", "3868 463972", ["Regional", "parrilla", "vegano"]),
  gastronomicoMunicipal(455, "Los Nietos", "Parrillada", "Rivadavia 585", "3868 469688", ["Parrillada", "menú a la carta", "Cafayate"]),
  gastronomicoMunicipal(456, "El Gallito Miranda", "Parrillada", "Rivadavia 586", "387 4547529", ["Parrillada", "menú a la carta", "Cafayate"]),
  gastronomicoMunicipal(457, "Grido", "Heladería", "Av. Güemes Norte 170", "3868 421106", ["Helados artesanales", "heladería", "Cafayate"]),
  gastronomicoMunicipal(458, "Santa Bárbara", "Heladería", "Av. Güemes Norte 155", "3868 634878", ["Helados artesanales", "heladería", "Cafayate"]),
  gastronomicoMunicipal(459, "Los Helados de Sami", "Heladería", "Av. Güemes Norte 18", "3868 422205", ["Helados artesanales", "heladería", "Cafayate"]),
  gastronomicoMunicipal(460, "Dessio", "Heladería", "Vicario Toscano 50", "3868 404495", ["Helados artesanales", "heladería", "Cafayate"]),
  gastronomicoMunicipal(461, "Heladería Dolche", "Heladería", "Rivadavia 282", "387 5498001", ["Helados artesanales", "sandwichería", "Cafayate"]),
  gastronomicoMunicipal(462, "El Milagro", "Sandwichería", "Vicario Toscano 454", "3868 457262", ["Sandwichería", "pizzería", "minutas"]),
  gastronomicoMunicipal(463, "Turbo Cafayate", "Sandwichería", "Rivadavia 320", "3868 435297", ["Hamburguesas", "sandwichería", "Cafayate"]),
  gastronomicoMunicipal(464, "Sandwichería Panchys", "Sandwichería", "Mitre esquina Rivadavia", "3868 400770", ["Sandwichería", "pizzería", "Cafayate"]),
  gastronomicoMunicipal(465, "La Esquina de la Abuela", "Sandwichería", "Rivadavia 218", "3868 638979", ["Sandwichería", "pizzería", "menú a la carta"]),
  gastronomicoMunicipal(466, "San Expedito", "Sandwichería", "Cafayate", "3868 412965", ["Sandwichería", "pizzería", "vegetariano"]),
  gastronomicoMunicipal(467, "El Chelo", "Sandwichería", "Cafayate", "", ["Sandwichería", "Cafayate", "Salta"]),
  gastronomicoMunicipal(468, "El Encuentro", "Sandwichería", "Cafayate", "3868 411484", ["Sandwichería", "pizzería", "desayunos y meriendas"]),
  gastronomicoMunicipal(469, "Perro Caliente", "Sandwichería", "Ntra. Sra. del Rosario 67", "387 5869262", ["Panchos", "fajitas", "choripán"]),
  gastronomicoMunicipal(470, "Chato's Wine Bar", "Bar", "San Martín 223", "3868 418152", ["Picadas", "fiambres", "wine bar"]),
  gastronomicoMunicipal(471, "Gallo Ronco", "Bar", "Miguel Hurtado 210", "3868 409268", ["Sandwichería", "pizzería", "bar"]),
  gastronomicoMunicipal(472, "Tosca Bar", "Resto bar", "Arnaldo Etchart 147", "341 5827672", ["Menú a la carta", "resto bar", "Cafayate"]),
  gastronomicoMunicipal(473, "Enotria", "Resto bar", "Gral. Paz 315", "3868 638028", ["Menú a la carta", "pizzería", "resto bar"]),
  gastronomicoMunicipal(474, "Enotria 2", "Resto bar", "Ntra. Sra. del Rosario 155", "3868 638028", ["Menú a la carta", "pizzería", "resto bar"]),
  gastronomicoMunicipal(475, "Stragos", "Resto bar", "Mitre 165", "", ["Sandwichería", "pizzería", "resto bar"]),
  gastronomicoMunicipal(476, "Kraken", "Resto bar", "Calixto Mamaní 186", "", ["Desayuno", "merienda", "cena"]),
];

const imagenTurismo =
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80";

function agenciaMunicipal(
  id: number,
  nombre: string,
  direccion: string,
  telefono: string,
  servicios: string[],
  web = "",
): Lugar {
  return {
    id,
    nombre,
    categoria: "Agencias de turismo",
    tipo: "Agencia de turismo",
    descripcion: `Agencia incluida en el registro municipal de turismo. ${servicios.slice(0, 3).join(", ")}.`,
    direccion,
    telefono,
    whatsapp: "",
    instagram: "",
    web,
    maps: `https://maps.google.com/?q=${encodeURIComponent(`${nombre}, Cafayate, Salta`)}`,
    imagen: imagenTurismo,
    localidad: "Cafayate, Salta",
    verificado: true,
    registroMunicipal: true,
    fechaActualizacion: "2026-02-10",
    servicios,
  };
}

// Fuente: "Agencias de turismo", Municipalidad de Cafayate, actualizado en febrero de 2026.
export const agenciasMunicipales: Lugar[] = [
  agenciaMunicipal(501, "Ipuna Turismo de Altura", "Pasaje 20 de Febrero 110", "3868 467313", ["Quebrada de las Conchas", "Wine Tour", "trekking y cabalgatas"]),
  agenciaMunicipal(502, "Travesías Norte Cafayate", "Ntra. Sra. del Rosario 77", "3868 461550 / 387 4158361", ["Excursiones", "alquiler de bicicletas", "traslados y transfers"]),
  agenciaMunicipal(503, "Pirka Viajes y Turismo", "Calle La Madrid 70", "3868 461307", ["Excursiones", "cicloturismo", "turismo rural"], "https://www.pirkaviajesyturismo.com.ar"),
  agenciaMunicipal(504, "Majo Viajes", "Av. Güemes Norte 158", "3868 404826", ["Excursiones", "turismo aventura", "alquiler de bicicletas"]),
  agenciaMunicipal(505, "Yacu Turismo", "Alvarado 68", "387 4105393", ["Tours por bodegas", "turismo rural", "observación de cielos"]),
  agenciaMunicipal(506, "Xanterra", "Agencia virtual", "3868 452922", ["Transfers", "tickets aéreos", "paquetes turísticos"]),
];

const imagenMuseo =
  "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1200&q=80";

function museoMunicipal(
  id: number,
  nombre: string,
  direccion: string,
  telefono: string,
  atencion: string,
): Lugar {
  return {
    id,
    nombre,
    categoria: "Museos",
    tipo: "Museo",
    descripcion: `Espacio cultural incluido en la guía municipal de Cafayate. Atención: ${atencion}.`,
    direccion,
    telefono,
    whatsapp: "",
    instagram: "",
    web: "",
    maps: `https://maps.google.com/?q=${encodeURIComponent(`${nombre}, Cafayate, Salta`)}`,
    imagen: imagenMuseo,
    localidad: "Cafayate, Salta",
    verificado: true,
    registroMunicipal: true,
    fechaActualizacion: "2025-07-04",
    servicios: ["Espacio cultural", atencion],
  };
}

// Fuente: guía municipal "Museos", actualizada el 04/07/2025.
export const museosMunicipales: Lugar[] = [
  museoMunicipal(601, "Museo de la Vid y el Vino", "Av. Güemes Sur esquina Fermín Perdiguero", "3868 422322", "Martes a domingos, 09:00 a 18:00; lunes cerrado"),
  museoMunicipal(602, "Museo Arqueológico Rodolfo Bravo", "Arnaldo Etchart 191", "3868 421054", "Lunes a sábados, 11:00 a 14:00 y 18:00 a 21:00"),
  museoMunicipal(603, "Casa Museo Calixto Mamaní", "Rivadavia 452", "3868 638930", "Con previa reserva"),
  museoMunicipal(604, "Pequeño Museo y Minerología", "San Martín 45", "387 4518192", "Lunes a domingos, 11:00 a 13:30 y 18:00 a 22:00"),
];

const imagenSalud =
  "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80";

function servicioSaludMunicipal(
  id: number,
  nombre: string,
  tipo: string,
  direccion: string,
  telefono: string,
  atencion: string,
  servicios: string[],
): Lugar {
  return {
    id,
    nombre,
    categoria: "Salud",
    tipo,
    descripcion: `Servicio de salud incluido en la guía municipal. Atención: ${atencion}.`,
    direccion,
    telefono,
    whatsapp: "",
    instagram: "",
    web: "",
    maps: `https://maps.google.com/?q=${encodeURIComponent(`${nombre}, Cafayate, Salta`)}`,
    imagen: imagenSalud,
    localidad: "Cafayate, Salta",
    verificado: true,
    registroMunicipal: true,
    fechaActualizacion: "2024-05-02",
    servicios,
  };
}

// Fuente: guía municipal "Servicios de Salud", actualizada el 02/05/2024.
export const saludMunicipal: Lugar[] = [
  servicioSaludMunicipal(701, "Nuestra Señora del Rosario", "Hospital", "12 de Octubre y Gral. Paz", "Urgencias 422010 / Turnos 148", "Guardias de emergencias las 24 horas; consultorio de 07:00 a 19:00", ["Guardia", "medicina general", "radiografías y laboratorio"]),
  servicioSaludMunicipal(702, "Juan Carlos Roiger", "Centro de salud", "9 de Julio 180", "3868 453074", "Salita de emergencias las 24 horas; consultorio de 08:00 a 12:00 y de 14:00 a 17:00", ["Primeros auxilios", "fisioterapia", "psicología"]),
  servicioSaludMunicipal(703, "Nefro One", "Centro de diálisis", "12 de Octubre esquina Gral. Paz", "3868 422195 / 3868 401111", "Lunes a viernes, 08:00 a 21:00", ["Centro de diálisis", "medicina general", "atención médica"]),
  servicioSaludMunicipal(704, "Cafayate", "Consultorio", "San Martín 218", "3868 421741 / 3868 467428", "Lunes a viernes, 10:00 a 12:00 y 15:00 a 19:00", ["Ginecología", "traumatología", "odontología"]),
  servicioSaludMunicipal(705, "Sumaj Huasi", "Consultorio", "Vicario Toscano 461", "3868 422208", "Lunes a viernes, 10:00 a 18:00", ["Medicina general", "consultorio", "salud"]),
  servicioSaludMunicipal(706, "Servicio Galeno Intergal", "Consultorio", "Alvarado 404", "3868 422365", "Lunes a viernes, 07:00 a 12:00 y 17:00 a 22:00", ["Medicina general", "consultorio", "salud"]),
  servicioSaludMunicipal(707, "Siro Salud", "Consultorio", "Pasaje Tadeo 535", "3868 427761", "Lunes a viernes, 09:00 a 23:00", ["Medicina general", "fisioterapia", "consultorio"]),
  servicioSaludMunicipal(708, "Mundo Salud", "Consultorio", "Colón 210", "387 2117110", "Lunes a viernes, 08:00 a 21:00", ["Medicina general", "consultorio", "salud"]),
];

const imagenSupermercado =
  "https://images.unsplash.com/photo-1601600576337-c1d8a0d137f3?auto=format&fit=crop&w=1200&q=80";

function supermercadoMunicipal(
  id: number,
  nombre: string,
  direccion: string,
  horario: string,
): Lugar {
  return {
    id,
    nombre,
    categoria: "Supermercados",
    tipo: "Supermercado",
    descripcion: `Comercio incluido en la guía municipal. Horario de atención: ${horario}.`,
    direccion,
    telefono: "",
    whatsapp: "",
    instagram: "",
    web: "",
    maps: `https://maps.google.com/?q=${encodeURIComponent(`${nombre}, Cafayate, Salta`)}`,
    imagen: imagenSupermercado,
    localidad: "Cafayate, Salta",
    verificado: true,
    registroMunicipal: true,
    fechaActualizacion: "2024-05-02",
    horario,
    servicios: ["Supermercado", horario],
  };
}

// Fuente: guía municipal "Supermercados", actualizada el 02/05/2024.
export const supermercadosMunicipales: Lugar[] = [
  supermercadoMunicipal(801, "Super San Carlos", "Pasaje 20 de Febrero", "Lunes a sábados 08:30 a 13:30 y 17:30 a 22:00; domingos 08:30 a 13:30"),
  supermercadoMunicipal(802, "Cafayate Mayorista", "Rivadavia 380", "Lunes a sábados 09:30 a 13:30 y 18:00 a 22:30; domingos 09:30 a 13:30"),
  supermercadoMunicipal(803, "Super Coco", "San Martín 387", "Lunes a sábados 09:00 a 13:30 y 17:30 a 22:00; domingos 09:30 a 13:30"),
  supermercadoMunicipal(804, "Chuscha Distribuidora", "Pasaje 11 de Noviembre", "Lunes a sábados 08:30 a 13:30 y 17:30 a 22:15; domingos 09:00 a 13:30"),
  supermercadoMunicipal(805, "La Rotonda Mayorista", "Av. Costanera s/n", "Lunes a sábados 08:30 a 13:00 y 17:00 a 21:00; domingos cerrado"),
];

const imagenTallerMecanico =
  "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80";

function tallerMecanicoMunicipal(
  id: number,
  nombre: string,
  direccion: string,
  telefono: string,
  horario: string,
  servicios: string[],
): Lugar {
  return {
    id,
    nombre,
    categoria: "Servicios",
    tipo: "Taller mec\u00e1nico",
    descripcion: `Taller mec\u00e1nico incluido en el registro municipal de servicios de auxilios. ${servicios.join(", ")}.`,
    direccion,
    telefono,
    whatsapp: "",
    instagram: "",
    web: "",
    maps: `https://maps.google.com/?q=${encodeURIComponent(`${nombre}, Cafayate, Salta`)}`,
    imagen: imagenTallerMecanico,
    localidad: "Cafayate, Salta",
    verificado: true,
    registroMunicipal: true,
    fechaActualizacion: "2025-09-10",
    horario,
    servicios,
  };
}

// Fuente: "Taller mec\u00e1nico de autos", Municipalidad de Cafayate, actualizado el 10/09/2025.
export const talleresMecanicosMunicipales: Lugar[] = [
  tallerMecanicoMunicipal(901, "Servicio Mec\u00e1nico Cafayate", "Chacabuco 115", "0387 154454383", "Lunes a s\u00e1bados, 09:00 a 12:00 y 16:00 a 20:00", ["Mec\u00e1nica en general", "Lubricentro"]),
  tallerMecanicoMunicipal(902, "Cafayate SIC", "Pasaje Lovaglio", "3868 638975", "Las 24 horas", ["Mec\u00e1nica en general", "Auxilios"]),
  tallerMecanicoMunicipal(903, "Taller Maman\u00ed", "Intendente Briachieri 95", "3868 402836", "Lunes a viernes, 09:00 a 12:30 y 15:00 a 20:00", ["Mec\u00e1nica integral", "Lubricentro"]),
  tallerMecanicoMunicipal(904, "SVS Mec\u00e1nico Rivero", "Buenos Aires 180", "3868 402985", "Lunes a s\u00e1bados, 09:00 a 13:00 y 15:00 a 20:00", ["Mec\u00e1nica integral"]),
  tallerMecanicoMunicipal(905, "Diesel JM", "Miguel Hurtado 42", "3868 421524", "Lunes a viernes, 09:00 a 13:00 y 15:00 a 19:00", ["Mec\u00e1nica integral"]),
  tallerMecanicoMunicipal(906, "Taller Tusho", "25 de Mayo 201", "387 5139241", "Lunes a s\u00e1bados, 08:00 a 13:00 y 15:00 a 20:00", ["Servicios mec\u00e1nicos"]),
  tallerMecanicoMunicipal(907, "El Buda", "Salta esquina Pasaje Sevilla", "3868 638754", "Lunes a s\u00e1bados, 09:00 a 13:00 y 15:00 a 21:00", ["Mec\u00e1nica", "Electromec\u00e1nica"]),
  tallerMecanicoMunicipal(908, "Taller Lucio", "Alvarado 30", "3868 457540", "Lunes a s\u00e1bados, 09:00 a 13:00 y 15:00 a 21:00", ["Mec\u00e1nica en general"]),
  tallerMecanicoMunicipal(909, "Mec\u00e1nica Llampa", "C\u00f3rdoba 102", "3868 459409", "Lunes a s\u00e1bados, 09:00 a 13:00 y 15:00 a 21:00", ["Mec\u00e1nica", "Electricidad del automotor"]),
  tallerMecanicoMunicipal(910, "Taller Maglev", "Belgrano 34", "11 61588851", "Lunes a viernes, 09:00 a 13:00 y 16:30 a 21:00; s\u00e1bados, 09:00 a 14:00", ["Diagn\u00f3stico computarizado", "Mec\u00e1nica en general", "Electricidad del automotor"]),
];

export const lugares: Lugar[] = [
  ...lugaresDemo,
  ...alojamientosMunicipales,
  ...bodegasMunicipales,
  ...gastronomicosMunicipales,
  ...agenciasMunicipales,
  ...museosMunicipales,
  ...saludMunicipal,
  ...supermercadosMunicipales,
  ...talleresMecanicosMunicipales,
];

export function getCategoriaSlug(nombre: string) {
  return categorias.find((categoria) => categoria.nombre === nombre)?.slug ?? "";
}
