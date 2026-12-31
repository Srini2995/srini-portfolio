export type ProductType = 'brewers' | 'cups' | 'coffee';

export type ArtKind = 'filter' | 'davara' | 'tumbler' | 'bag' | 'pot' | 'tin';

export interface Product {
  slug: string;
  name: string;
  type: ProductType;
  price: number;
  short: string;
  long: string;
  facts: readonly string[];
  art: { kind: ArtKind; ground: string; metal: 'brass' | 'steel' | 'dark' };
}

/** "Second Tumbler" is an invented shop. None of these products exist. */
export const products: readonly Product[] = [
  {
    slug: 'brass-filter',
    name: 'Brass filter',
    type: 'brewers',
    price: 1450,
    short: 'Two cups, slow drip',
    long: 'Fill the top cup, press the coffee flat, pour, and leave it for fifteen minutes. The decoction is ready when the dripping stops.',
    facts: ['Makes 2 cups', '150 ml', 'Tin-lined brass', 'Hand wash'],
    art: { kind: 'filter', ground: '#0b6b4f', metal: 'brass' },
  },
  {
    slug: 'steel-filter',
    name: 'Steel filter',
    type: 'brewers',
    price: 520,
    short: 'The everyday one',
    long: 'The filter most kitchens keep on the counter. Finer holes than usual, so less powder ends up in the cup.',
    facts: ['Makes 4 cups', '300 ml', 'Stainless steel', 'Dishwasher safe'],
    art: { kind: 'filter', ground: '#ffb300', metal: 'steel' },
  },
  {
    slug: 'davara-set',
    name: 'Davara and tumbler',
    type: 'cups',
    price: 680,
    short: 'Pour it a metre high',
    long: 'The wide davara cools the coffee and the tall tumbler builds the froth. Pour between them until it looks right.',
    facts: ['Set of 2', '180 ml', 'Solid brass', 'Hand wash'],
    art: { kind: 'davara', ground: '#d8315b', metal: 'brass' },
  },
  {
    slug: 'steel-tumblers',
    name: 'Steel tumblers',
    type: 'cups',
    price: 360,
    short: 'Four, stackable',
    long: 'Straight sides and a rolled lip, so they stack without sticking and don’t burn your fingers at the top.',
    facts: ['Set of 4', '160 ml', 'Stainless steel', 'Dishwasher safe'],
    art: { kind: 'tumbler', ground: '#2e5bff', metal: 'steel' },
  },
  {
    slug: 'peaberry',
    name: 'Peaberry, dark roast',
    type: 'coffee',
    price: 420,
    short: 'No chicory at all',
    long: 'Small round beans that roast evenly. Heavy, a little smoky, and strong enough to stand up to a lot of milk.',
    facts: ['250 g', 'Ground for filter', 'Roasted weekly', '100% coffee'],
    art: { kind: 'bag', ground: '#ff7a1a', metal: 'dark' },
  },
  {
    slug: 'eighty-twenty',
    name: 'Eighty twenty blend',
    type: 'coffee',
    price: 310,
    short: 'With 20% chicory',
    long: 'The classic hotel-style mix. Chicory makes the decoction thicker and slightly sweet, and it goes further.',
    facts: ['250 g', 'Ground for filter', 'Roasted weekly', '80% coffee, 20% chicory'],
    art: { kind: 'bag', ground: '#7a3ff2', metal: 'steel' },
  },
  {
    slug: 'milk-pot',
    name: 'Milk pot',
    type: 'brewers',
    price: 890,
    short: 'Boils over less',
    long: 'A tall pot with a wide lip. The extra height gives you time to reach the stove before the milk does.',
    facts: ['1 litre', 'Steel, copper base', 'Works on gas and induction', 'Dishwasher safe'],
    art: { kind: 'pot', ground: '#00a7a0', metal: 'steel' },
  },
  {
    slug: 'coffee-tin',
    name: 'Coffee tin',
    type: 'brewers',
    price: 450,
    short: 'Keeps powder fresh',
    long: 'Two lids, one inside the other. Holds a full 250 g pack with room for the spoon.',
    facts: ['Holds 250 g', 'Brass', 'Two lids', 'Wipe clean'],
    art: { kind: 'tin', ground: '#1d2b53', metal: 'brass' },
  },
];

export const productTypes: readonly { id: ProductType; label: string }[] = [
  { id: 'brewers', label: 'Brewing' },
  { id: 'cups', label: 'Cups' },
  { id: 'coffee', label: 'Coffee' },
];

export function findProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export type Sort = 'featured' | 'price';

export function listProducts(type?: string, sort?: string): Product[] {
  const known = productTypes.some((entry) => entry.id === type);
  const list = known ? products.filter((product) => product.type === type) : [...products];
  return sort === 'price' ? list.toSorted((a, b) => a.price - b.price) : list;
}
