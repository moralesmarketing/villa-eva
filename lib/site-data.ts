export const business = {
  name: "Villa Eva",
  address: "Via La Fabbrica, 8, 80071 Anacapri, Isola di Capri (NA), Italy",
  phone: "+39 081 837 1549",
  mobile: "+39 351 540 4808",
  email: "info@villaeva.com",
  since: 1988,
};

export const nav = [
  { label: "Our Story", href: "/our-story" },
  { label: "Rooms", href: "/rooms" },
  { label: "Garden & Pool", href: "/garden-and-pool" },
  { label: "Experience Anacapri", href: "/experience-anacapri" },
  { label: "Gallery", href: "/gallery" },
  { label: "Getting Here", href: "/getting-here" },
  { label: "Contact", href: "/contact" },
];

export type Room = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  capacity: string;
  bed: string;
  outdoor: string;
  amenities: string[];
  image: string;
};

export const roomAmenities = [
  "Private bathroom with shower",
  "Hairdryer",
  "Courtesy toiletries",
  "Satellite television",
  "In-room safe",
  "Air conditioning",
  "Private outdoor space with table and chairs",
];

export const rooms: Room[] = [
  {
    slug: "terrazzo-vista-mare",
    name: "Camera Doppia — Terrazzo Vista Mare",
    tagline: "The one with the sea in it",
    description:
      "A room tucked under the roofline, with a private terrace that catches the sea between the trees. Small enough to feel like yours alone, high enough that Capri feels far away and close at once.",
    capacity: "2 guests",
    bed: "1 double bed",
    outdoor: "Private terrace, sea glimpse",
    amenities: roomAmenities,
    image: "/images/room-detail-color.jpg",
  },
  {
    slug: "doppia-giardino",
    name: "Camera Doppia — Giardino",
    tagline: "The one that's really a cottage",
    description:
      "Less a hotel room than a small house of its own, set right into the garden with its own door to the outside. Cactus, orchids, lemon trees — you'll hear more birds than traffic.",
    capacity: "2 guests",
    bed: "1 double bed",
    outdoor: "Private patio among the garden beds",
    amenities: roomAmenities,
    image: "/images/room-garden-cottage.jpg",
  },
  {
    slug: "tripla-giardino",
    name: "Camera Tripla — Giardino",
    tagline: "The one built for a longer stay",
    description:
      "A little more room to spread out, still with its feet in the garden. Good for three friends, or a family that doesn't need much convincing to nap in the afternoon heat.",
    capacity: "3 guests",
    bed: "1 double bed + 1 single",
    outdoor: "Private patio with table and chairs",
    amenities: roomAmenities,
    image: "/images/room-family-apartment.jpg",
  },
  {
    slug: "appartamento",
    name: "Appartamento",
    tagline: "The one for staying a while",
    description:
      "A small apartment for four, built for the kind of trip where you cook a little, read a lot, and come back to the pool more than once a day. Vincenzo's handiwork is in every corner.",
    capacity: "4 guests",
    bed: "2 bedrooms",
    outdoor: "Private outdoor space",
    amenities: roomAmenities,
    image: "/images/room-family-apartment.jpg",
  },
  {
    slug: "family-room",
    name: "Family Room",
    tagline: "The one for everyone",
    description:
      "Room enough for six — a family, or a group of friends who'd rather share a view than split into separate bookings. Bright, simple, and built for coming and going all day.",
    capacity: "6 guests",
    bed: "3 bedrooms",
    outdoor: "Private outdoor space",
    amenities: roomAmenities,
    image: "/images/room-garden-cottage.jpg",
  },
];

export const testimonials = [
  {
    quote:
      "It felt exactly like the photos — buried in green, flowers and giant cactus everywhere, and every room its own little house. If you want to feel Caprese for a day instead of a tourist, this is the place.",
    name: "Giovanni",
    origin: "Treviso",
  },
  {
    quote:
      "The moment you walk in through the gate it feels like paradise — a real, sun-lit botanical oasis, quiet and green. The view is beautiful, and every room gives you real privacy.",
    name: "Estella",
    origin: "Seville",
  },
  {
    quote:
      "The silence here is something most hotels closer to the center simply can't offer — even the ones in Anacapri itself.",
    name: "Carla",
    origin: "Turin",
  },
  {
    quote:
      "We felt like we were home. If you want to feel Caprese for a day instead of a tourist, you're in the right place.",
    name: "Alfonso",
    origin: "Naples",
  },
];

export const anacapriPlaces = [
  {
    name: "The Blue Grotto",
    description:
      "A five-minute bus ride, or a walk through pedestrian lanes thick with the smell of gardens.",
    image: "/images/blue-grotto-capri.jpg",
  },
  {
    name: "Monte Solaro",
    description:
      "The highest point on the island, reached by chairlift from the center of Anacapri — all of Capri laid out below.",
    image: "/images/capri-cliffs-sea-stacks.jpg",
  },
  {
    name: "Lido del Faro",
    description:
      "A rocky lido near the lighthouse at Punta Carena, with a pool, a restaurant, and some of the clearest water on the island.",
    image: "/images/pool-simple-outdoor.jpg",
  },
];

export const excursions = {
  walking: [
    "The Damecuta archaeological ruins",
    "The Blue Grotto",
    "The Punta Carena lighthouse",
    "Anacapri's historic center",
    "Villa San Michele",
  ],
  trekking: [
    "Il Sentiero dei Fortini",
    "La Migliera and the Parco Filosofico",
    "Monte Solaro and the Valle di Cetrella",
    "La Scala Fenicia",
  ],
};

export const familyLine = [
  { name: "Eva Balestrieri", role: "Whose childhood home this was" },
  { name: "Vincenzo Parlato", role: "The self-taught artist who built it by hand" },
  { name: "Carlo, his sisters, and Alma", role: "The generation running it today" },
];
