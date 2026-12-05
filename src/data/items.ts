/**
 * Starter list of baby items.
 *
 * Prices are rough US ranges for planning only. They are placeholders to make
 * the app feel real while you build it. Before launch, research and update
 * them (and note the date you checked).
 */

export type Priority = 'must-have' | 'nice-to-have' | 'skip';

export type Dupe = {
  /** A generic description of the cheaper option, not a brand. */
  name: string;
  price: number;
  note?: string;
};

export type BabyItem = {
  id: string;
  name: string;
  priority: Priority;
  /** A typical price for the popular / premium version. */
  typicalPrice: number;
  why: string;
  dupes: Dupe[];
  /** Safety-critical items should be bought new and meet current standards. */
  buyNewOnly?: boolean;
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  'must-have': 'Must-have',
  'nice-to-have': 'Nice to have',
  skip: 'Probably skip',
};

export const ITEMS: BabyItem[] = [
  {
    id: 'car-seat',
    name: 'Infant car seat',
    priority: 'must-have',
    typicalPrice: 300,
    why: 'Most hospitals will not let you drive home without one.',
    buyNewOnly: true,
    dupes: [
      {
        name: 'Convertible car seat (rear-facing from birth)',
        price: 150,
        note: 'Lasts for years instead of months. Every seat sold in the US must meet the same federal safety standard.',
      },
    ],
  },
  {
    id: 'safe-sleep',
    name: 'Crib or bassinet',
    priority: 'must-have',
    typicalPrice: 400,
    why: 'Baby needs a flat, firm, empty place to sleep.',
    buyNewOnly: true,
    dupes: [
      { name: 'Basic bassinet', price: 80 },
      { name: 'Play yard with bassinet insert', price: 100, note: 'Doubles as a travel crib.' },
    ],
  },
  {
    id: 'diapers',
    name: 'Diapers and wipes (first month)',
    priority: 'must-have',
    typicalPrice: 120,
    why: 'Newborns can go through 8 to 12 diapers a day.',
    dupes: [{ name: 'Store-brand diapers and wipes', price: 60 }],
  },
  {
    id: 'feeding',
    name: 'Bottles',
    priority: 'must-have',
    typicalPrice: 80,
    why: 'Needed for formula, pumped milk, or giving a partner a turn.',
    dupes: [{ name: 'Basic bottle starter set', price: 25 }],
  },
  {
    id: 'clothes',
    name: 'Onesies and sleepers',
    priority: 'must-have',
    typicalPrice: 150,
    why: 'Babies grow out of newborn sizes in weeks.',
    dupes: [
      {
        name: 'Secondhand clothing bundle',
        price: 30,
        note: 'Clothes are a great thing to buy used.',
      },
    ],
  },
  {
    id: 'stroller',
    name: 'Stroller',
    priority: 'nice-to-have',
    typicalPrice: 900,
    why: 'Handy, but a carrier works for the first months.',
    dupes: [
      { name: 'Car seat frame stroller', price: 80, note: 'Clicks onto the infant car seat.' },
      { name: 'Used full-size stroller', price: 150 },
    ],
  },
  {
    id: 'carrier',
    name: 'Baby carrier',
    priority: 'nice-to-have',
    typicalPrice: 200,
    why: 'Keeps your hands free and calms a fussy baby.',
    dupes: [{ name: 'Stretchy wrap', price: 35 }],
  },
  {
    id: 'monitor',
    name: 'Video baby monitor',
    priority: 'nice-to-have',
    typicalPrice: 300,
    why: 'Peace of mind if baby sleeps in another room.',
    dupes: [{ name: 'Audio-only monitor', price: 35 }],
  },
  {
    id: 'wipe-warmer',
    name: 'Wipe warmer',
    priority: 'skip',
    typicalPrice: 30,
    why: 'Most parents say they never needed it.',
    dupes: [],
  },
  {
    id: 'changing-table',
    name: 'Changing table',
    priority: 'skip',
    typicalPrice: 200,
    why: 'A changing pad on a dresser or the floor works the same.',
    dupes: [{ name: 'Changing pad on a dresser', price: 30 }],
  },
];

/** The cheapest option for an item: its lowest dupe price, or the item itself. */
export function cheapestPrice(item: BabyItem): number {
  return Math.min(item.typicalPrice, ...item.dupes.map((d) => d.price));
}

export function formatPrice(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
