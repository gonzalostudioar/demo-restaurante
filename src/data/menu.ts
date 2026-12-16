/**
 * Carta digital de Mantel Largo. Precios en pesos argentinos (ARS), IVA incluido.
 * Para actualizar precios, editar solo este archivo: la carta, los destacados y el pedido por WhatsApp se regeneran.
 */
export type Tag = 'veggie' | 'sinTacc' | 'picante' | 'compartir';

export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  tags?: Tag[];
  /** Nota corta destacada (p. ej. "Solo jueves", "De la casa"). */
  note?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  intro: string;
  items: MenuItem[];
}

export const tagInfo: Record<Tag, { label: string; short: string }> = {
  veggie: { label: 'Vegetariano', short: 'Veggie' },
  sinTacc: { label: 'Sin TACC', short: 'Sin TACC' },
  picante: { label: 'Picante', short: 'Picante' },
  compartir: { label: 'Para compartir', short: 'Para 2' },
};

export const updated = 'diciembre 2026';

export const menu: MenuCategory[] = [
  {
    id: 'para-picar',
    name: 'Para picar',
    intro: 'Para abrir la mesa mientras llega el vermut.',
    items: [
      { id: 'empanada-carne', name: 'Empanada de carne cortada a cuchillo', desc: 'Al horno de barro, con huevo, aceituna y un toque de comino. Precio por unidad.', price: 3200 },
      { id: 'empanada-humita', name: 'Empanada de humita', desc: 'Choclo, zapallo y salsa blanca con queso de campo. Precio por unidad.', price: 3000, tags: ['veggie'] },
      { id: 'provoleta', name: 'Provoleta a la parrilla', desc: 'Con orégano, ají molido y chimichurri de la casa. Sale bien dorada.', price: 11500, tags: ['veggie', 'sinTacc'] },
      { id: 'bunuelos', name: 'Buñuelos de acelga', desc: 'Una docena, con alioli de limón. Los mismos que hacía la abuela Nélida los domingos.', price: 8900, tags: ['veggie'] },
      { id: 'matambre', name: 'Matambre arrollado casero', desc: 'Con ensalada rusa y huevo duro. Lo hacemos los martes y dura hasta que se termina.', price: 10900, tags: ['sinTacc'] },
      { id: 'tabla', name: 'Tabla de fiambres y quesos', desc: 'Salame de Colonia Caroya, bondiola, queso de cabra, aceitunas y pan de campo.', price: 19800, tags: ['compartir'] },
    ],
  },
  {
    id: 'pastas',
    name: 'Pastas de la casa',
    intro: 'Amasadas cada mañana a las 9. Elegí la salsa que quieras: tuco, fileto, crema, mixta o manteca y salvia.',
    items: [
      { id: 'sorrentinos', name: 'Sorrentinos de calabaza y muzzarella', desc: 'Con manteca de salvia, nuez tostada y parmesano rallado en el momento.', price: 17900, tags: ['veggie'], note: 'El más pedido' },
      { id: 'tallarines', name: 'Tallarines al huevo con tuco', desc: 'El tuco de la nona: cuatro horas a fuego bajo con roast beef desmechado.', price: 15200 },
      { id: 'noquis-osobuco', name: 'Ñoquis de papa con osobuco', desc: 'Estofado de osobuco braseado en vino tinto, cebolla y laurel.', price: 18600 },
      { id: 'lasana', name: 'Lasaña de carne y verdura', desc: 'Seis capas, bechamel, tuco y muzzarella gratinada. Porción generosa.', price: 19400 },
      { id: 'ravioles', name: 'Ravioles de ricota y nuez', desc: 'Con crema de hongos de pino y ciboulette.', price: 17600, tags: ['veggie'] },
      { id: 'fideos-arrabbiata', name: 'Fideos al pomodoro picante', desc: 'Spaghetti con tomate perita, ajo dorado, ají picante y albahaca.', price: 14800, tags: ['veggie', 'picante'] },
      { id: 'noquis-sintacc', name: 'Ñoquis sin TACC al fileto', desc: 'Elaborados en un sector separado con harinas certificadas. Avisanos al pedir.', price: 16500, tags: ['veggie', 'sinTacc'] },
    ],
  },
  {
    id: 'parrilla',
    name: 'De la parrilla',
    intro: 'Carbón de quebracho y leña de espinillo. Todos los cortes salen con una guarnición a elección.',
    items: [
      { id: 'bife-chorizo', name: 'Bife de chorizo', desc: '400 g, con papas fritas o puré. Pedilo a caballo con dos huevos fritos (+$2.500).', price: 28900, tags: ['sinTacc'] },
      { id: 'vacio', name: 'Vacío de ternera', desc: 'Crocante por fuera, tierno por dentro. Con chimichurri casero.', price: 26400, tags: ['sinTacc'] },
      { id: 'entrana', name: 'Entraña con criolla', desc: 'Salsa criolla de tomate, morrón y cebolla morada.', price: 29800, tags: ['sinTacc'] },
      { id: 'pollo', name: 'Pollo deshuesado al limón', desc: 'Marinado en limón, ajo y romero, a la parrilla.', price: 19900, tags: ['sinTacc'] },
      { id: 'parrillada', name: 'Parrillada para dos', desc: 'Asado, vacío, chorizo, morcilla y mollejas. Con dos guarniciones.', price: 54000, tags: ['sinTacc', 'compartir'] },
    ],
  },
  {
    id: 'cocina',
    name: 'Milanesas y cocina de olla',
    intro: 'Lo que se come en un bodegón como corresponde: abundante y para compartir.',
    items: [
      { id: 'mila-napo', name: 'Milanesa napolitana para dos', desc: 'De nalga, con jamón cocido, salsa de tomate y muzzarella. Con papas fritas.', price: 32500, tags: ['compartir'], note: 'Firma de la casa' },
      { id: 'mila-caballo', name: 'Milanesa a caballo', desc: 'De nalga, con dos huevos fritos y papas fritas.', price: 21800 },
      { id: 'mila-berenjena', name: 'Milanesa de berenjena napolitana', desc: 'Berenjena rebozada, salsa de tomate, muzzarella y orégano. Con ensalada mixta.', price: 17400, tags: ['veggie'] },
      { id: 'bondiola', name: 'Bondiola braseada 8 horas', desc: 'En cerveza negra, con puré rústico de papa y manzana asada.', price: 23600, tags: ['sinTacc'] },
      { id: 'guiso', name: 'Guiso de lentejas', desc: 'Con chorizo colorado, panceta y pimentón picante.', price: 16200, tags: ['picante', 'sinTacc'], note: 'Solo jueves' },
    ],
  },
  {
    id: 'guarniciones',
    name: 'Guarniciones',
    intro: 'Para sumar al plato o al centro de la mesa.',
    items: [
      { id: 'papas-fritas', name: 'Papas fritas', desc: 'Cortadas a mano todos los días.', price: 7900, tags: ['veggie'] },
      { id: 'provenzal', name: 'Papas a la provenzal', desc: 'Con ajo y perejil fresco.', price: 8900, tags: ['veggie'] },
      { id: 'pure-calabaza', name: 'Puré de calabaza', desc: 'Con manteca y nuez moscada.', price: 6900, tags: ['veggie', 'sinTacc'] },
      { id: 'mixta', name: 'Ensalada mixta', desc: 'Lechuga, tomate y cebolla, con aceite de oliva y aceto.', price: 6500, tags: ['veggie', 'sinTacc'] },
    ],
  },
  {
    id: 'postres',
    name: 'Postres',
    intro: 'Hay que dejar lugar. En serio.',
    items: [
      { id: 'flan', name: 'Flan casero mixto', desc: 'Con dulce de leche y crema batida. La receta no se negocia.', price: 7800, tags: ['veggie', 'sinTacc'] },
      { id: 'panqueques', name: 'Panqueques con dulce de leche', desc: 'Dos, con azúcar quemada por arriba.', price: 8200, tags: ['veggie'] },
      { id: 'budin-pan', name: 'Budín de pan', desc: 'Con caramelo y un toque de naranja.', price: 7200, tags: ['veggie'] },
      { id: 'tiramisu', name: 'Tiramisú de la casa', desc: 'Vainillas mojadas en café de filtro y mascarpone.', price: 8900, tags: ['veggie'] },
      { id: 'vigilante', name: 'Queso y dulce', desc: 'Queso de campo con dulce de membrillo o batata.', price: 6800, tags: ['veggie', 'sinTacc'] },
    ],
  },
  {
    id: 'bebidas',
    name: 'Vermut y bebidas',
    intro: 'Sifón en la mesa siempre. Vermut a toda hora.',
    items: [
      { id: 'vermut', name: 'Vermut de la casa', desc: 'Rojo, con soda, hielo y rodaja de naranja. Con maní y aceitunas.', price: 6500, tags: ['sinTacc'], note: 'A toda hora' },
      { id: 'jarra-malbec', name: 'Malbec de la casa', desc: 'Jarra de 500 ml. Bodega de Luján de Cuyo.', price: 12500, tags: ['sinTacc'] },
      { id: 'pinta', name: 'Cerveza tirada', desc: 'Pinta de rubia o roja de una cervecería rosarina.', price: 6900 },
      { id: 'limonada', name: 'Limonada con jengibre', desc: 'Exprimida en el momento, con menta y jengibre.', price: 5800, tags: ['veggie', 'sinTacc'] },
      { id: 'sifon', name: 'Sifón de soda', desc: 'De vidrio, como tiene que ser.', price: 2500, tags: ['veggie', 'sinTacc'] },
    ],
  },
];

export const allItems = menu.flatMap((c) => c.items);
export const findItem = (id: string) => allItems.find((i) => i.id === id)!;
export const ars = (n: number) => '$' + n.toLocaleString('es-AR');
