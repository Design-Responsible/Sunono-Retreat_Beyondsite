// ─────────────────────────────────────────────────────────────────────────────
// ALL page copy lives here, one block per section, so each section can be
// replaced on its own. Everything below is the ORIGINAL TEMPLATE PLACEHOLDER
// copy (Understorey). Ratings, reviews, prices and distances are demo values:
// replace or remove every one of them before launch. Never publish as-is.
// Photos are crops of the Sunono estate photo until real ones arrive.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: 'sunono', // footer giant name; header uses the logo image
  cta: 'Experience with us', // header button
  email: 'feda@sunono.scot',
  phone: '+44 7379 842287',
  whatsapp: 'https://wa.me/447379842287',
  address: ['Fossoway Lodge', 'Fossoway, Carnbo, Kinross'],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Fossoway+Lodge+Fossoway+Kinross',
  priceFrom: 'from $420 / night',
};

export const nav = [
  { label: 'The House', href: '#house' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Location', href: '#location' },
  { label: 'Reviews', href: '#guests' },
];
export const navMore = [
  { label: 'The Rooms', href: '#plan' },
  { label: 'Nearby', href: '#nearby' },
  { label: 'Good to Know', href: '#know' },
  { label: 'Pricing & Contact', href: '#book' },
  { label: 'More Photos', href: '/gallery' },
  { label: 'Message Feda', href: '#ask-tom' },
];

export const hero = {
  line1: 'A home can speak',
  line2: 'different languages',
  sub: 'Some very quiet, some bold with loud character. Whatever the space you’re looking for, Sunono Retreat has a bit of everything.',
  place: ['Scottish countryside', '· 200 years old'],
  facts: ['15 hectares', '· a private garden and lake'],
  // The "summary of grandeur": what a booker should know at a glance.
  highlights: ['200-year-old Victorian house', '15-hectare estate', 'Private garden & lake', 'Ochil Hills, near Kinross'],
  booking: {
    cta: 'Check availability',
    note: 'For writers, artists, readers and families',
    // PLACEHOLDER limits until the client confirms real ones (shared with the pricing section).
    minNights: 2, maxNights: 28, maxGuests: 4,
  },
  photos: [
    { src: '/images/estate.jpg', alt: 'The house, its lawn and the lake from above' },
    { src: '/images/house-front.jpg', alt: 'The front of the Victorian house through the larch branches' },
    { src: '/images/bay-window.jpg', alt: 'The bay window, looking out over the garden' },
    { src: '/images/bedroom-desk.jpg', alt: 'A bedroom under the eaves with a roll-top writing desk' },
  ],
};

export const house = {
  // Words; a {photo:n} token drops a small inline photo chip into the sentence.
  sentence:
    'Explore our luxurious retreats in a secluded 200-year-old {photo:0} Victorian house, set on a 15-hectare estate {photo:1} with a private garden and lake.',
  chips: ['/images/globe.jpg', '/images/bench.jpg'],
  glanceLabel: 'At a glance',
  glance: ['Two couples', 'A small family', 'Long weekends', 'Working remotely', 'Slow mornings'],
  intro:
    'Beyond every window is the estate: old trees, a walled garden and the lake below the lawn. Arrive, find your desk and let the house keep the hours for you.',
  facts: [
    ['Guests', 'up to 4'],
    ['Bedrooms', '2 suites'],
    ['Beds', '2 queen'],
    ['Bathrooms', '2 ensuites + outdoor bath'],
    ['Size', '140 m², one level'],
    ['Check-in / out', '15:00 / 10:00, keypad'],
    ['Parking', '2 cars, EV charger'],
    ['Wi-fi', 'fast, throughout'],
  ],
};

export const plan = {
  title: ['Feel safe,', 'feel you'],
  intro:
    'Two guest rooms, each with its own private bathroom, and shared rooms to read, write and gather in.',
  drawings: [
    { caption: 'the house · 140 m²', wide: true },
    { caption: 'carport · 2 cars, EV charger' },
    { caption: 'sauna · cold plunge, outdoor shower' },
  ],
  // Rooms and photos from the two Airbnb listings (Red Squirrel Room, Garden Room).
  // Tags only state what the listings say; descriptions describe what the photos show.
  rooms: [
    { n: 1, name: 'The Red Squirrel Room', photo: '/images/rs-window-desk.jpg', more: [['/images/rs-bed.jpg', 'The bed, from the foot'], ['/images/rs-fireside.jpg', 'The stove and reading chair']], tags: ['king bed', 'private bathroom'], text: 'A king bed under the eaves, a roll-top writing desk by the window, and a small stove with a reading chair beside it.' },
    { n: 2, name: 'The Squirrel’s Bath', photo: '/images/rs-bath-tub.jpg', more: [['/images/rs-bath.jpg', 'Period tiles and the candlelit fireplace']], tags: ['roll-top bath'], text: 'A rose roll-top bath on period tiles, a gilt mirror over the fireplace, and candles in the grate.' },
    { n: 3, name: 'The Garden Room', photo: '/images/gr-twin.jpg', more: [['/images/gr-tea.jpg', 'A tea tray on the chest of drawers']], tags: ['2 single beds', 'super king on request', 'private bathroom'], text: 'Twin beds in soft blue, a writing bureau, and a tall window over the garden.' },
    { n: 4, name: 'The Garden Bath', photo: '/images/gr-bathroom.jpg', tags: ['private'], text: 'Toile walls, blue-and-white tiles and a deep window sill looking onto the old stone of the house.' },
    { n: 5, name: 'The Library', photo: '/images/library.jpg', tags: ['shared'], text: 'Walls of books, a red leather sofa, guitars on their stands and a long table for writing, or for supper.' },
    { n: 6, name: 'The Hall', photo: '/images/hall-lounge.jpg', tags: ['shared'], text: 'A green Chesterfield and carved chairs at the foot of the staircase, with the house opening out on every side.' },
  ],
};

export const gallery = {
  title: 'a look inside',
  intro: 'Photos of the house, its rooms and the estate around it.',
  lead: 'A Victorian house with the estate in every window.',
  body: 'A welcome on the bed, tea in the afternoon, instruments to play and a table to gather round.',
  photos: [
    { src: '/images/bedroom-welcome.jpg', caption: 'a welcome box on the bed', tag: 'rooms' },
    { src: '/images/afternoon-tea.jpg', caption: 'afternoon tea', tag: 'food' },
    { src: '/images/entrance.jpg', caption: 'the stone entrance porch', tag: 'the house' },
    { src: '/images/instruments.jpg', caption: 'an oud and two guitars', tag: 'music' },
    { src: '/images/supper.jpg', caption: 'prawns and rice for supper', tag: 'food' },
    { src: '/images/grill-hut.jpg', caption: 'the grill hut in the garden', tag: 'outdoors' },
    { src: '/images/window-seat.jpg', caption: 'a window seat over the garden', tag: 'reading' },
  ],
};

export const amenities = {
  title: ['everything you need,', 'then the forest'],
  intro: 'Five groups, one tap each. Linen, firewood and breakfast basics are waiting when you arrive.',
  groups: [
    { name: 'Bathing', photo: '/images/lake.jpg', items: [['Outdoor stone bath', 'on the deck'], ['Two ensuites', 'rain showers'], ['Heated floors', 'both bathrooms'], ['Robes & slippers', 'for four'], ['Local soaps', 'from the valley'], ['Hair dryer', 'in each ensuite']] },
    { name: 'Kitchen', photo: '/images/lawn.jpg', items: [['Induction & oven', 'full size'], ['Espresso machine', 'local beans'], ['Dishwasher', ''], ['Breakfast basics', 'on arrival'], ['Blackwood island', 'seats four'], ['Wine glasses', 'and a corkscrew']] },
    { name: 'Comfort', photo: '/images/wing.jpg', items: [['Suspended fireplace', 'wood supplied'], ['Record player', 'and vinyl'], ['Linen bedding', 'queen beds'], ['Blackout blinds', 'both suites'], ['Underfloor heating', 'throughout'], ['Books & games', 'on the shelf']] },
    { name: 'Outdoors', photo: '/images/garden.jpg', items: [['Full-length deck', 'over the gully'], ['Wood-fired sauna', 'down the path'], ['Cold plunge', 'and outdoor shower'], ['Fire pit', 'with seating'], ['Creek walk', 'from the door']] },
    { name: 'Practical', photo: '/images/house.jpg', items: [['Fast wi-fi', 'throughout'], ['EV charger', 'in the carport'], ['Washer & dryer', ''], ['Keypad entry', 'self check-in'], ['Iron & board', ''], ['First-aid kit', 'in the laundry']] },
  ],
};

export const location = {
  title: 'what’s nearby',
  // Distances are straight-line from Fossoway Lodge (OS grid NO 0155 0194), rounded.
  // Gleneagles and St Andrews from the Fossoway estate listing. Check before launch.
  intro: 'Fossoway Lodge sits on the southern edge of the Ochil Hills, between Kinross and the Hillfoots villages. Here are a few of the best finds nearby, nearest first. Distances are approximate, as the crow flies.',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Fossoway+Lodge+Fossoway+Kinross',
  stops: [
    ['start', 'Sunono Retreat', 'Fossoway Lodge. Start here.'],
    ['1 mile', 'The Inn at Muckhart', 'An early 18th-century coaching inn at Pool of Muckhart, just to the west.'],
    ['1.5 miles', 'Rumbling Bridge Gorge', 'The River Devon drops into a mossy canyon of waterfalls and rapids. Free, always open.'],
    ['1.5 miles', 'Crook of Devon', 'A gentle 4-mile riverside loop that takes in the gorge from both banks.'],
    ['3.7 miles', 'Castle Campbell & Dollar Glen', '“Castle Gloom”, above a wooded gorge between the Burns of Care and Sorrow.'],
    ['4.7 miles', 'Glendevon reservoirs', 'Quiet walks into the Ochils, with the old drovers’ inn at Tormaukin on the way.'],
    ['6.6 miles', 'Lochleven Castle', 'By boat from Kinross Pier to the island where Mary, Queen of Scots, was held. April to September.'],
    ['6.6 miles', 'Loch Leven Heritage Trail', 'A level, traffic-free 13-mile path around the loch, with cafés along the way.'],
    ['9 miles', 'Gleneagles', 'North over the Ochils for golf and the famous hotel.'],
    ['35 miles', 'St Andrews', 'East to the old town, the sands and the home of golf.'],
    ['35 miles', 'St Andrews Castle', 'A ruined bishops’ palace on the cliffs above the North Sea, with its rock-cut bottle dungeon.'],
  ],
  band: {
    // PLACEHOLDER PHOTOS (17 Nov 2026): permission requested from My Highlands, Historic Environment
    // Scotland and Gleneagles. Swap or remove any photo whose owner declines; set photo '' to show navy.
    // Each place shows its own photo while it is lit. Leave photo '' to show navy.
    // tall: optional portrait version for phones.
    // creditTall / creditTallUrl: credit for the phone photo when it comes from a different source.
    // credit: photographer / licence line, shown small in the corner when set.
    places: [
      { name: 'Rumbling Bridge', dist: '1.5 mi', photo: '/images/near-rumbling-bridge.jpg', tall: '/images/near-rumbling-bridge-tall.jpg', alt: 'The two stacked bridges over the gorge at Rumbling Bridge', credit: 'Photo: My Highlands', creditUrl: 'https://www.myhighlands.de/en/rumbling-bridge/' },
      { name: 'Castle Campbell', dist: '3.7 mi', photo: '/images/near-castle-campbell.jpg', tall: '/images/near-castle-campbell-tall.jpg', alt: 'Castle Campbell on its wooded ridge above Dollar Glen', credit: 'Photo: Historic Environment Scotland', creditUrl: 'https://www.historicenvironment.scot/visit/all/castle-campbell/history-and-stories/' },
      { name: 'Loch Leven', dist: '6.6 mi', photo: '/images/near-loch-leven.jpg', tall: '/images/near-loch-leven-tall.jpg', alt: 'Lochleven Castle on its wooded island in Loch Leven', credit: 'Photo: Historic Environment Scotland', creditUrl: 'https://www.historicenvironment.scot/visit/all/lochleven-castle/' },
      { name: 'Gleneagles', dist: '9 mi', photo: '/images/near-gleneagles.jpg', tall: '/images/near-gleneagles-tall.jpg', alt: 'A pond in the Gleneagles grounds at golden hour', credit: 'Photo: Gleneagles', creditUrl: 'https://gleneagles.com/', creditTall: 'Photo: The Milliardaire', creditTallUrl: 'https://www.themilliardaire.com/en/hotels/gleneagles-hotel-20001/' },
    ],
    line1: 'a mile and a half to the gorge,',
    line2: 'nine to Gleneagles.',
  },
};

export const guestbook = {
  title: 'from the guestbook',
  // Real figures and reviews from Feda's Airbnb listings (read 10 Dec 2026). Quotes are verbatim; "…" marks a cut.
  score: '4.89',
  scoreNote: 'across 64 reviews of Feda’s stays',
  link: 'Read the reviews on Airbnb',
  linkUrl: 'https://www.airbnb.co.in/rooms/1436396065420221652/reviews',
  ratingsTitle: 'By room',
  ratings: [['The Red Squirrel Room · 7 reviews', '5.0'], ['The Garden Room · 21 reviews', '4.81'], ['Communication, both rooms', '5.0'], ['Cleanliness, both rooms', '4.9']],
  reviews: [
    ['My stay in the squirrel room was magical! Gorgeous furnishings and fantastic and charming bathroom attached. I loved walking the grounds and relaxing in the amazing common room.', 'Kelly', 'Sep 2026', 5],
    ['Feda was the most attentive, kind and interesting host. … She managed to turn this grand old house into an authentic, charming, beautiful home with a touch of exotic!', 'Heidi', 'Nov 2026', 5],
    ['What a beautiful place! It felt straight out of a Jane Austen novel! Images are true to the house.', 'Sara', 'Sep 2026', 5],
    ['I went there to focus on some work and found a haven of tranquility. … Do book dinner if you can - it was delicious.', 'Tartan', 'Jan 2026', 5],
    ['It was all beautifully furnished, with thoughtfulness, care and attention to detail. My wife and I enjoyed our time here thoroughly - and hope we will be able to come back soon!', 'Mark', 'Sep 2026', 5],
    ['It’s the perfect private, tranquil retreat if you want time away from the busyness of life.', 'Elvis', 'Sep 2026', 5],
  ],
  host: {
    title: 'a note from the host',
    // Quote is the retreat's own words from the sunono.scot landing page. Photo: brand mark until a portrait arrives.
    quote: '“Your local guide, your chef or your first reader. We can be any or all of these.”',
    name: 'Feda Shtia',
    photo: '/brand/mark.png',
    pills: ['feda@sunono.scot', 'WhatsApp +44 7379 842287'],
    cta: 'Message Feda',
  },
};

export const know = {
  title: 'before you arrive',
  cards: [
    ['Arriving', ['From 15:00,', 'out by 10:00'], 'Self check-in with a keypad, so arrive when it suits you.'],
    ['House rules', ['No smoking,', 'parties or pets'], 'The pets rule protects the pademelons and wombats that live here.'],
    ['Cancellation', ['Free until', '14 days before'], 'Cancel up to two weeks before arrival for a full refund.'],
  ],
  askLine: 'Something we haven’t covered?',
  faq: [
    ['Is the road suitable for any car?', 'Yes. The last two kilometres are well-kept gravel; take it slowly after heavy rain.'],
    ['Can we arrive early or leave late?', 'Often, if no one is arriving that day. Ask Feda a few days before.'],
    ['Will we see wildlife?', 'Most evenings: pademelons on the lawn, wombats on the drive, and birds all day.'],
    ['Is there mobile reception?', 'Patchy in the gully, good at the top of the drive. The wi-fi is fast throughout.'],
    ['Where is the nearest supermarket?', 'Huonville, fifteen minutes away.'],
    ['Is the outdoor bath private?', 'Completely. It faces the forest, with no neighbours in sight.'],
    ['Is the house warm in winter?', 'Very. Underfloor heating throughout, and the fire.'],
    ['Can we bring children?', 'Yes. The deck has rails, but the bath and the creek need watching.'],
  ],
};

export const book = {
  title: 'stay a while',
  intro: 'Pick your dates and guests for an estimate. Questions first? Ask Feda.',
  host: ['Feda Shtia · your host', 'WhatsApp +44 7379 842287'],
  pills: ['from $420 / night', '2 nights minimum', 'up to 4 guests', 'Free cancellation to 14 days'],
  price: 420,
  fees: [['Cleaning', 95], ['Linen and towels', 30], ['Firewood', 45]],
  day: [
    { time: '07:00', caption: 'mist through the gums', src: '/images/sky.jpg' },
    { time: '11:00', caption: 'rain on the window seat', src: '/images/wing.jpg' },
    { time: '17:00', caption: 'the bath, before dinner', src: '/images/lake.jpg' },
    { time: '21:00', caption: 'the fire, late', src: '/images/house.jpg' },
  ],
};

export const closer = {
  line: ['we’ll leave the lights', 'for you'], // rendered as: line[0] / on [photo] line[1]
  chip: '/images/sky.jpg',
  steps: [
    { src: '/images/trees.jpg', text: 'above you, the canopy' },
    { src: '/images/house.jpg', text: 'then the house, lit' },
    { src: '/images/garden.jpg', text: 'and below it, the understorey' },
  ],
};

export const footer = {
  house: [['the house', '#house'], ['the rooms', '#plan'], ['gallery', '#gallery'], ['amenities', '#amenities'], ['location', '#location'], ['good to know', '#know']],
  socials: [['Instagram', 'https://www.instagram.com/sunono.retreat/'], ['Facebook', 'https://www.facebook.com/profile.php?id=61596677361354']],
  gettingHere: ['40 min from Hobart', '55 min from Hobart Airport', 'Last 2 km on gravel'],
  photo: '/images/path.jpg',
};
