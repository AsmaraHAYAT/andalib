export type Place = {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
};

export const PLACES: Place[] = [
  {
    id: 'p1',
    name: 'Hunza Valley',
    country: 'Pakistan',
    description: 'Hunza Valley offers breathtaking mountain scenery, serene lakes, and rich culture.',
    image: 'hunza valley.jpg'
  },
  {
    id: 'p2',
    name: 'Santorini',
    country: 'Greece',
    description: 'A picturesque island with whitewashed houses, blue domes, and stunning sunsets.',
    image: 'santorini.jpeg'
  },
  {
    id: 'p3',
    name: 'Kyoto Temples',
    country: 'Japan',
    description: 'Historic temples, vibrant gardens, and traditional tea houses await in Kyoto.',
    image: 'kayota.jpeg'
  },
  {
    id: 'p4',
    name: 'Swiss Alps',
    country: 'Switzerland',
    description: 'Snow-capped mountains, charming villages, and world-class ski resorts.',
    image: 'swiss alps.avif'
  }
];
