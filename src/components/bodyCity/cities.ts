import type { StaticImageData } from 'next/image';
import dublin from '../../image/Dublin.jpg';
import cork from '../../image/Cork.jpg';
import galway from '../../image/Galway.jpg';
import kilkenny from '../../image/Kilkenny.jpg';

export interface CityFact {
  value: string;
  label: string;
}

export interface CityItem {
  name: string;
  county: string;
  tagline: string;
  text: string;
  highlights: string[];
  facts: CityFact[];
  image: StaticImageData;
}

export const cities: CityItem[] = [
  {
    name: 'Dublin',
    county: 'County Dublin',
    tagline: 'Capital, Viking town, book city',
    text: 'Dublin began as a Viking harbour. Today it mixes Georgian streets, museums and a fast modern scene. Trinity College and the Guinness Storehouse are a short walk from the river.',
    highlights: ['Trinity College', 'Guinness Storehouse', 'Phoenix Park'],
    facts: [
      { value: '~1.5 mln', label: 'Greater Dublin' },
      { value: '841 AD', label: 'Viking settlement' },
      { value: 'May–Sep', label: 'Best time to visit' },
    ],
    image: dublin,
  },
  {
    name: 'Cork',
    county: 'County Cork',
    tagline: 'The second city, with a market at its heart',
    text: 'Cork sits on the River Lee. The English Market sells fresh food in the middle of town, and Blarney Castle is a short drive away.',
    highlights: ['English Market', 'Blarney Castle', 'Cobh harbour'],
    facts: [
      { value: '~225,000', label: 'City and suburbs' },
      { value: '1786', label: 'English Market opens' },
      { value: 'Jun–Sep', label: 'Best time to visit' },
    ],
    image: cork,
  },
  {
    name: 'Galway',
    county: 'County Galway',
    tagline: 'Music, students and the Atlantic',
    text: 'Galway is a small harbour city with colourful streets. In summer the Latin Quarter fills with music. The wild coast of Connemara starts just outside town.',
    highlights: ['Latin Quarter', 'Salthill beach', 'Connemara'],
    facts: [
      { value: '~85,000', label: 'City population' },
      { value: '1,000+', label: 'Years of harbour trade' },
      { value: 'Jul–Aug', label: 'Festival season' },
    ],
    image: galway,
  },
  {
    name: 'Kilkenny',
    county: 'County Kilkenny',
    tagline: 'A small medieval city of stone lanes',
    text: 'Kilkenny is compact enough to walk in a day. A castle and a round tower stand above narrow streets, and craft shops fill the old town.',
    highlights: ['Kilkenny Castle', "St Canice's Cathedral", 'Craft shops'],
    facts: [
      { value: '~27,000', label: 'City population' },
      { value: '1195', label: 'Castle first built' },
      { value: 'May–Sep', label: 'Best time to visit' },
    ],
    image: kilkenny,
  },
];

export interface RouteDay {
  day: string;
  title: string;
  text: string;
}

export const threeDayRoute: RouteDay[] = [
  {
    day: 'Day 1',
    title: 'Dublin on foot',
    text: 'Start at Trinity College and the Book of Kells. Walk over the river to the old town, see Dublin Castle and finish with a music session in Temple Bar or a quieter pub north of the river.',
  },
  {
    day: 'Day 2',
    title: 'Train to Galway',
    text: 'The train takes about two and a half hours. Walk the Latin Quarter, eat seafood by the harbour and watch the sun set at Salthill. A day trip to Connemara needs a full day, so stay two nights if you can.',
  },
  {
    day: 'Day 3',
    title: 'Cork and home',
    text: 'Take the early train south. See the English Market, walk along the River Lee and visit Blarney Castle if time allows. Trains back to Dublin run until late evening.',
  },
];
