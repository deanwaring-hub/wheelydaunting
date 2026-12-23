export interface TeamMember {
  name: string;
  role: string;
  description: string;
  portrait?: { src: string; alt: string };
}

export const team: TeamMember[] = [
  {
    name: 'Dean',
    role: 'The Adventurer',
    description: 'Wheelchair user, adventure enthusiast and apparently incapable of choosing a sensible route to the pub.',
  },
  {
    name: 'Dan',
    role: 'The Adventure Partner',
    description: 'Expedition teammate, content creator and equally responsible for encouraging ideas that probably should have remained jokes.',
  },
];

export interface FeaturedVideo {
  id: string;
  title: string;
  thumbnail: string;
}

export const featuredVideo: FeaturedVideo | null = null;

interface Partner {
  name: string;
  href: string;
  logo: string;
}

export const partners: Partner[] = [];
