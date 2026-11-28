// DATOS: arreglo de 15 objetos (servicios). Cada objeto tiene los 8 atributos obligatorios:
// id, nombre, categoria, descripcion, precio, duracion, imagen, nivel.
// No hay base de datos: toda la información vive en este arreglo de JavaScript.

const IMG_CORTE = '/img/barber.jpg';
const IMG_BARBA = '/img/barba.webp';
const IMG_TINTE = '/img/tinte.jpg';
const IMG_FADE =
  'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?q=80&w=1200&auto=format&fit=crop';

export const services = [
  { id: 1, nombre: 'Fade clásico', categoria: 'Cortes', descripcion: 'Corte degradado moderno ideal para cualquier ocasión.', precio: 25000, duracion: '45 min', imagen: IMG_FADE, nivel: 'Intermedio' },
  { id: 2, nombre: 'Degradado bajo', categoria: 'Cortes', descripcion: 'Degradado que inicia cerca de la oreja, discreto y limpio.', precio: 25000, duracion: '40 min', imagen: IMG_CORTE, nivel: 'Intermedio' },
  { id: 3, nombre: 'Degradado medio', categoria: 'Cortes', descripcion: 'Transición equilibrada entre los lados y la parte superior.', precio: 27000, duracion: '45 min', imagen: IMG_FADE, nivel: 'Intermedio' },
  { id: 4, nombre: 'Degradado alto', categoria: 'Cortes', descripcion: 'Contraste marcado con degradado alto para un look atrevido.', precio: 28000, duracion: '50 min', imagen: IMG_CORTE, nivel: 'Avanzado' },
  { id: 5, nombre: 'Corte tradicional', categoria: 'Cortes', descripcion: 'Corte clásico con tijera y máquina, de acabado natural.', precio: 20000, duracion: '30 min', imagen: IMG_CORTE, nivel: 'Básico' },
  { id: 6, nombre: 'Corte ejecutivo', categoria: 'Cortes', descripcion: 'Estilo formal y pulido, perfecto para el entorno profesional.', precio: 30000, duracion: '40 min', imagen: IMG_FADE, nivel: 'Avanzado' },
  { id: 7, nombre: 'Diseño de barba', categoria: 'Barba', descripcion: 'Perfilado y definición de la barba según la forma del rostro.', precio: 20000, duracion: '30 min', imagen: IMG_BARBA, nivel: 'Intermedio' },
  { id: 8, nombre: 'Barba premium', categoria: 'Barba', descripcion: 'Toalla caliente, aceites y perfilado completo de barba.', precio: 30000, duracion: '45 min', imagen: IMG_BARBA, nivel: 'Avanzado' },
  { id: 9, nombre: 'Tinte profesional', categoria: 'Color y tratamientos', descripcion: 'Coloración moderna con acabados profesionales.', precio: 35000, duracion: '90 min', imagen: IMG_TINTE, nivel: 'Avanzado' },
  { id: 10, nombre: 'Corte y barba', categoria: 'Combos', descripcion: 'Combo completo: corte a elección más perfilado de barba.', precio: 40000, duracion: '75 min', imagen: IMG_BARBA, nivel: 'Intermedio' },
  { id: 11, nombre: 'Diseño con navaja', categoria: 'Cortes', descripcion: 'Líneas y detalles precisos hechos a mano con navaja.', precio: 15000, duracion: '25 min', imagen: IMG_CORTE, nivel: 'Avanzado' },
  { id: 12, nombre: 'Perfilado de cejas', categoria: 'Color y tratamientos', descripcion: 'Definición limpia y natural de las cejas.', precio: 8000, duracion: '15 min', imagen: IMG_CORTE, nivel: 'Básico' },
  { id: 13, nombre: 'Tratamiento capilar', categoria: 'Color y tratamientos', descripcion: 'Hidratación y limpieza profunda para cuero cabelludo y cabello.', precio: 32000, duracion: '60 min', imagen: IMG_TINTE, nivel: 'Intermedio' },
  { id: 14, nombre: 'Corte infantil', categoria: 'Infantil', descripcion: 'Corte cómodo y divertido para los más pequeños de la casa.', precio: 18000, duracion: '30 min', imagen: IMG_FADE, nivel: 'Básico' },
  { id: 15, nombre: 'Experiencia premium', categoria: 'Combos', descripcion: 'Corte, barba, cejas y tratamiento relajante: la experiencia completa.', precio: 75000, duracion: '120 min', imagen: IMG_BARBA, nivel: 'Avanzado' },
];
