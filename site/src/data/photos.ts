export interface Photo {
  id: string;
  alt: string;
  height: number;
  maxWidth: 1280 | 1920;
  author: string;
  source: string;
  licence: string;
  licenceUrl: string;
}

export const photos = {
  knoydart: {
    id: 'knoydart-reflections',
    alt: 'Mountains reflected in Loch an Dubh Lochain, Knoydart.',
    height: 480,
    maxWidth: 1920,
    author: 'Tjdenholm',
    source: 'https://commons.wikimedia.org/wiki/File:Reflection_off_Loch_an_Dubh_Lochain,_Knoydart.JPG',
    licence: 'CC BY 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  lochNevis: {
    id: 'knoydart-loch-nevis',
    alt: 'Knoydart mountains and the waters of Loch Nevis.',
    height: 457,
    maxWidth: 1280,
    author: 'paddy patterson',
    source: 'https://commons.wikimedia.org/wiki/File:Knoydart.jpg',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  peakDistrict: {
    id: 'peak-district',
    alt: 'A dry stone wall crossing open country in the Peak District.',
    height: 480,
    maxWidth: 1280,
    author: 'PookieFugglestein',
    source: 'https://commons.wikimedia.org/wiki/File:Dry_stone_wall,_Peak_District.JPG',
    licence: 'CC0 1.0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  skydive: {
    id: 'skydive',
    alt: 'An illustrative stock photograph of a parachutist coming in to land.',
    height: 853,
    maxWidth: 1280,
    author: 'SkydivePhoto',
    source: 'https://commons.wikimedia.org/wiki/File:Skydiver_landing_parachute.jpg',
    licence: 'CC0 1.0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  benNevis: {
    id: 'ben-nevis',
    alt: 'Ben Nevis and surrounding mountains seen from the Commando Memorial.',
    height: 427,
    maxWidth: 1280,
    author: 'Radom\u00edr \u0160alda',
    source: 'https://commons.wikimedia.org/wiki/File:Landscape_with_Ben_Nevis_in_Scotland.jpg',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  iceland: {
    id: 'iceland',
    alt: 'The colourful mountains of Landmannalaugar, Iceland.',
    height: 427,
    maxWidth: 1280,
    author: 'Anjali Kiggal',
    source: 'https://commons.wikimedia.org/wiki/File:Landmannalaugar_in_June.jpg',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
} satisfies Record<string, Photo>;
