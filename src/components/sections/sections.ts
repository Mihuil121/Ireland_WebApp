import type { StaticImageData } from 'next/image';
import irishLand from '../../image/Irish_land.jpg';
import irishRok from '../../image/Irish_rok.jpg';
import rossCastle from '../../image/RossCastle.jpg';
import dublin from '../../image/Dublin.jpg';
import ireland from '../../image/ireland.jpg';

export type ContentSectionId =
  | 'geography'
  | 'history'
  | 'culture'
  | 'guide'
  | 'places'
  | 'blog';

export interface SectionCard {
  title: string;
  text: string;
  icon: string;
  meta?: string;
}

export interface SectionFact {
  value: string;
  label: string;
}

export interface SectionStep {
  label: string;
  title: string;
  text: string;
}

export interface SectionContent {
  eyebrow: string;
  title: string;
  lead: string;
  image: StaticImageData;
  facts: SectionFact[];
  intro: string[];
  steps?: SectionStep[];
  stepsTitle?: string;
  cardsTitle: string;
  cards: SectionCard[];
  quote: { text: string; author: string };
  notesTitle: string;
  notes: string[];
}

export const sections: Record<ContentSectionId, SectionContent> = {
  geography: {
    eyebrow: 'Geography',
    title: 'A Green Island on the Edge of Europe',
    lead: 'Ireland lies in the North Atlantic, west of Great Britain. The island covers about 84,000 km². The Republic of Ireland has five sixths of it. Northern Ireland has the rest.',
    image: irishRok,
    facts: [
      { value: '84,000 km²', label: 'Island area' },
      { value: '~5.1 mln', label: 'People on the island' },
      { value: '~2,500 km', label: 'Atlantic coastline' },
      { value: '1,041 m', label: 'Highest peak, Carrauntoohil' },
    ],
    intro: [
      'The middle of Ireland is a wide, low plain. Fields, bogs and small lakes cover it. Low mountains stand around the edges like a rim on a plate. This shape keeps the soil green and the rivers slow.',
      'The west coast faces the open Atlantic. Strong waves cut cliffs and long beaches there. The east coast is calmer and drier, and most of the big towns sit on that side.',
      'The weather comes from the sea. Winters are mild at about 5–7 °C and summers are cool at about 15–18 °C. Rain can fall in every month, often as a short shower followed by sun.',
    ],
    cardsTitle: 'What shapes the island',
    cards: [
      {
        icon: 'leaf',
        title: 'The central lowlands',
        text: 'Most of the island is a plain of fields, bogs and small lakes. Low mountains ring the plain, so green grass grows almost everywhere.',
      },
      {
        icon: 'waves',
        title: 'The Wild Atlantic coast',
        text: 'The west coast is about 2,500 km long. It has cliffs, beaches and islands. In the Gaeltacht areas people still speak Irish every day.',
      },
      {
        icon: 'droplets',
        title: 'Rivers and lakes',
        text: 'The Shannon is the longest river at about 360 km. Lough Neagh is the largest lake in the British Isles. Water is never far away.',
      },
      {
        icon: 'mountain',
        title: 'Mountains at the edge',
        text: 'Carrauntoohil in County Kerry is the highest point at 1,041 m. The Twelve Bens and the Wicklow hills give short, sharp walks.',
      },
      {
        icon: 'compass',
        title: 'Four provinces',
        text: 'Leinster, Munster, Connacht and Ulster divide the island. Counties inside them keep strong local names, sports teams and accents.',
      },
      {
        icon: 'clover',
        title: 'Green fields',
        text: 'Mild rain and deep soil make grass grow for most of the year. That is why Ireland is called the Emerald Isle.',
      },
    ],
    quote: {
      text: 'There is no bad weather in Ireland, only the wrong coat.',
      author: 'An Irish saying',
    },
    notesTitle: 'Good to know',
    notes: [
      'The island is divided into two states: the Republic of Ireland and Northern Ireland.',
      'The Atlantic coast is cooler and windier than the east coast.',
      'A rain jacket is more useful than an umbrella in strong coastal wind.',
      'Days in June and July stay light until about 11 p.m.',
    ],
  },

  history: {
    eyebrow: 'History',
    title: 'Nine Thousand Years of Stories',
    lead: 'People have lived on the island for about 9,000 years. Stone tombs, monasteries, castles and city streets mark each period of its long story.',
    image: rossCastle,
    facts: [
      { value: '8000 BC', label: 'First hunters arrive' },
      { value: '3200 BC', label: 'Newgrange is built' },
      { value: '840 AD', label: 'Vikings found Dublin' },
      { value: '1922', label: 'Irish Free State begins' },
    ],
    intro: [
      'The first people reached Ireland after the last ice age. They hunted, fished and lived near rivers. Later, farmers cleared forests and built great stone tombs such as Newgrange in the Boyne valley.',
      'In the 5th century, Christian monks came and founded monasteries. These centres copied books by hand and kept learning alive in Europe during its early medieval period. Vikings came next and turned small settlements into towns.',
      'Norman lords built stone castles from the 12th century. English rule grew for centuries, with rebellions and land changes. In 1922 most of the island became the Irish Free State. The island is still split today.',
    ],
    stepsTitle: 'A short timeline',
    steps: [
      {
        label: '8000 BC',
        title: 'Hunters and fishers',
        text: 'Small groups move along the coast and rivers. They leave tools of stone and bone.',
      },
      {
        label: '3200 BC',
        title: 'Newgrange',
        text: 'A huge passage tomb is built in County Meath. At midwinter the rising sun lights the inner room.',
      },
      {
        label: '500 AD',
        title: 'Monasteries',
        text: 'Monks build round towers, copy books and travel to Europe as teachers.',
      },
      {
        label: '840 AD',
        title: 'Vikings',
        text: 'Viking fleets sail up the rivers. They found harbour towns such as Dublin and Waterford.',
      },
      {
        label: '1200s',
        title: 'Norman castles',
        text: 'Norman families take land and build thick stone castles and walled towns.',
      },
      {
        label: '1922',
        title: 'Free State',
        text: 'After years of war and talks, the Irish Free State is formed. A civil war follows.',
      },
    ],
    cardsTitle: 'Periods to remember',
    cards: [
      {
        icon: 'landmark',
        title: 'First settlers',
        text: 'Hunters reached the island around 8000 BC. Later farmers built great passage tombs such as Newgrange, about 3200 BC.',
      },
      {
        icon: 'book',
        title: 'Monks and books',
        text: 'Irish monasteries copied books and kept learning alive in Europe from the 5th century. The Book of Kells is their most famous work.',
      },
      {
        icon: 'castle',
        title: 'Castles and rule',
        text: 'Norman lords built stone castles from the 12th century. English power grew, and land changed hands many times.',
      },
      {
        icon: 'waves',
        title: 'Viking towns',
        text: 'Vikings founded Dublin, Waterford and Limerick as trading ports around 840 AD. Their coins and ships are in museum halls today.',
      },
      {
        icon: 'route',
        title: 'Famine',
        text: 'In the 1840s a potato disease ruined the main food crop. About a million people died and many more left the island.',
      },
      {
        icon: 'clover',
        title: 'Independence',
        text: 'The Irish Free State began in 1922 after a war of independence. In 1949 the state became the Republic of Ireland.',
      },
    ],
    quote: {
      text: 'A country is not only its borders. It is its memory.',
      author: 'A line from an Irish history lecture',
    },
    notesTitle: 'Sites to visit',
    notes: [
      'Newgrange in County Meath is older than the pyramids of Giza.',
      'The Book of Kells is kept at Trinity College Dublin.',
      'Kilmainham Gaol in Dublin tells the story of the 1916 rising.',
      'The National Museum of Ireland has free entry.',
    ],
  },

  culture: {
    eyebrow: 'Culture',
    title: 'Music, Words and Warm Welcomes',
    lead: 'Ireland is small, but its culture travels far. Music, writing, language and sport sit at the heart of daily life.',
    image: dublin,
    facts: [
      { value: '2', label: 'Official languages' },
      { value: '4', label: 'Nobel prizes in literature' },
      { value: '~1,600', label: 'GAA clubs' },
      { value: '31,000', label: 'Seats in Croke Park' },
    ],
    intro: [
      'Irish culture grows from talk. A good story, a quick joke and a long evening of conversation matter more than a big event. The word craic means exactly that: fun, news and good company together.',
      'Music lives in pubs, not only in concert halls. A session starts when two or three players sit down with a fiddle, a flute and a bodhrán. More players join, and the tunes run for hours.',
      'Writing is close to the national heart. Swift, Wilde, Yeats, Joyce and Heaney all came from Ireland. Four writers from the island have won the Nobel Prize in Literature.',
    ],
    stepsTitle: 'Culture through the year',
    steps: [
      {
        label: '17 March',
        title: "St Patrick's Day",
        text: 'Parades fill the streets of Dublin and every small town. People wear green and the Taoiseach travels abroad.',
      },
      {
        label: 'May',
        title: 'Fleadh',
        text: 'The all-Ireland music and dance competition brings young players from every county together.',
      },
      {
        label: 'June–August',
        title: 'Championship',
        text: 'County teams play hurling and Gaelic football. Finals fill Croke Park in Dublin.',
      },
      {
        label: 'September',
        title: 'Culture Night',
        text: 'Museums, studios and churches open late with free music, talks and art across the country.',
      },
      {
        label: 'October',
        title: 'Literary festivals',
        text: 'Writers read in Dublin, Cork and Galway. Small bookshops hold late-night events.',
      },
    ],
    cardsTitle: 'What to look for',
    cards: [
      {
        icon: 'music',
        title: 'Traditional music',
        text: 'Fiddle, flute, bodhrán and tin whistle meet in pubs for informal sessions. Anyone can join with an instrument and play along.',
      },
      {
        icon: 'pen',
        title: 'Literature',
        text: 'Jonathan Swift, Oscar Wilde, W.B. Yeats, James Joyce and Seamus Heaney all came from Ireland. Books and poems are part of national pride.',
      },
      {
        icon: 'trophy',
        title: 'Gaelic games',
        text: 'Hurling and Gaelic football are amateur sports under the Gaelic Athletic Association. County teams fill big stadiums every summer.',
      },
      {
        icon: 'languages',
        title: 'The Irish language',
        text: 'Irish is a Celtic language and an official language of the state. About 70,000 people speak it daily in the Gaeltacht areas.',
      },
      {
        icon: 'clover',
        title: 'Storytelling',
        text: 'A seanchaí is a traditional storyteller. Old tales of heroes and saints were passed by voice for centuries.',
      },
      {
        icon: 'droplets',
        title: 'Food and drink',
        text: 'Brown bread, lamb stew and fresh seafood are local staples. Tea is offered at every visit, and usually twice.',
      },
    ],
    quote: {
      text: 'Being Irish, he had an abiding sense of tragedy, which sustained him through temporary periods of joy.',
      author: 'W. B. Yeats',
    },
    notesTitle: 'Etiquette and words',
    notes: [
      'Sláinte means “health” and is used as a toast.',
      'A round of drinks is often shared in turn. Do not rush to pay alone.',
      'Small talk about weather and sport is normal and welcome.',
      'Sunday mass still shapes the morning in many small towns.',
    ],
  },

  guide: {
    eyebrow: 'Travel guide',
    title: 'Plan Your First Trip',
    lead: 'A short plan for a first visit: when to go, how to move around, what to pack and how long to stay.',
    image: irishLand,
    facts: [
      { value: '7–10 days', label: 'Good first trip' },
      { value: '€', label: 'Currency, euro' },
      { value: '230 V', label: 'Power, type G plugs' },
      { value: 'Left', label: 'Side to drive on' },
    ],
    intro: [
      'May to September gives the longest days and the mildest weather. July and August are the busiest, so book rooms early. April and October are quieter and still pleasant.',
      'Trains link Dublin with Cork, Galway, Limerick and Waterford. For small roads and the coast, a car helps. Roads are narrow outside towns, so drive slowly and leave extra time.',
      'A first trip of seven to ten days covers Dublin, the west coast and one or two small towns. Do not try to circle the whole island in one week.',
    ],
    stepsTitle: 'A simple route',
    steps: [
      {
        label: 'Days 1–2',
        title: 'Dublin',
        text: 'Walk the old town, see Trinity College and the Book of Kells, then take a train west.',
      },
      {
        label: 'Days 3–4',
        title: 'Galway',
        text: 'Explore the Latin Quarter, hear a session, and take a day trip to Connemara.',
      },
      {
        label: 'Day 5',
        title: 'Cliffs of Moher',
        text: 'Drive south along the coast. Stop in small villages and arrive before the crowds.',
      },
      {
        label: 'Days 6–7',
        title: 'Cork and Kerry',
        text: 'See the English Market in Cork, then drive the Ring of Kerry if time allows.',
      },
      {
        label: 'Day 8',
        title: 'Kilkenny',
        text: 'Walk the medieval lanes and visit the castle on the way back to Dublin.',
      },
    ],
    cardsTitle: 'Practical notes',
    cards: [
      {
        icon: 'calendar',
        title: 'When to go',
        text: 'May to September gives long days and mild weather, about 15–20 °C. Rain is possible in every month, so plan for it.',
      },
      {
        icon: 'car',
        title: 'Getting around',
        text: 'Trains link the main cities. For the coast, rent a car. Drive on the left and drive slowly on narrow roads.',
      },
      {
        icon: 'backpack',
        title: 'What to bring',
        text: 'A waterproof jacket, warm layers and comfortable shoes. Book popular sights ahead in summer.',
      },
      {
        icon: 'clover',
        title: 'Money',
        text: 'Ireland uses the euro. Cards work almost everywhere, but keep a little cash for small shops and rural pubs.',
      },
      {
        icon: 'compass',
        title: 'Language',
        text: 'English is spoken everywhere. A few words of Irish are always welcome and often start a friendly talk.',
      },
      {
        icon: 'droplets',
        title: 'Weather',
        text: 'Expect four seasons in one day. A short shower often ends in bright sun within an hour.',
      },
    ],
    quote: {
      text: 'The best plan leaves one free afternoon for a road you did not expect.',
      author: 'Travel note',
    },
    notesTitle: 'Before you go',
    notes: [
      'Check that your bank card works with euro and tell the bank about the trip.',
      'Book the Cliffs of Moher, Newgrange and the Guinness Storehouse in advance.',
      'British-style type G plugs are used. Bring an adapter.',
      'Emergency number is 112 or 999.',
    ],
  },

  places: {
    eyebrow: 'Best places',
    title: 'Places That Show the Island at Its Best',
    lead: 'Six places, each with a different face: cliffs, stone columns, mountain roads, old abbeys and quiet islands.',
    image: ireland,
    facts: [
      { value: '214 m', label: 'Cliffs of Moher height' },
      { value: '40,000', label: "Giant's Causeway columns" },
      { value: '179 km', label: 'Ring of Kerry road' },
      { value: '6th c.', label: 'Skellig Michael monastery' },
    ],
    intro: [
      'Ireland is small enough to see several great places in one trip. The west coast holds most of them, from the tall cliffs of Clare to the mountains of Donegal.',
      'Some sights are free and open all day. Others need a ticket and a time slot. A short drive can take an hour on a narrow road, so plan fewer stops than you think.',
      'Weather changes the view. A clear morning is worth an early start. Fog and rain often lift by noon, and the light after a shower is the best of the day.',
    ],
    cardsTitle: 'Six places to see',
    cards: [
      {
        icon: 'mountain',
        title: 'Cliffs of Moher',
        text: 'In County Clare the cliffs drop 214 m into the Atlantic. Go early in the morning or near sunset for clear light.',
      },
      {
        icon: 'columns',
        title: "Giant's Causeway",
        text: 'About 40,000 basalt columns stand on the coast of County Antrim, Northern Ireland. A legend says a giant built them.',
      },
      {
        icon: 'route',
        title: 'Ring of Kerry',
        text: 'A 179 km road around the Iveragh Peninsula. Mountains, lakes and sea views open at every bend.',
      },
      {
        icon: 'castle',
        title: 'Rock of Cashel',
        text: 'A group of medieval buildings stands on a limestone hill in County Tipperary. Kings ruled here before the Normans came.',
      },
      {
        icon: 'waves',
        title: 'Aran Islands',
        text: 'Three small islands guard Galway Bay. Stone walls, empty beaches and old forts sit above the Atlantic.',
      },
      {
        icon: 'landmark',
        title: 'Skellig Michael',
        text: 'A stone monastery from the 6th century sits on a rock in the sea. Boats go out in calm summer weather only.',
      },
    ],
    quote: {
      text: 'The sea has no edge here. It simply turns into the sky.',
      author: 'Note from the Cliffs of Moher',
    },
    notesTitle: 'Good to know',
    notes: [
      'The Cliffs of Moher visitor centre has a paid car park and a ticket for the site.',
      'Skellig Michael boats need booking weeks ahead in summer.',
      'The Ring of Kerry is best driven clockwise to follow tour buses, not meet them.',
      'Giant\'s Causeway is in Northern Ireland, so the currency is the pound there.',
    ],
  },

  blog: {
    eyebrow: 'Blog',
    title: 'Notes From My Journey',
    lead: 'Short notes about the country I dream about. I write them before the trip, and I will add more after it.',
    image: irishLand,
    facts: [
      { value: '3', label: 'Notes so far' },
      { value: '2027', label: 'Planned trip year' },
      { value: '10 days', label: 'Planned route length' },
      { value: '1', label: 'Dream destination' },
    ],
    intro: [
      'This blog is a notebook, not a guide. I write down what I learn about Ireland while I plan the trip: words, places, small facts and the reasons this island keeps pulling me back to the map.',
      'Some notes come from books and films, others from people I meet. Each one adds a small piece to the plan. When I finally travel, I will write the real stories here.',
    ],
    stepsTitle: 'Notes in order',
    steps: [
      {
        label: '5 Aug 2026',
        title: 'Why Ireland?',
        text: 'Green hills, old stories and warm people. The first note in this blog, written before any plan existed.',
      },
      {
        label: '22 Sep 2026',
        title: 'Five Irish words',
        text: 'Craic, sláinte, seanchaí, fáilte, slán. Small words that carry a whole culture.',
      },
      {
        label: '3 Nov 2026',
        title: 'My plan for 2027',
        text: 'Dublin first, then west along the coast to Galway. I want to hear a session in a small pub before I go home.',
      },
    ],
    cardsTitle: 'Latest notes',
    cards: [
      {
        icon: 'clover',
        meta: '5 August 2026',
        title: 'Why Ireland?',
        text: 'The first note in this blog. Green hills, old stories and warm people — three reasons that keep me coming back to the map.',
      },
      {
        icon: 'languages',
        meta: '22 September 2026',
        title: 'Five Irish words I learned',
        text: 'Craic means fun and good talk. Sláinte is a toast to your health. A seanchaí is a storyteller. Small words, big culture.',
      },
      {
        icon: 'compass',
        meta: '3 November 2026',
        title: 'My plan for 2027',
        text: 'Dublin first, then west along the coast to Galway. I want to hear a session in a small pub before I go home.',
      },
      {
        icon: 'book',
        meta: '1 December 2026',
        title: 'Books that started it',
        text: '“Dubliners” by James Joyce and “The Wild Places” by Robert Macfarlane. One book about streets, one about empty land.',
      },
    ],
    quote: {
      text: 'A dream trip starts as a note in a notebook.',
      author: 'My own line',
    },
    notesTitle: 'What comes next',
    notes: [
      'Book a hostel in Dublin for the first two nights.',
      'Save for a rental car for the west coast week.',
      'Write a note after every Irish film or book I finish.',
      'Ask friends for pub names with real music, not tourist shows.',
    ],
  },
};
