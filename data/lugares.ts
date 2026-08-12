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
};

export const categorias = [
  { nombre: "Alojamientos", slug: "alojamientos" },
  { nombre: "Gastronomía", slug: "gastronomia" },
  { nombre: "Turismo", slug: "turismo" },
  { nombre: "Comercios", slug: "comercios" },
  { nombre: "Servicios", slug: "servicios" },
  { nombre: "Salud", slug: "salud" },
  { nombre: "Información útil", slug: "informacion-util" },
] as const;

export const lugares: Lugar[] = [
  {
    id: 1,
    nombre: "Cabañas del Sol",
    categoria: "Alojamientos",
    tipo: "Cabañas",
    descripcion: "Cabañas rurales con vista al valle, ideal para descansar y disfrutar de la tranquilidad de Cafayate.",
    direccion: "Ruta 40 km 18, Cafayate, Salta",
    telefono: "+54 9 387 412-2233",
    whatsapp: "5493874122233",
    instagram: "@cabanasdelsol",
    web: "https://example.com",
    maps: "https://maps.google.com/?q=Cafayate+Ruta+40+km+18",
    imagen:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    destacado: true,
    horario: "Check-in 14:00 - Check-out 10:00",
  },
  {
    id: 2,
    nombre: "La Cosecha Wine Hotel",
    categoria: "Alojamientos",
    tipo: "Hotel",
    descripcion: "Estilo boutique con ambiente cálido, cercanía al centro y atención pensada para viajeros y parejas.",
    direccion: "Avenida San Martín 480, Cafayate",
    telefono: "+54 9 387 488-4401",
    whatsapp: "5493874884401",
    instagram: "@lacosechawinehotel",
    web: "https://example.com",
    maps: "https://maps.google.com/?q=Avenida+San+Martin+480+Cafayate",
    imagen:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    destacado: true,
    horario: "Todos los días, 24 hs",
  },
  {
    id: 3,
    nombre: "Bodega El Valle",
    categoria: "Turismo",
    tipo: "Bodega",
    descripcion: "Experiencias de cata con vinos locales, paisajes del valle y recorridos educativos para visitantes.",
    direccion: "Ruta 68, sector Bodega, Cafayate",
    telefono: "+54 9 387 423-9971",
    whatsapp: "5493874239971",
    instagram: "@bodegaelvalle",
    web: "https://example.com",
    maps: "https://maps.google.com/?q=Bodega+El+Valle+Cafayate",
    imagen:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
    destacado: true,
    horario: "Lun a Dom, 10:00 - 18:00",
  },
  {
    id: 4,
    nombre: "Café del Viento",
    categoria: "Gastronomía",
    tipo: "Cafetería",
    descripcion: "Especialidades de café, medialunas, pastelería artesanal y ambiente relajado para pasear por el centro.",
    direccion: "Belgrano 230, Cafayate",
    telefono: "+54 9 387 493-1098",
    whatsapp: "5493874931098",
    instagram: "@cafedelviento",
    web: "https://example.com",
    maps: "https://maps.google.com/?q=Belgrano+230+Cafayate",
    imagen:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    destacado: true,
    horario: "Lun a Dom, 08:00 - 20:00",
  },
  {
    id: 5,
    nombre: "Parrilla de la Plaza",
    categoria: "Gastronomía",
    tipo: "Parrilla",
    descripcion: "Carnes a la parrilla, empanadas caseras y un ambiente familiar cerca de la plaza principal.",
    direccion: "Plaza Principal 112, Cafayate",
    telefono: "+54 9 387 475-9090",
    whatsapp: "5493874759090",
    instagram: "@parrilladelaplaza",
    web: "https://example.com",
    maps: "https://maps.google.com/?q=Plaza+Principal+112+Cafayate",
    imagen:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    horario: "Lun a Dom, 12:00 - 23:30",
  },
  {
    id: 6,
    nombre: "Vino y Artesanías",
    categoria: "Comercios",
    tipo: "Artesanías",
    descripcion: "Productos regionales, cerámicas y regalos locales con diseño auténtico de la zona.",
    direccion: "Mitre 315, Cafayate",
    telefono: "+54 9 387 450-3311",
    whatsapp: "5493874503311",
    instagram: "@vinoyartesanias",
    web: "https://example.com",
    maps: "https://maps.google.com/?q=Mitre+315+Cafayate",
    imagen:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    horario: "Lun a Dom, 09:00 - 19:00",
  },
  {
    id: 7,
    nombre: "Remis Valle Sur",
    categoria: "Servicios",
    tipo: "Remises",
    descripcion: "Traslados internos, excursiones cortas y servicio puntual para visitantes y viajeros.",
    direccion: "Terminal de ómnibus, Cafayate",
    telefono: "+54 9 387 410-2487",
    whatsapp: "5493874102487",
    instagram: "@remisvallesur",
    web: "https://example.com",
    maps: "https://maps.google.com/?q=Terminal+de+Omnibus+Cafayate",
    imagen:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
    horario: "24 hs por reservas",
  },
  {
    id: 8,
    nombre: "Farmacia del Valle",
    categoria: "Salud",
    tipo: "Farmacia",
    descripcion: "Atención de urgencias, productos de farmacia, cuidado personal y asesoramiento en horario extendido.",
    direccion: "San Martín 620, Cafayate",
    telefono: "+54 9 387 430-1122",
    whatsapp: "5493874301122",
    instagram: "@farmaciadelvalle",
    web: "https://example.com",
    maps: "https://maps.google.com/?q=San+Martin+620+Cafayate",
    imagen:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
    horario: "Lun a Dom, 08:00 - 22:00",
  },
  {
    id: 9,
    nombre: "Municipalidad de Cafayate",
    categoria: "Información útil",
    tipo: "Municipalidad",
    descripcion: "Información turística, trámites, servicios y orientación para residentes y visitantes.",
    direccion: "Av. Principal 100, Cafayate",
    telefono: "+54 9 387 422-2300",
    whatsapp: "5493874222300",
    instagram: "@municipalidadcafayate",
    web: "https://example.com",
    maps: "https://maps.google.com/?q=Municipalidad+de+Cafayate",
    imagen:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    horario: "Lun a Vie, 08:00 - 17:00",
  },
  {
    id: 10,
    nombre: "Ciclismo Valle Adentro",
    categoria: "Turismo",
    tipo: "Alquiler de bicicletas",
    descripcion: "Bicicletas y recorridos para explorar rutas del valle, paisajes y senderos con guía opcional.",
    direccion: "Avenida Principal 255, Cafayate",
    telefono: "+54 9 387 498-6650",
    whatsapp: "5493874986650",
    instagram: "@ciclismovalleadentro",
    web: "https://example.com",
    maps: "https://maps.google.com/?q=Avenida+Principal+255+Cafayate",
    imagen:
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=1200&q=80",
    horario: "Lun a Dom, 09:00 - 18:00",
  },
];

export function getCategoriaSlug(nombre: string) {
  return categorias.find((categoria) => categoria.nombre === nombre)?.slug ?? "";
}
