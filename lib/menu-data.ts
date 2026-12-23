export type MenuPrice = number | string

export type MenuVariant = {
  label: string
  price?: MenuPrice
}

export type MenuItem = {
  name: string
  note?: string
  price?: MenuPrice
  variants?: MenuVariant[]
}

export type MenuGroup = {
  title?: string
  note?: string
  items: MenuItem[]
}

export type MenuTab = {
  id: string
  label: string
  title: string
  blurb?: string
  groups: MenuGroup[]
}

export type FeastPackage = {
  id: string
  name: string
  price: number
  serves: string
  inclusions: string[]
  freebie?: string
  signature?: boolean
}

export type PrintedMenuPage = {
  src: string
  label: string
  short: string
}

export const menuTabs: MenuTab[] = [
  {
    id: 'specialties',
    label: 'Specialties',
    title: 'Specialties',
    blurb: 'House specialties and appetizers to open the table.',
    groups: [
      {
        title: 'Our specialty',
        items: [
          { name: 'Crispy Pata', note: 'Good for 3–4 persons', price: 750 },
          { name: 'Kare-Kare', price: 450 },
          { name: 'Sizzling Bangus Belly', price: 320 },
          { name: 'Crispy Bangus Belly w/ Ensalada', price: 350 },
          { name: 'Relyenong Bangus', price: 350 },
          { name: 'Sinigang na Bangus Belly', price: 320 },
          { name: 'Bulalo', price: 520 },
          { name: 'Fried Chicken', price: 480 },
        ],
      },
      {
        title: 'Appetizers',
        items: [
          { name: 'Kilawin Bangus', price: 270 },
          { name: 'Kilawin Tanigue', price: 320 },
          { name: 'Kilawin Tokwa’t Baboy', price: 280 },
          { name: 'Sizzling Tofu', price: 280 },
          { name: 'Fresh Lumpia', price: 150 },
        ],
      },
    ],
  },
  {
    id: 'soups',
    label: 'Soups',
    title: 'Soups',
    blurb: 'Broths and sour pots, many big enough for the table.',
    groups: [
      {
        items: [
          { name: 'Bulalo', note: 'Good for 3–4 persons', price: 520 },
          { name: 'Nilagang Baka', price: 350 },
          { name: 'Nilagang Baboy', price: 340 },
          { name: 'Sinigang na Baka', price: 340 },
          { name: 'Sinigang na Baboy', price: 340 },
          { name: 'Sinigang na Bangus Belly', price: 320 },
          { name: 'Sinigang na Bangus Belly sa Bayabas', price: 330 },
          { name: 'Sinigang na Salmon Belly sa Miso', price: 320 },
          { name: 'Sinigang na Ulo ng Salmon sa Miso', price: 310 },
          { name: 'Sinigang na Tuna Belly sa Miso', price: 340 },
          { name: 'Sinigang na Tuna Panga sa Miso', price: 320 },
          { name: 'Sinigang na Hipon', price: 320 },
          { name: 'Sinigang na Pampano sa Miso', price: 380 },
          { name: 'Sinampalukang Manok', price: 350 },
          { name: 'Seafood Bouillabaisse Soup', price: 350 },
          { name: 'Tinolang Manok', price: 350 },
          { name: 'Tinolang Tanigue', price: 350 },
          { name: 'Tinolang Pampano', price: 380 },
        ],
      },
    ],
  },
  {
    id: 'beef-pork',
    label: 'Beef & Pork',
    title: 'Beef & Pork',
    blurb: 'Beef and pork favourites, from kare-kare to lechon kawali.',
    groups: [
      {
        title: 'Beef',
        items: [
          { name: 'Kare Kare', price: 450 },
          { name: 'Sizzling Bulalo Steak', price: 520 },
          { name: 'Beef Salpicao', price: 350 },
          { name: 'Beef Kaldereta', price: 350 },
          { name: 'Beef Steak (Tagalog)', price: 350 },
        ],
      },
      {
        title: 'Pork',
        items: [
          { name: 'Patatim', price: 790 },
          { name: 'Lechon Kawali', price: 320 },
          { name: 'Pork Inihaw', price: 320 },
          { name: 'Pork Adobo', price: 320 },
          { name: 'Pork Binagoongan', price: 320 },
          { name: 'Bicol Express', price: 320 },
          { name: 'Pork Dinuguan', price: 320 },
          { name: 'Pork Sisig', price: 280 },
          { name: 'Pork BBQ', note: '10 sticks', price: 450 },
          { name: 'Sweet and Sour Pork', price: 320 },
          { name: 'Menudo', price: 330 },
        ],
      },
    ],
  },
  {
    id: 'chicken',
    label: 'Chicken',
    title: 'Chicken',
    blurb: 'Fried, buttered, crispy, or sisig.',
    groups: [
      {
        items: [
          { name: 'Fried Chicken', price: 480 },
          { name: 'Buttered Chicken', price: 380 },
          { name: 'Crispy Chicken', price: 350 },
          { name: 'Chicken Sisig', price: 320 },
        ],
      },
    ],
  },
  {
    id: 'fish-seafood',
    label: 'Fish & Seafood',
    title: 'Fish & Seafood',
    blurb: 'Bangus, pampano, tuna, squid, shrimp, and more from the market.',
    groups: [
      {
        title: 'Fish',
        items: [
          { name: 'Grilled Bangus Belly w/ Ensalada', price: 320 },
          { name: 'Bangus Belly Steak', price: 320 },
          { name: 'Daing Boneless Bangus w/ Fried Talong and Bagoong', price: 320 },
          { name: 'Sizzling Bangus Belly', price: 320 },
          { name: 'Crispy Bangus Belly w/ Ensalada', price: 350 },
          { name: 'Crispy Boneless Tilapia w/ Ensalada', price: 350 },
          { name: 'Bangus Belly in Lemon Butter Sauce', price: 320 },
          { name: 'Paksiw na Bangus Belly', price: 320 },
          { name: 'Sizzling Tuna Belly', price: 320 },
          { name: 'Sweet and Sour Fish Fillet', price: 300 },
          { name: 'Bangus Sisig', price: 320 },
          { name: 'Relyenong Bangus', note: '500 grams', price: 350 },
          { name: 'Bangus Shanghai', price: 250 },
          { name: 'Inihaw na Boneless Bangus', note: 'Good for 2–3 persons', price: 350 },
          { name: 'Spicy Boneless Bangus', price: 350 },
          {
            name: 'Fried Pampano w/ Ensalada',
            note: 'Mango, onions, tomatoes & bagoong',
            price: 380,
          },
          { name: 'Paksiw na Pampano', price: 380 },
          { name: 'Pinangat na Pampano sa Kamatis', price: 380 },
          { name: 'Inihaw na Pampano w/ Ensalada', price: 380 },
        ],
      },
      {
        title: 'Squid',
        items: [
          { name: 'Calamares Rebosado', price: 290 },
          { name: 'Adobong Pusit', price: 380 },
          { name: 'Sizzling Pusit', price: 320 },
        ],
      },
      {
        title: 'Shrimp',
        items: [
          { name: 'Ginataang Hipon', price: 380 },
          { name: 'Garlic Buttered Shrimp', price: 390 },
          { name: 'Camaron Rebosado', price: 350 },
          { name: 'Tempura', price: 350 },
        ],
      },
      {
        title: 'Other seafood',
        items: [
          { name: 'Baked Tahong', price: 300 },
          { name: 'Inihaw na Pusit', note: '2 pieces', price: 350 },
        ],
      },
    ],
  },
  {
    id: 'vegetables',
    label: 'Vegetables',
    title: 'Vegetables',
    blurb: 'Greens and garden dishes cooked the Filipino way.',
    groups: [
      {
        items: [
          { name: 'Pakbet Lechon Kawali', price: 350 },
          { name: 'Pakbet Bangus Belly', price: 350 },
          { name: 'Chopsuey Guisado', price: 350 },
          { name: 'Adobong Kangkong / Lechon Kawali', price: 230 },
          { name: 'Beef Broccoli', price: 280 },
          { name: 'Chicharo Guisado', price: 250 },
          { name: 'Ampalaya con Carne', price: 230 },
          { name: 'Laing', price: 230 },
          { name: 'Relyenong Talong', price: 220 },
          { name: 'Burong Asan (Isda) with Talong, Okra, Sitaw, Mustasa', price: 220 },
          { name: 'Kilawing Puso ng Saging', price: 230 },
          { name: 'Munggo Gisado', note: 'Pork chicharon or tinapa', price: 250 },
        ],
      },
    ],
  },
  {
    id: 'rice-silog',
    label: 'Rice & Silog',
    title: 'Rice & Silog',
    blurb: 'Silog meals, rice meals, platters, and bento combos.',
    groups: [
      {
        title: 'Silog meals',
        note: 'All ₱120',
        items: [
          { name: 'Tapsilog', price: 120 },
          { name: 'Bangus Belly Silog', price: 120 },
          { name: 'Daing Boneless Bangus Silog', price: 120 },
          { name: 'Bangus Shanghai Silog', price: 120 },
          { name: 'Porcsilog', price: 120 },
          { name: 'Chicksilog', price: 120 },
          { name: 'Tocilog', price: 120 },
          { name: 'Longsilog', price: 120 },
          { name: 'Tortang Giniling Silog', price: 120 },
          { name: 'Corned Beef Silog', price: 120 },
          { name: 'Maling Silog', price: 120 },
          { name: 'Hungarian Silog', price: 120 },
        ],
      },
      {
        title: 'Meals with rice',
        items: [
          { name: 'Sinigang Bangus Belly w/ Rice', price: 200 },
          { name: 'Pork Sinigang w/ Rice', price: 200 },
          { name: 'Adobo Rice', price: 200 },
          { name: 'Sizzling Chicken w/ Rice', price: 220 },
          { name: 'Pork Sisig w/ Rice', price: 220 },
          { name: 'Bangus Sisig w/ Rice', price: 220 },
          { name: 'Chicken Sisig w/ Rice', price: 220 },
        ],
      },
      {
        title: 'Platter rice',
        note: 'Good for 5 persons',
        items: [
          { name: 'Shanghai Rice', price: 300 },
          { name: 'Fried Rice', price: 200 },
          { name: 'Seafood Paella Rice', price: 650 },
          { name: 'Aligue Rice', price: 350 },
          { name: 'Plain Rice', price: 150 },
          { name: 'Yang Chow Rice', price: 350 },
          { name: 'Tinapa Rice', price: 150 },
          { name: 'Squid Rice', price: 650 },
          { name: 'Garlic Fried Rice', price: 300 },
        ],
      },
      {
        title: 'Bento combo meals',
        note: 'All ₱200',
        items: [
          {
            name: 'Bento Combo Meals',
            note: 'Choose from combos A to K',
            price: 200,
            variants: [
              { label: 'A · Lechon Kawali and Kare Kare' },
              { label: 'B · Fried Chicken and Lumpiang Sariwa' },
              { label: 'C · Sizzling Bangus Belly and Pancit Mixed' },
              { label: 'D · Buttered Chicken and Pancit Mixed' },
              { label: 'E · Pork Steak and Bangus Shanghai' },
              { label: 'F · Sweet & Sour and Pancit Mixed' },
              { label: 'G · Fried Chicken and Kare Kare' },
              { label: 'H · Daing Boneless Bangus and Pancit Mixed' },
              { label: 'I · Daing Boneless Bangus and Pinakbet' },
              { label: 'J · Fried Chicken and Chopsuey' },
              { label: 'K · Lechon Kawali and Chopsuey' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'pancit',
    label: 'Pancit & Bilao',
    title: 'Pancit & Bilao',
    blurb: 'Pancit by the order or bilao for a crowd, priced by headcount.',
    groups: [
      {
        title: 'Special pancit',
        note: 'With lechon kawali toppings. Pancit mixed (bihon & canton), bihon, canton, or sotanghon.',
        items: [
          {
            name: 'Special Pancit',
            note: 'Short order',
            variants: [
              { label: '2–3 persons', price: 250 },
              { label: '4–5 persons', price: 450 },
              { label: '8–10 persons', price: 650 },
              { label: '12–15 persons', price: 850 },
              { label: '15–20 persons', price: 1250 },
              { label: '20–25 persons', price: 1650 },
            ],
          },
          {
            name: 'Canton only or sotanghon only',
            note: 'Add-on to a special pancit order',
            price: 'Add ₱100',
          },
        ],
      },
      {
        title: 'Pancit Palabok',
        note: 'Short order',
        items: [
          {
            name: 'Pancit Palabok',
            variants: [
              { label: '2–3 persons', price: 280 },
              { label: '4–5 persons', price: 590 },
              { label: '8–10 persons', price: 780 },
              { label: '12–15 persons', price: 980 },
              { label: '15–20 persons', price: 1390 },
            ],
          },
        ],
      },
      {
        title: 'Bilao Fiesta',
        items: [
          { name: 'Fiesta Platter Seafood and Meat', note: 'Good for 6–8 persons', price: 1450 },
          { name: 'Garlic Buttered Shrimp', note: 'Good for 6–8 persons', price: 1450 },
          { name: 'Baked Tahong', note: 'Good for 6–8 persons', price: 850 },
          { name: 'Garlic Buttered Crab', note: 'Advance order only', price: 'Price may vary' },
          { name: 'Bangus Shanghai Bilao', note: 'Good for 10 persons', price: 750 },
          { name: 'Mixed Garlic Buttered', note: 'Advance order only', price: 'Price may vary' },
        ],
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    title: 'Love Blend Series',
    blurb: 'Fruit shakes, couple blends, and house combinations.',
    groups: [
      {
        title: 'Single blends',
        items: [
          { name: 'Apple Shake', price: 130 },
          { name: 'Avocado Shake', price: 130 },
          { name: 'Banana Shake', price: 130 },
          { name: 'Buko Shake', price: 130 },
          { name: 'Carrot Shake', price: 130 },
          { name: 'Green Mango Shake', price: 130 },
          { name: 'Papaya Shake', price: 130 },
          { name: 'Pineapple Shake', price: 130 },
          { name: 'Watermelon Shake', price: 130 },
          { name: 'Melon Shake', price: 130 },
          { name: 'Mango Shake', price: 130 },
          { name: 'Mango Graham Shake', price: 180 },
          { name: 'Milo Dinosaur Shake', price: 180 },
        ],
      },
      {
        title: 'Couple blends',
        items: [
          { name: 'Mango & Melon Shake', price: 150 },
          { name: 'Mango & Banana Shake', price: 150 },
          { name: 'Mango & Pineapple Shake', price: 150 },
          { name: 'Mango & Apple Shake', price: 150 },
          { name: 'Mango & Carrot Shake', price: 150 },
        ],
      },
      {
        title: 'Complicated blends',
        items: [
          {
            name: 'Mixed Signals',
            note: 'Orange + apple + carrot + mango',
            price: 180,
          },
          {
            name: 'On & Off',
            note: 'Orange + mango + pineapple + melon',
            price: 180,
          },
          {
            name: 'Almost',
            note: 'Orange + mango + watermelon + banana',
            price: 180,
          },
          {
            name: 'Unchosen',
            note: 'Orange + papaya + watermelon + mango',
            price: 180,
          },
        ],
      },
    ],
  },
]

export const feastPackages: FeastPackage[] = [
  {
    id: 'package-1',
    name: 'Package 1',
    price: 1269,
    serves: 'Serves 3–4 pax',
    inclusions: [
      'Special pancit (bihon & canton w/ lechon kawali toppings)',
      'Fried chicken',
      'Kare-kare',
      'Plain rice (3 cups)',
    ],
    freebie: '1.5 Coke',
  },
  {
    id: 'package-2',
    name: 'Package 2',
    price: 1799,
    serves: 'Serves 4–6 pax',
    inclusions: [
      'Kare-kare',
      'Special pancit',
      'Garlic buttered shrimp',
      'Crispy bangus belly with ensalada',
      'Platter plain rice',
    ],
    freebie: '1.5 Coke',
  },
  {
    id: 'package-3',
    name: 'Package 3',
    price: 2999,
    serves: 'Serves 8–10 pax',
    inclusions: [
      'Pancit mixed with lechon kawali toppings',
      'Fried chicken',
      'Bangus shanghai bilao',
      'Kalderetang baka',
      'Platter plain rice',
    ],
    freebie: '1.5 Coke',
  },
  {
    id: 'package-4',
    name: 'Package 4',
    price: 3149,
    serves: 'Serves 10–12 pax',
    inclusions: [
      'Pork sisig',
      'Kare-kare',
      'Lechon kawali',
      'Garlic buttered shrimp',
      'Crispy bangus belly with ensalada',
      'Platter plain rice',
    ],
    freebie: 'Laing',
  },
  {
    id: 'package-5',
    name: 'Package 5',
    price: 4999,
    serves: 'Serves 15–20 pax',
    inclusions: [
      'Crispy pata',
      'Pancit mixed with lechon kawali toppings',
      'Garlic buttered shrimp bilao',
      'Pakbet lechon kawali',
      'Platter plain rice',
    ],
    freebie: 'Bangus shanghai',
  },
  {
    id: 'tantans-pulutan',
    name: 'Tantan’s Pulutan Package',
    price: 1699,
    serves: 'Serves 6–8 pax',
    inclusions: ['Crispy pata', 'Kilawin bangus', 'Bangus shanghai', 'Chicharon bulaklak'],
    freebie: 'Tokwa’t baboy',
    signature: true,
  },
]

export const printedMenuPages: PrintedMenuPage[] = [
  { src: '/images/menu/menu-1.webp', label: 'Specialties, appetizers & soups', short: 'Page 1' },
  { src: '/images/menu/menu-2.webp', label: 'Beef, pork, chicken, squid, fish, shrimp & seafood', short: 'Page 2' },
  { src: '/images/menu/menu-3.webp', label: 'Vegetables, silog, rice meals, platters & bento combos', short: 'Page 3' },
  { src: '/images/menu/menu-4.webp', label: 'Special pancit, pancit palabok & bilao fiesta', short: 'Page 4' },
  { src: '/images/menu/menu-5.webp', label: 'Packages 1 & 2', short: 'Page 5' },
  { src: '/images/menu/menu-6.webp', label: 'Packages 3 & 4', short: 'Page 6' },
  { src: '/images/menu/menu-7.webp', label: 'Package 5 & Tantan’s Pulutan Package', short: 'Page 7' },
  { src: '/images/menu/menu-shakes-list.webp', label: 'Love Blend Series · price list', short: 'Shakes list' },
  { src: '/images/menu/menu-shakes-grid.webp', label: 'Love Blend Series · drink board', short: 'Shakes board' },
]

export function formatPrice(price: MenuPrice): string {
  if (typeof price === 'number') return `₱${price.toLocaleString('en-US')}`
  return price
}
