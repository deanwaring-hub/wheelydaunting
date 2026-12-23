import { photos, type Photo } from './photos';

export interface Adventure {
  name: string;
  slug: string;
  location: string;
  target: string;
  description: string;
  featureIntroduction?: string;
  status: 'In Preparation' | 'Planned' | 'Underway' | 'Completed';
  photo: Photo;
  featured?: boolean;
  next?: boolean;
  departureDate?: string;
  progressUpdate?: { text: string; date: string };
  facts?: { label: string; value: string }[];
}

export const adventures: Adventure[] = [
  {
    name: 'The First Ascent',
    slug: 'the-first-ascent',
    location: 'Peak District',
    target: '2027',
    description: 'A Peak District challenge to put our mountain plans, teamwork and problem-solving to the test.',
    status: 'Planned',
    photo: photos.peakDistrict,
    next: true,
  },
  {
    name: 'The Impossible Pint',
    slug: 'the-impossible-pint',
    location: 'Knoydart',
    target: 'May 2027',
    description: 'Britain\'s remotest mainland pub. No road in. A wheelchair, a mountain route and a very well-earned pint.',
    featureIntroduction: 'Taking the ferry would be sensible. We want to find out whether engineering, creativity and a determined father-and-son team can make the mountain route possible.',
    status: 'Planned',
    photo: photos.lochNevis,
    featured: true,
    facts: [
      { label: 'Destination', value: 'Knoydart' },
      { label: 'Target', value: 'May 2027' },
      { label: 'Transport', value: 'Manual wheelchair' },
      { label: 'Motivation', value: 'A pint' },
    ],
  },
  {
    name: 'Leap of Madness',
    slug: 'leap-of-madness',
    location: 'Skydive',
    target: '2027',
    description: 'A planned skydive. A different kind of adventure, with gravity doing the hard work. Location to be confirmed.',
    status: 'Planned',
    photo: photos.skydive,
  },
  {
    name: 'Summit Stupid',
    slug: 'summit-stupid',
    location: 'Ben Nevis',
    target: 'October 2027',
    description: 'Aiming for Britain\'s highest mountain, with plenty of preparation between the idea and the summit.',
    status: 'Planned',
    photo: photos.benNevis,
  },
  {
    name: 'Fire and Ice',
    slug: 'fire-and-ice',
    location: 'Iceland',
    target: '2028',
    description: 'Volcanic landscapes, wild terrain and another opportunity to find a way beyond the beaten path.',
    status: 'Planned',
    photo: photos.iceland,
  },
];

function selectAdventure(flag: 'featured' | 'next'): Adventure {
  const matches = adventures.filter((adventure) => adventure[flag]);
  const selected = matches[0];
  if (matches.length !== 1 || !selected) {
    throw new Error(`Exactly one adventure must be marked as ${flag}.`);
  }
  return selected;
}

export const featuredAdventure = selectAdventure('featured');
export const nextAdventure = selectAdventure('next');
