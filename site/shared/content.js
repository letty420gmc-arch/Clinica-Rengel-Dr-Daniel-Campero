export const CLINIC = {
  name: 'Clínica Rengel',
  doctor: 'Dr. Daniel Campero',
  whatsapp: '59176616930',
  phoneLabel: '766 16930',
  address: 'Calle Ballivián N° 763 esq. Viedma, Primer Anillo. Edificio Clínica Rengel, 2° piso, consultorio 210. Santa Cruz de la Sierra.',
  maps: 'https://www.google.com/maps/search/Cl%C3%ADnica+Rengel/@-17.784035,-63.172478,17z',
  instagram: 'https://www.instagram.com/dr.danielcampero/',
  clinicInstagram: 'https://www.instagram.com/clinica.rengel.santa.cruz/',
  facebook: 'https://www.facebook.com/clinicarengelsantacruz/',
};
export const SERVICES = [
  { id:'rehab', name:'Rehabilitación oral', short:'Recuperar la función y la forma de toda la boca.', long:'Plan completo para volver a masticar, hablar y sonreír con comodidad.' },
  { id:'estetica', name:'Estética dental y carillas', short:'Carillas y diseño de sonrisa con aspecto natural.', long:'Forma, color y proporción pensados para tu rostro.' },
  { id:'coronas', name:'Coronas y puentes', short:'Cerámica y metal cerámica para piezas dañadas o ausentes.', long:'Restauraciones resistentes que devuelven estética y mordida.' },
  { id:'protesis', name:'Prótesis dental', short:'Reemplazo de piezas perdidas, fijo o removible.', long:'Prótesis ajustadas para que se sientan propias.' },
  { id:'salvar', name:'Perno y corona', short:'Salvar la pieza antes de pensar en extraerla.', long:'Reconstrucción de dientes muy destruidos sobre su propia raíz.' },
  { id:'implantes', name:'Implantes dentales', short:'Con el Dr. Orlando Ossa, implantología oral.', long:'Una raíz nueva para una corona que no depende de los dientes vecinos.' },
  { id:'blanqueo', name:'Blanqueamiento', short:'Aclarar el tono de forma controlada.', long:'Valoración previa y protocolo según tu sensibilidad.' },
  { id:'cirugia', name:'Extracciones y muelas del juicio', short:'Cirugía dental cuando es la mejor opción.', long:'Planificada con radiografía y explicada paso a paso.' },
];
export const STEPS = [
  ['Escríbenos', 'Cuéntanos qué necesitas por WhatsApp o con la recepcionista virtual.'],
  ['Valoración', 'El doctor revisa tu boca y, si hace falta, pide una radiografía.'],
  ['Plan claro', 'Ves las opciones, los tiempos y el costo antes de empezar.'],
  ['Tratamiento', 'Avanzamos por etapas y controlamos el resultado contigo.'],
];
export const FAQ = [
  ['¿Cuánto cuesta un tratamiento?', 'Depende de tu caso. El doctor te da el costo después de la valoración, antes de empezar.'],
  ['¿Se puede salvar mi diente?', 'Muchas veces sí, con perno y corona. Se confirma al examinarlo y con radiografía.'],
  ['¿Dónde están?', 'Calle Ballivián 763, primer anillo, Edificio Clínica Rengel, 2° piso, consultorio 210.'],
];
export const waLink = (text) => `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(text)}`;
