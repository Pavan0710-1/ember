export const business = {
  name: 'EMBER',
  descriptor: 'Fire dining',
  city: 'Melbourne',
  region: 'Naarm / Melbourne',
  precinct: 'Fitzroy, Melbourne',
  country: 'Australia',
  serviceDays: 'Wednesday – Sunday',
  serviceStart: '5:30 pm',
  locationDetail: 'Victoria, Australia',
  phone: '',
  email: '',
  hours: [
    ['Monday — Tuesday', 'Closed'],
    ['Wednesday — Thursday', '5:30 pm – 10:00 pm'],
    ['Friday — Saturday', '5:30 pm – 11:00 pm'],
    ['Sunday', '5:30 pm – 9:00 pm'],
  ],
  map: 'https://www.openstreetmap.org/?mlat=-37.7991&mlon=144.9783#map=15/-37.7991/144.9783',
  portfolio: 'https://pavanp.me',
  notice: 'EMBER is a fictional restaurant and portfolio demonstration by PAVANP.',
  transaction: 'Demonstration only. No payment is taken and nothing is sent to a restaurant.',
  timezone: 'Australia/Melbourne',
  locale: 'en-AU',
  currency: 'AUD',
};

export const reservation = {
  maxGuests: 8,
  windowDays: 60,
  eventMinGuests: 9,
  eventMaxGuests: 50,
  closedDays: [1, 2],
  times: ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'],
  lastTimeByDay: { 0: '20:00', 3: '20:30', 4: '20:30' },
  seating: ['Dining room', 'Hearth counter', 'Private dining', 'Table for two', 'Group dining', 'Any seating'],
  occasions: ['No special occasion', 'Birthday', 'Anniversary', 'Celebration', 'Business dinner'],
};

export const ordering = {
  voucherAmounts: [50, 100, 150, 250],
  pickup: ['As soon as possible · about 30 minutes', 'In about 45 minutes', 'In about 60 minutes'],
  maxItemQuantity: 20,
};

export const animation = {
  smoothSeconds: 1.05,
  revealSeconds: 0.95,
  heroParallax: 21,
  emberCount: 23,
};

export const images = {
  arrival: ['arrival.webp', 'The copper hearth and long stone counter at dinner service'],
  vessels:['vessels.webp','Black stoneware and a copper spoon in grazing amber light'],
  raw:['raw.webp','Whole carrots on a slate work surface'],
  mushrooms:['mushrooms.webp','Seared king oyster mushrooms and white bean purée'],
  stonefruit:['stonefruit.webp','Roasted stone fruit with coconut cream'],
  hero: ['hero.webp', 'A ribeye cooking over flames and glowing coals'],
  bread: ['bread.webp', 'Charred sourdough and cultured butter'],
  carrots: ['carrots.webp', 'Wood-roasted carrots with herbs and yoghurt'],
  steak: ['steak.webp', 'Sliced ribeye with blistered shallots'],
  octopus: ['octopus.webp', 'Charred octopus on dark handmade stoneware'],
  tart: ['tart.webp', 'Chocolate tart with cherries and ice cream'],
  negroni: ['negroni.webp', 'Amber negroni in a rocks glass'],
  room: ['room.webp', 'A warm dining room with low light and dark timber'],
  chef: ['chef.webp', 'A cook tending the fire in a dark apron'],
  table: ['table.webp', 'Candlelit table set with stemware and folded linen'],
};

export const menu = [
  { id: 'sourdough', category: 'To begin', name: 'Hearth Sourdough', description: 'Smoked cultured butter, flaky sea salt.', price: 12, diet: ['Vegetarian'], allergens: ['Wheat', 'Milk'], photo: 'bread', pairing: 'Skin-contact Pinot Gris', takeaway: true },
  { id: 'carrots', category: 'To begin', name: 'Coal-Roasted Carrots', description: 'Black garlic yoghurt, toasted hazelnut, garden herbs.', price: 24, diet: ['Vegetarian', 'Vegan option'], allergens: ['Milk', 'Tree nuts'], photo: 'carrots', pairing: 'Banksia Spritz', takeaway: true, seasonal: true },
  { id: 'octopus', category: 'From the fire', name: 'Charred Octopus', description: 'Fennel, fermented chilli, preserved lemon.', price: 39, diet: [], allergens: ['Molluscs'], photo: 'octopus', pairing: 'Skin-contact Pinot Gris', takeaway: true, seasonal: true },
  { id: 'ribeye', category: 'From the fire', name: 'Wood-Fired Ribeye', description: 'Blistered shallot, bone marrow jus, black pepper.', price: 68, diet: [], allergens: ['Milk', 'Sulphites'], photo: 'steak', pairing: 'Heathcote Syrah', takeaway: true },
  { id: 'mushrooms', photo:'mushrooms', category: 'From the fire', name: 'King Oyster Mushrooms', description: 'White bean purée, thyme, smoked mushroom broth.', price: 34, diet: ['Vegetarian', 'Vegan'], allergens: ['Soy'], pairing: 'Banksia Spritz', takeaway: true },
  { id: 'greens', category: 'On the side', name: 'Ember Greens', description: 'Fire-blistered broccolini, lemon, roasted pepitas.', price: 16, diet: ['Vegetarian', 'Vegan'], allergens: ['No sample allergens listed'], pairing: 'Skin-contact Pinot Gris', takeaway: true },
  { id: 'tart', category: 'Something sweet', name: 'Dark Chocolate Tart', description: 'Sour cherries, vanilla bean ice cream, cocoa nib.', price: 21, diet: ['Vegetarian'], allergens: ['Wheat', 'Milk', 'Eggs', 'Soy'], photo: 'tart', pairing: 'Ember Negroni', takeaway: true },
  { id: 'stonefruit', photo:'stonefruit', category: 'Something sweet', name: 'Wood-Roasted Stone Fruit', description: 'Coconut cream, burnt honey syrup, oat crumble. Maple available for the vegan preparation.', price: 18, diet: ['Vegetarian', 'Vegan option'], allergens: ['Oats'], pairing: 'House Lemon Myrtle Soda', seasonal: true },
];

export const drinks = [
  { id: 'negroni', category: 'Cocktails', name: 'Ember Negroni', description: 'Gin, bitter aperitivo and sweet vermouth, stirred with smoked orange.', price: 25, diet: [], allergens: ['Sulphites'], photo: 'negroni', pairing: 'Dark Chocolate Tart' },
  { id: 'spritz', category: 'Cocktails', name: 'Banksia Spritz', description: 'Dry vermouth, grapefruit, native botanicals and soda.', price: 22, diet: [], allergens: ['Sulphites'], pairing: 'Coal-Roasted Carrots' },
  { id: 'pinot', category: 'Wine', name: 'Skin-contact Pinot Gris', description: 'Macedon Ranges, VIC. Peach skin, quince and fine tannin.', price: 17, diet: [], allergens: ['Sulphites'], pairing: 'Charred Octopus' },
  { id: 'syrah', category: 'Wine', name: 'Heathcote Syrah', description: 'Heathcote, VIC. Blackberry, violet and cracked pepper.', price: 19, diet: [], allergens: ['Sulphites'], pairing: 'Wood-Fired Ribeye' },
  { id: 'soda', category: 'Alcohol-free', name: 'House Lemon Myrtle Soda', description: 'Lemon myrtle cordial, citrus and sparkling water.', price: 12, diet: ['Vegan'], allergens: ['No sample allergens listed'], pairing: 'Wood-Roasted Stone Fruit' },
  { id: 'tea', category: 'Alcohol-free', name: 'Smoked Peach Iced Tea', description: 'Black tea, peach, lemon and smoked sugar.', price: 13, diet: ['Vegan'], allergens: ['No sample allergens listed'], pairing: 'Ember Greens' },
];

export const seo = {
  homeTitle: 'EMBER | Wood-fired Dining in Melbourne',
  homeDescription: 'EMBER is a fictional wood-fired restaurant in Fitzroy, Melbourne. Explore the seasonal menu and try a demonstration reservation.',
  socialImage: 'images/hero.webp',
  noIndexPages: ['404', 'cart', 'qr'],
};

export const pages = {
  tasting:{title:'The EMBER Experience', heading:'The EMBER Experience', eyebrow:'Tasting menu',description:'Compose a three-course demonstration dinner.'},
  menu: { title: 'Food Menu', eyebrow: 'From the hearth', heading: 'The Food Menu', description: 'Seasonal produce. A little smoke. Plenty to share.', image: 'steak' },
  drinks: { title: 'Drinks Menu', eyebrow: 'From the bar', heading: 'The Drinks List', description: 'Australian wines, house cocktails and thoughtful alcohol-free pours.', image: 'negroni' },
  seasonal: { title: 'Seasonal Specials', eyebrow: 'On the pass', heading: 'In Season', description: 'A short list that changes with the produce coming through the kitchen.', image: 'carrots' },
  story: { title: 'Our Story', eyebrow: 'Our story', heading: 'Built Around a Fire', description: 'EMBER imagines a neighbourhood restaurant where the hearth sets the pace.', image: 'room' },
  kitchen: { title: 'Chef & Kitchen', eyebrow: 'Chef & kitchen', heading: 'At the Hearth', description: 'A look at the techniques behind the menu, from deep coals to quick flames.', image: 'chef' },
  gallery: { title: 'Gallery', eyebrow: 'The room and the table', heading: 'EMBER in Pictures', description: 'A look at the room, the hearth and the plates that leave it.', image: 'room' },
  events: { title: 'Private Dining', eyebrow: 'Private dining & events', heading: 'A Table of Your Own', description: 'A candlelit dinner, a birthday or an evening with the whole room to yourselves.', image: 'table' },
  reservations: { title: 'Reservations', eyebrow: 'Wednesday to Sunday', heading: 'Book a Table', description: 'Choose your evening and make a demonstration reservation.', image: 'room' },
  vouchers: { title: 'Gift Vouchers', eyebrow: 'Give an evening at EMBER', heading: 'A Gift for the Table', description: 'A dinner to look forward to. Try the demonstration voucher checkout.', image: 'table' },
  visit: { title: 'Hours & Location', eyebrow: 'Plan your visit', heading: 'Find EMBER', description: 'A fictional fire-dining restaurant set in Fitzroy, Melbourne.', image: 'room' },
  contact: { title: 'Contact & FAQs', eyebrow: 'Get in touch', heading: 'Contact & FAQs', description: 'Find answers or try the demonstration contact form.', image: 'table' },
  takeaway: { title: 'Takeaway', eyebrow: 'From our fire to your table', heading: 'EMBER to Go', description: 'Choose from the sample takeaway menu and try a simulated checkout.', image: 'bread' },
  qr: { title: 'QR Menu', eyebrow: 'At your table', heading: 'Table Menu', description: 'A compact menu for browsing on your phone.' },
  cart: { title: 'Your Cart', eyebrow: 'Demo checkout', heading: 'Your Cart', description: 'Review your takeaway or gift vouchers and try the demonstration checkout.' },
};

export const home = {
  eyebrow: 'FITZROY, MELBOURNE  /  WOOD-FIRED DINING',
  titleLine: 'Pull up',
  titleAccent: 'a chair.',
  scenes: [['The grill', 'hero'], ['The room', 'room'], ['The bar', 'negroni']],
  intro: 'Seasonal Australian produce, cooked over an open flame in the heart of Melbourne.',
  philosophyTitle: 'The art of cooking with fire.',
  philosophy: 'At EMBER, the fire sets the pace. Vegetables roast slowly in the coals, well-aged cuts meet the grill, and the last of the heat softens fruit for dessert.',
  menuTitle: 'From the hearth.',
  menuIntro: 'Start with warm sourdough for the table, then see what’s coming off the grill.',
  featured: ['carrots', 'ribeye', 'tart'],
  imageCaption: 'The hearth, Fitzroy',
  closingTitle: 'Join us for dinner.',
};

export const editorial = {
  story: [
    ['A neighbourhood idea', 'EMBER is imagined as a place for a midweek dinner that goes a little longer than planned. The hearth anchors the room, with a handful of seats close enough to watch dinner take shape.'],
    ['The season sets the menu', 'The sample menu follows what might arrive from Victorian growers and producers. Some ingredients need only a kiss of the grill. Others go into the coals early and come out just before service.'],
  ],
  kitchen: [
    ['Three kinds of heat', 'The grill gives steaks a quick sear. Lower down, vegetables roast slowly in hot embers. As the fire settles, the oven holds enough heat to soften stone fruit and bake bread.'],
    ['A seat at the counter', 'The imagined hearth counter looks directly into the kitchen. It’s the best seat in the house for watching the cooks move between the grill and the pass.'],
  ],
  events: [
    ['The long table', 'A shared set menu for 10–24 guests in a reserved section of the dining room.'],
    ['Exclusive use', 'A sample whole-restaurant format for up to 50 seated guests, with a flexible menu and drinks package.'],
  ],
};

export const faqs = [
  ['Is EMBER a real restaurant?', 'EMBER is a fictional restaurant designed by PAVANP to demonstrate what an independent hospitality website can do. All transactions are simulated.'],
  ['Can I book for more than eight?', 'The table reservation demo supports up to eight guests. For larger groups, try the private dining enquiry.'],
  ['How should I read the dietary and allergen labels?', 'The menu uses illustrative ingredients and dietary labels. They have not been verified and cannot be relied on for allergy or dietary decisions.'],
  ['Can I redeem a gift voucher?', 'Demo vouchers have no monetary value. They let you explore the gift selection and checkout experience.'],
  ['Does my information leave the site?', 'Form submissions are simulated in your browser. The cart stores item details on this device. Contact details entered in the forms are not transmitted or stored by the site. Please use sample information.'],
];

export const primaryNav = [
  ['Menus', 'menu'], ['Our Story', 'story'], ['Gallery', 'gallery'], ['Private Dining', 'events'], ['Visit', 'visit'],
];

export const footerNav = [
 ['The EMBER Experience', 'tasting'],
  ['Food Menu', 'menu'], ['Drinks Menu', 'drinks'], ['Seasonal Specials', 'seasonal'], ['QR Menu', 'qr'], ['Takeaway', 'takeaway'],
  ['Our Story', 'story'], ['Chef & Kitchen', 'kitchen'], ['Gallery', 'gallery'], ['Private Dining', 'events'],
  ['Book a Table', 'reservations'], ['Gift Vouchers', 'vouchers'], ['Hours & Location', 'visit'], ['Contact & FAQs', 'contact'],
];

export const allergensNotice = 'Sample menu and AUD prices. Dietary and allergen labels are illustrative and unverified.';

export const tastings = {
  'Signature': ['sourdough','ribeye','tart'],
  'Vegetarian': ['carrots','mushrooms','tart'],
  'Plant-based': ['carrots','mushrooms','stonefruit'],
};
export const seats = [
  ['Dining room','arrival','Low light, timber banquettes and the sound of dinner service.'],
  ['Hearth counter','chef','A close view of the coals and the kitchen pass.'],
  ['Private dining','table','A separate setting for an evening shared with friends.'],
  ['Table for two','table','Two places set close to the candlelight.'],
  ['Group dining','room','A long table built around sharing plates.'],
];

// Courses use the same drink IDs and prices as the bar menu.
export const pairingFlights = {
  'Food only': [],
  'Wine & aperitivo': ['pinot', 'syrah', 'negroni'],
  'Alcohol-free': ['soda', 'tea', 'soda'],
};
