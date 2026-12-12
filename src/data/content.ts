// ─────────────────────────────────────────────────────────────────────────────
// ALL page copy lives here, one block per section, so each section can be
// replaced on its own. Everything below is the ORIGINAL TEMPLATE PLACEHOLDER
// copy (Understorey). Ratings, reviews, prices and distances are demo values:
// replace or remove every one of them before launch. Never publish as-is.
// Photos are crops of the Sunono estate photo until real ones arrive.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: 'sunono', // footer giant name; header uses the logo image
  cta: 'Check availability', // header button: tested hotel and rental wording
  email: 'feda@sunono.scot',
  phone: '+44 7379 842287',
  whatsapp: 'https://wa.me/447379842287',
  address: ['Fossoway Lodge, Carnbo', 'Kinross KY13 0PD'],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Fossoway+Lodge+Carnbo+Kinross+KY13+0PD',
  priceFrom: 'from $420 / night',
  // The booking engine. Paste its address here and the header and menu
  // "Check availability" buttons go straight to it. Empty = they scroll to
  // the "plan your stay" form instead.
  bookingUrl: 'https://sunono.scot/sunono-retreat/#book', // temporary, until the booking engine is linked
};

// Direct-booking offer strip across the top of every page.
// Switch on with active: true. Nothing shows while it is false.
// Write the real offer only: no invented discounts.
export const promo = {
  active: false,
  text: '', // e.g. the offer for booking direct, for new or returning guests
  linkLabel: 'Book direct', // button text; leave empty for no button
  href: '', // empty = uses site.bookingUrl
  id: 'promo-1', // change this for each new offer so people who closed the last one see it
};

export const nav = [
  { label: 'The House', href: '#house' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Location', href: '#location' },
  { label: 'Reviews', href: '#guests' },
  { label: 'Events', href: '/events' },
];
export const navMore = [
  { label: 'The Rooms', href: '#plan' },
  { label: 'Nearby', href: '#nearby' },
  { label: 'FAQs', href: '#know' },
  { label: 'Extras & Contact', href: '#book' },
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
  // who it's for, from the retreat listing: writers, readers, artists, families; time alone or with the other guests
  glance: ['Writers', 'Readers', 'Artists', 'Families', 'Time alone, or together'],
  intro:
    'Beyond every window is the estate: old trees, a private garden and the lake below the lawn. Meals are made for you, so the day is yours to read, write or make.',
  // Checked against Feda's Airbnb listings (retreat, Red Squirrel and Garden rooms), 12 Dec 2026.
  facts: [
    ['Rooms', 'king or twin, each with its own bathroom'],
    ['Meals', 'home-cooked, at the drawing-room table'],
    ['The estate', '15 hectares, a private lake'],
    ['BBQ hut', 'Scandinavian-style, by firelight'],
    ['Evenings', 'an indoor fireplace, a library, no TV'],
    ['Your host', 'Feda, Superhost, replies within the hour'],
    ['Arriving', 'from 15:00, self check-in'],
    ['Practical', 'free parking, wi-fi, desks to work at'],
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

// Facts from Feda's two Airbnb listings (Red Squirrel Room, Garden Room), read 10 Dec 2026.
export const amenities = {
  title: ['everything you need,', 'then the estate'],
  intro: 'Five groups, one tap each. Meals are home-cooked and served at the drawing-room table, whenever you would like them.',
  groups: [
    { name: 'Dining', photo: '/images/supper.jpg', items: [['Breakfast', '£15 per person'], ['Lunch', '£20 · soups, cheeses, sandwiches, salads'], ['Evening meal', '£30 · pastas, steaks, tagines, salmon'], ['Served in', 'the drawing room'], ['Tea & coffee', 'always on'], ['Mini fridge', 'for your own things']] },
    { name: 'Rooms', photo: '/images/bedroom-desk.jpg', items: [['Private bathroom', 'with each room'], ['King bed', 'the Red Squirrel Room'], ['Twins or super king', 'the Garden Room, 24 h notice'], ['Roll-top bath', 'the Squirrel’s Bath'], ['Lock', 'on every bedroom door'], ['Cot', 'on request']] },
    { name: 'Shared', photo: '/images/library.jpg', items: [['The drawing room', 'to read, talk and eat'], ['Indoor fireplace', ''], ['Desks to work at', 'and fast wi-fi'], ['The Room of Requirements', 'heaters, fans, iron, towels, bedding, toiletries'], ['Instruments', 'oud and guitars']] },
    { name: 'Outdoors', photo: '/images/bbq-hut.jpg', pos: '62% 75%', items: [['Private lake', 'in the grounds'], ['15-hectare estate', 'secluded and quiet'], ['Private back garden', ''], ['BBQ hut', '£50 for 2 hours, firewood and set-up included'], ['Book the hut', 'in advance, retreat guests only']] },
    { name: 'Practical', photo: '/images/lake.jpg', items: [['Free parking', 'on site'], ['Wi-fi', 'throughout'], ['No smoking', 'or alcohol on the premises'], ['Security cameras', 'outside only'], ['Iron & board', 'in the Room of Requirements']] },
  ],
};

export const location = {
  title: 'what’s nearby',
  // Distances are straight-line from Fossoway Lodge (OS grid NO 0155 0194), rounded.
  // Gleneagles and St Andrews from the Fossoway estate listing. Check before launch.
  intro: 'Fossoway Lodge sits on the southern edge of the Ochil Hills, between Kinross and the Hillfoots villages. Here are a few of the best finds nearby, nearest first. Distances are approximate, as the crow flies.',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Fossoway+Lodge+Carnbo+Kinross+KY13+0PD',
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
    photo: '/images/feda.jpg',
    pills: ['feda@sunono.scot', 'WhatsApp +44 7379 842287'],
    cta: 'Message Feda',
  },
};

// Events calendar. EXAMPLE entries only, so the calendar can be reviewed: replace them with Feda's real
// events (or empty the list) before launch.
// Sign-ups go to the CRM's Google Sheet ("Sunono retreat sign-ups") through the same Apps Script web app
// the CRM interest form at crm.designresponsible.com uses. Nothing in the CRM repo is changed for this.
export const events = {
  crmEndpoint: 'https://script.google.com/macros/s/AKfycbxe8K3fXB0xMnCe8Sao2ewnQTqOucxJ7BYe2k3mVg1N8FD0kFMe1LzlaJa4BUL_vvM5/exec',
  title: ['what’s on', 'at the house'],
  intro: 'Retreats, readings and workshops through the year. Tap a date to see the details and save your place.',
  list: [
    { id: 'ex-1', date: '2027-01-16', time: '10:00 – 13:00', title: 'Writing morning', kind: 'Workshop', example: true,
      blurb: 'Example event. Replace with the real title, time, host, what is included and how many places there are.' },
    { id: 'ex-2', date: '2027-01-23', time: '19:00', title: 'Fireside reading', kind: 'Reading', example: true,
      blurb: 'Example event. Replace with the real details before launch.' },
    { id: 'ex-3', date: '2027-02-06', end: '2027-02-08', time: 'Fri to Sun', title: 'Weekend writing retreat', kind: 'Retreat', example: true,
      blurb: 'Example event. Replace with the real details before launch.' },
  ],
};

export const know = {
  title: 'before you arrive',
  cards: [
    ['Arriving', ['From 3 pm,', 'out by 10 am'], 'Self check-in with a lockbox, and free parking on site. Coming without a car? Book a taxi ahead, the house is rural.'],
    ['House rules', ['No smoking,', 'no alcohol'], 'To keep the house healthy and focused for everyone who stays.'],
    ['Meals', ['Breakfast £15,', 'dinner £30'], 'Per person, home-cooked and served in the drawing room. Lunch is £20.'],
  ],
  askLine: 'Something we haven’t covered?',
  faq: [
    ['Can we eat at the house?', 'Yes. Breakfast is £15, lunch £20 and an evening meal £30 per person. Let Feda know ahead so she can plan.'],
    ['What is the BBQ hut?', 'A Scandinavian-style hut in the grounds for cosy dinners, writing by firelight or stargazing with tea. £50 for two hours, with firewood and set-up included. Book in advance.'],
    ['Twin beds or a super king?', 'The Garden Room can be either. Tell Feda at least 24 hours before you arrive.'],
    ['Is there somewhere to work?', 'Yes. There are desks to work at and wi-fi throughout the house.'],
    ['Can we smoke or drink?', 'No. Smoking and alcohol are not allowed anywhere on the premises.'],
    ['Can we bring a baby?', 'Yes. A cot is available on request.'],
    ['What is the Room of Requirements?', 'A room of extras: electric heaters, fans, an iron and board, towels, bedding and toiletries.'],
    ['Will we see wildlife?', 'Keep an eye out in the grounds. Guests have spotted red squirrels on their way out.'],
  ],
};

export const book = {
  title: 'stay a while',
  intro: 'Add a little more to your stay. Ask Feda about any of these, or about your dates.',
  // Extras offered at the house. No prices here until Feda confirms them.
  extras: [
    { title: 'Sightseeing', text: 'Days out to the gorge, the castles and Loch Leven, planned around your stay.',
      pick: 'Places you’d like to visit', more: 'Somewhere else in mind? Explore further with Feda.',
      options: ['Rumbling Bridge Gorge', 'Castle Campbell & Dollar Glen', 'Lochleven Castle', 'Loch Leven Heritage Trail', 'Glendevon reservoirs', 'Gleneagles', 'St Andrews'] },
    { title: 'Manuscript reading & review', text: 'Bring your pages. Feda can read your work and talk it through with you.',
      pick: 'What you’d bring', more: 'Tell Feda a little about the work in your message.',
      options: ['A few chapters', 'A full manuscript', 'Poetry', 'A conversation about my work'] },
    { title: 'Cooking classes by Feda', text: 'Cook alongside Feda and learn the dishes from the dinner table. Tap to add it to your plan.', options: [] },
  ],
  host: ['Feda Shtia · your host', 'WhatsApp +44 7379 842287'],
};

export const closer = {
  line: ['we’ll leave the lights', 'for you'], // rendered as: line[0] / on [photo] line[1]
  // the pill beside "on" grows into the full-screen evening photo as you scroll
  chip: '/images/house-evening.jpg',
  steps: [
    { src: '/images/house-evening.jpg', text: '' },
  ],
};

export const footer = {
  house: [['The House', '#house'], ['The Rooms', '#plan'], ['Gallery', '#gallery'], ['Amenities', '#amenities'], ['Location', '#location'], ['FAQs', '#know']],
  tagline: 'Where stories find their wings',
  socials: [['Instagram', 'https://www.instagram.com/sunono.retreat/'], ['Facebook', 'https://www.facebook.com/profile.php?id=61596677361354']],
  // Google Maps driving times to KY13 0PD, checked 10 Dec 2026 (Edinburgh 53 min, Airport 37 min, Glasgow 54 min), rounded up.
  gettingHere: ['About 40 min from Edinburgh Airport', 'About 55 min from Edinburgh', 'About 55 min from Glasgow', 'By car, via the M90 or M80'],
  photo: '/images/house-evening.jpg',
};
