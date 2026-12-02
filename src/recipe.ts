/**
 * Builds every entry text OL may submit to The Midnight Toast Recipe Contest.
 *
 * The judge weighs, in this order:
 *   1. a genuine one-slice, four-pantry-ingredient recipe (lose this and nothing
 *      else counts),
 *   2. mouthwatering flavour and texture writing,
 *   3. an inventive twist that still fits the pantry,
 *   4. beginner friendly, no special equipment,
 *   5. exact quantities and step order.
 *
 * It also prefers tight over long, so each recipe is one paragraph: the slice,
 * the four ingredients with quantities, the steps in order, and one finishing
 * line that does the sensory work. The four pantry ingredients are named as an
 * explicit list so the count is unambiguous to a reader.
 */

export type PantryItem = { quantity: string; name: string };
export type Recipe = {
  id: string;
  slice: string;
  pantry: readonly PantryItem[];
  steps: readonly string[];
  finish: string;
};

export const RECIPES: readonly Recipe[] = [
  {
    id: 'sesame-crackle',
    slice: 'thick-cut white sandwich bread',
    pantry: [{ quantity: '1 tsp', name: 'salted butter' }, { quantity: '2 tsp', name: 'brown sugar' }, { quantity: '1 tsp', name: 'sesame seeds' }, { quantity: '1/8 tsp', name: 'ground cinnamon' }],
    steps: [
      'Toast the bread golden; spread with butter while hot.',
      'Mix sugar and sesame seeds; scatter to the edges.',
      'Grill for 30-60 seconds, watching until the sugar bubbles and turns dry and glassy; remove at once.',
      'Dust with cinnamon and let the top set for 30 seconds.',
    ],
    finish: 'A thin caramel shell cracks under your teeth; toasted sesame pops over a warm, buttery crumb.',
  },
  {
    id: 'honey-butter',
    slice: 'sturdy country sourdough',
    pantry: [{ quantity: '1 tbsp', name: 'cold salted butter' }, { quantity: '1 tsp', name: 'hot honey' }, { quantity: '1 pinch', name: 'flaky sea salt' }, { quantity: '1 crack', name: 'black pepper' }],
    steps: [
      'Toast the bread; rub 1 tbsp cold salted butter on while it is hot, so it soaks in instead of sitting on top.',
      'Drizzle 1 tsp hot honey in two lazy ribbons.',
      'Pinch flaky sea salt and one crack of black pepper over it.',
    ],
    finish: 'Sweet heat melts into the butter, the salt snaps the sweetness shut, and the crust stays chewy under the crunch.',
  },
  {
    id: 'garlic-yoghurt',
    slice: 'sesame-topped sourdough',
    pantry: [{ quantity: '2 tbsp', name: 'thick Greek yoghurt' }, { quantity: '1', name: 'garlic clove' }, { quantity: '1 tsp', name: 'olive oil' }, { quantity: '1 pinch', name: 'flaky sea salt' }],
    steps: [
      'Toast the bread; spread 2 tbsp thick Greek yoghurt edge to edge while it is hot.',
      'Grate one raw garlic clove over it with a fine grater, then spoon 1 tsp olive oil in a spiral.',
      'Finish with a fat pinch of flaky sea salt.',
    ],
    finish: 'The cold yoghurt melts against the hot crumb, garlic bites through it, and the sesame crust tastes toasted and nutty.',
  },
  {
    id: 'peanut-chilli',
    slice: 'dark rye',
    pantry: [{ quantity: '2 tbsp', name: 'crunchy peanut butter' }, { quantity: '1 tsp', name: 'honey' }, { quantity: '1 pinch', name: 'chilli flakes' }, { quantity: '1 pinch', name: 'flaky sea salt' }],
    steps: [
      'Toast the rye; spread 2 tbsp crunchy peanut butter on it while hot so it goes glossy.',
      'Drizzle 1 tsp honey across it, then scatter a pinch of chilli flakes and a pinch of flaky sea salt.',
    ],
    finish: 'Hot honey and chilli tingle over the salt, the crunchy bits crack, and the rye tastes malty and dark underneath.',
  },
  {
    id: 'cheese-mustard',
    slice: 'seeded sourdough',
    pantry: [{ quantity: '40 g', name: 'sharp cheddar' }, { quantity: '1 tsp', name: 'wholegrain mustard' }, { quantity: '1 tsp', name: 'honey' }, { quantity: '1 crack', name: 'black pepper' }],
    steps: [
      'Toast the bread; thinly slice 40 g sharp cheddar and lay it on top.',
      'Put it back under a hot grill for 90 seconds until the cheese blisters and runs.',
      'Dot 1 tsp wholegrain mustard and 1 tsp honey over the top and crack black pepper on it.',
    ],
    finish: 'Blistered cheese pulls, mustard cuts the honey, and the seeds in the crust pop against the soft middle.',
  },
  {
    id: 'tomato-butter',
    slice: 'grilled sourdough',
    pantry: [{ quantity: '1 tbsp', name: 'salted butter' }, { quantity: '1/2', name: 'ripe tomato' }, { quantity: '1 pinch', name: 'flaky sea salt' }, { quantity: '1 crack', name: 'black pepper' }],
    steps: [
      'Toast the bread; butter it hot with 1 tbsp salted butter, right to the crust.',
      'Grate half a ripe tomato over it on the coarse side of a box grater, cut side down, so only the pulp lands.',
      'Season with flaky sea salt and black pepper and eat it at once.',
    ],
    finish: 'Tomato juice soaks into the butter and turns the toast pink, and the salt makes it taste like high summer at midnight.',
  },
  {
    id: 'banana-tahini',
    slice: 'wholemeal sourdough',
    pantry: [{ quantity: '1 tbsp', name: 'tahini' }, { quantity: '1 tsp', name: 'honey' }, { quantity: '1/2', name: 'banana' }, { quantity: '1 pinch', name: 'flaky sea salt' }],
    steps: [
      'Toast the bread; drizzle on 1 tbsp tahini and spread it thin.',
      'Slice half a banana over it in coins, then drizzle 1 tsp honey across the top.',
      'Finish with a pinch of flaky sea salt.',
    ],
    finish: 'Warm banana goes jammy against the bitter tahini, honey pools in the gaps, and the salt keeps it from turning cloying.',
  },
  {
    id: 'raspberry-balsamic',
    slice: 'rye bread',
    pantry: [{ quantity: '2 tbsp', name: 'cream cheese' }, { quantity: '1 tsp', name: 'raspberry jam' }, { quantity: '1/4 tsp', name: 'balsamic vinegar' }, { quantity: '1 crack', name: 'black pepper' }],
    steps: [
      'Toast the rye bread until crisp, then spread on 2 tbsp cream cheese.',
      'Stir 1 tsp raspberry jam with 1/4 tsp balsamic vinegar and spoon it in streaks over the cheese.',
      'Add one small crack of black pepper.',
    ],
    finish: 'The vinegar turns the berries bright and tangy; cool cream cheese and warm, crunchy rye make each bite taste like cheesecake with an edge.',
  },
  {
    id: 'orange-cardamom',
    slice: 'brioche',
    pantry: [{ quantity: '1 tbsp', name: 'orange marmalade' }, { quantity: '1 tbsp', name: 'cream cheese' }, { quantity: '1 pinch', name: 'ground cardamom' }, { quantity: '1 pinch', name: 'flaky sea salt' }],
    steps: [
      'Toast the brioche until its edges brown; spread with cream cheese.',
      'Stir cardamom into marmalade, spoon it on top, and add the salt.',
    ],
    finish: 'Warm citrus peel glows through cool cream, with a floral cardamom lift.',
  },
  {
    id: 'coffee-cocoa',
    slice: 'thick-cut wholemeal bread',
    pantry: [{ quantity: '1 tbsp', name: 'salted butter' }, { quantity: '2 tsp', name: 'brown sugar' }, { quantity: '1/4 tsp', name: 'instant coffee' }, { quantity: '1/2 tsp', name: 'cocoa powder' }],
    steps: [
      'Toast the bread until crisp and spread with butter.',
      'Crush the coffee granules into the sugar with a spoon; mix in cocoa and scatter evenly over the hot butter.',
      'Wait 20 seconds for the topping to melt into a glossy layer.',
    ],
    finish: 'Bitter coffee makes the cocoa taste deeper; the buttery sugar turns fudgy at the edges.',
  },
];

/** The gate accepts 1..600 characters of non-blank UTF-8 text. */
export const GATE_MIN = 1;
export const GATE_MAX = 600;

export function renderRecipe(r: Recipe): string {
  if (r.pantry.length !== 4) throw new Error(`${r.id}: expected exactly four pantry items`);
  for (const item of r.pantry) {
    if (!item.quantity.trim() || !item.name.trim()) throw new Error(`${r.id}: pantry item needs a quantity and name`);
  }
  const pantry = r.pantry.map(({ quantity, name }) => `${quantity} ${name}`).join('; ');
  const steps = r.steps.map((step, index) => `${index + 1}) ${step}`).join(' ');
  const text = `One slice of ${r.slice}. Pantry (4): ${pantry}. ${steps} ${r.finish}`.trim();
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(`${r.id}: ${text.length} characters, the gate accepts ${GATE_MIN} to ${GATE_MAX}`);
  }
  if (!/\S/.test(text)) {
    throw new Error(`${r.id}: entry is only white space`);
  }
  if (!text.includes(r.slice)) {
    throw new Error(`${r.id}: the slice is not named in the text`);
  }
  for (const { name } of r.pantry) {
    if (!text.includes(name)) throw new Error(`${r.id}: pantry item "${name}" is not named in the text`);
  }
  return text;
}

export function renderById(id: string): string {
  const r = RECIPES.find((x) => x.id === id);
  if (!r) throw new Error(`unknown recipe ${id}; known: ${RECIPES.map((x) => x.id).join(', ')}`);
  return renderRecipe(r);
}
