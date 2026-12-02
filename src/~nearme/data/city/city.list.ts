export type Country = {
  name: string;
  slug: string;
  code: string;
  regions: Region[];
};

export type Region = {
  name: string;
  slug: string;
  code: string;
  cities: City[];
};

export type City = {
  name: string;
  slug: string;
  /** Official municipal name when `name` is the commonly searched one. */
  officialName?: string;
  /** Communities within the municipality (address localities, sub-areas). */
  communities?: string[];
  population: number;
  geo: GeoLocation;
};

export type GeoLocation = {
  lat: number;
  lng: number;
  radius: number;
};

export type CityRow = City & {
  country: string;
  countrySlug: string;
  region: string;
  regionSlug: string;
};

export const CITY_LIST: Country[] = [
  {
    name: 'Canada',
    slug: 'canada',
    code: 'CA',
    regions: [
      {
        name: 'Alberta',
        slug: 'alberta',
        code: 'AB',
        cities: [
          // {
          //   name: 'Calgary',
          //   slug: 'calgary',
          //   population: 1306784,
          //   geo: { lat: 51.0347, lng: -114.06533, radius: 14.2 },
          // },
          // {
          //   name: 'Edmonton',
          //   slug: 'edmonton',
          //   population: 1010899,
          //   geo: { lat: 53.52018, lng: -113.51844, radius: 12.9 },
          // },
          // {
          //   name: 'Red Deer',
          //   slug: 'red-deer',
          //   population: 100844,
          //   geo: { lat: 52.27175, lng: -113.79989, radius: 4.6 },
          // },
          // {
          //   name: 'Strathcona County',
          //   slug: 'strathcona-county',
          //   communities: ['Sherwood Park'],
          //   population: 99225,
          //   geo: { lat: 53.53464, lng: -113.31623, radius: 4.8 },
          // },
          // {
          //   name: 'Lethbridge',
          //   slug: 'lethbridge',
          //   population: 98406,
          //   geo: { lat: 49.68774, lng: -112.83419, radius: 4.4 },
          // },
          {
            name: 'Airdrie',
            slug: 'airdrie',
            population: 74100,
            geo: { lat: 51.27707, lng: -114.01334, radius: 3.2 },
          },
          {
            name: 'Fort McMurray',
            slug: 'fort-mcmurray',
            officialName: 'Wood Buffalo',
            population: 72326,
            geo: { lat: 56.73272, lng: -111.41242, radius: 4.3 },
          },
          // {
          //   name: 'St. Albert',
          //   slug: 'st-albert',
          //   population: 68232,
          //   geo: { lat: 53.64351, lng: -113.62502, radius: 3.4 },
          // },
          {
            name: 'Grande Prairie',
            slug: 'grande-prairie',
            population: 64141,
            geo: { lat: 55.16946, lng: -118.80607, radius: 4.0 },
          },
          {
            name: 'Medicine Hat',
            slug: 'medicine-hat',
            population: 63271,
            geo: { lat: 50.02788, lng: -110.67856, radius: 4.1 },
          },
        ],
      },
      {
        name: 'British Columbia',
        slug: 'british-columbia',
        code: 'BC',
        cities: [
          // {
          //   name: 'Vancouver',
          //   slug: 'vancouver',
          //   population: 662248,
          //   geo: { lat: 49.2477, lng: -123.10486, radius: 5.9 },
          // },
          {
            name: 'Surrey',
            slug: 'surrey',
            population: 568322,
            geo: { lat: 49.13216, lng: -122.79656, radius: 8.8 },
          },
          // {
          //   name: 'Burnaby',
          //   slug: 'burnaby',
          //   population: 249125,
          //   geo: { lat: 49.24516, lng: -122.96584, radius: 5.3 },
          // },
          {
            name: 'Richmond',
            slug: 'richmond',
            population: 209937,
            geo: { lat: 49.1667, lng: -123.10123, radius: 6.1 },
          },
          {
            name: 'Abbotsford',
            slug: 'abbotsford',
            population: 153524,
            geo: { lat: 49.04911, lng: -122.30325, radius: 4.9 },
          },
          {
            name: 'Coquitlam',
            slug: 'coquitlam',
            population: 148625,
            geo: { lat: 49.26612, lng: -122.81912, radius: 4.3 },
          },
          // {
          //   name: 'Kelowna',
          //   slug: 'kelowna',
          //   population: 144576,
          //   geo: { lat: 49.8744, lng: -119.44343, radius: 6.8 },
          // },
          {
            name: 'Langley',
            slug: 'langley',
            population: 132603,
            geo: { lat: 49.11504, lng: -122.6104, radius: 6.0 },
          },
          // {
          //   name: 'Saanich',
          //   slug: 'saanich',
          //   population: 117735,
          //   geo: { lat: 48.48306, lng: -123.36838, radius: 4.6 },
          // },
          {
            name: 'Delta',
            slug: 'delta',
            communities: ['Ladner', 'Tsawwassen', 'North Delta'],
            population: 108455,
            geo: { lat: 49.1149, lng: -122.9821, radius: 4.3 },
          },
          {
            name: 'Nanaimo',
            slug: 'nanaimo',
            population: 99863,
            geo: { lat: 49.18907, lng: -123.9839, radius: 4.8 },
          },
          {
            name: 'Kamloops',
            slug: 'kamloops',
            population: 97902,
            geo: { lat: 50.68547, lng: -120.32087, radius: 4.7 },
          },
          // {
          //   name: 'Chilliwack',
          //   slug: 'chilliwack',
          //   population: 93203,
          //   geo: { lat: 49.14615, lng: -121.96329, radius: 4.3 },
          // },
          {
            name: 'Victoria',
            slug: 'victoria',
            population: 91867,
            geo: { lat: 48.4284, lng: -123.35644, radius: 2.5 },
          },
          {
            name: 'Maple Ridge',
            slug: 'maple-ridge',
            population: 90990,
            geo: { lat: 49.21641, lng: -122.57921, radius: 4.2 },
          },
          {
            name: 'North Vancouver',
            slug: 'north-vancouver',
            population: 146288,
            geo: { lat: 49.32737, lng: -123.04707, radius: 4.0 },
          },
          {
            name: 'New Westminster',
            slug: 'new-westminster',
            population: 78916,
            geo: { lat: 49.20849, lng: -122.91867, radius: 2.4 },
          },
          {
            name: 'Prince George',
            slug: 'prince-george',
            population: 76708,
            geo: { lat: 53.91396, lng: -122.78024, radius: 5.0 },
          },
          // {
          //   name: 'Port Coquitlam',
          //   slug: 'port-coquitlam',
          //   population: 61498,
          //   geo: { lat: 49.25944, lng: -122.75773, radius: 3.0 },
          // },
        ],
      },
      {
        name: 'Manitoba',
        slug: 'manitoba',
        code: 'MB',
        cities: [
          // {
          //   name: 'Winnipeg',
          //   slug: 'winnipeg',
          //   population: 749607,
          //   geo: { lat: 49.87715, lng: -97.15165, radius: 10.4 },
          // },
        ],
      },
      {
        name: 'New Brunswick',
        slug: 'new-brunswick',
        code: 'NB',
        cities: [
          // {
          //   name: 'Moncton',
          //   slug: 'moncton',
          //   population: 79470,
          //   geo: { lat: 46.10415, lng: -64.80715, radius: 4.1 },
          // },
          // {
          //   name: 'Saint John',
          //   slug: 'saint-john',
          //   population: 69895,
          //   geo: { lat: 45.29088, lng: -66.06291, radius: 4.9 },
          // },
          // {
          //   name: 'Fredericton',
          //   slug: 'fredericton',
          //   population: 63116,
          //   geo: { lat: 45.96268, lng: -66.64691, radius: 4.9 },
          // },
        ],
      },
      {
        name: 'Newfoundland and Labrador',
        slug: 'newfoundland-and-labrador',
        code: 'NL',
        cities: [
          // {
          //   name: 'St. John’s',
          //   slug: 'st-john-s',
          //   population: 110525,
          //   geo: { lat: 47.55398, lng: -52.74726, radius: 5.2 },
          // },
        ],
      },
      {
        name: 'Nova Scotia',
        slug: 'nova-scotia',
        code: 'NS',
        cities: [
          {
            name: 'Halifax',
            slug: 'halifax',
            communities: ['Dartmouth', 'Bedford'],
            population: 439819,
            geo: { lat: 44.70417, lng: -63.61637, radius: 9.3 },
          },
          // {
          //   name: 'Cape Breton',
          //   slug: 'cape-breton',
          //   communities: ['Sydney', 'Glace Bay'],
          //   population: 93694,
          //   geo: { lat: 46.18615, lng: -60.12405, radius: 5.4 },
          // },
        ],
      },
      {
        name: 'Ontario',
        slug: 'ontario',
        code: 'ON',
        cities: [
          // {
          //   name: 'Toronto',
          //   slug: 'toronto',
          //   population: 2794356,
          //   geo: { lat: 43.72349, lng: -79.3963, radius: 14.0 },
          // },
          // {
          //   name: 'Ottawa',
          //   slug: 'ottawa',
          //   population: 1017449,
          //   geo: { lat: 45.36011, lng: -75.69407, radius: 12.3 },
          // },
          // {
          //   name: 'Mississauga',
          //   slug: 'mississauga',
          //   population: 717961,
          //   geo: { lat: 43.59991, lng: -79.66156, radius: 9.6 },
          // },
          {
            name: 'Brampton',
            slug: 'brampton',
            population: 656480,
            geo: { lat: 43.71216, lng: -79.74701, radius: 8.4 },
          },
          {
            name: 'Hamilton',
            slug: 'hamilton',
            population: 569353,
            geo: { lat: 43.23101, lng: -79.8567, radius: 9.2 },
          },
          {
            name: 'London',
            slug: 'london',
            population: 422324,
            geo: { lat: 42.98086, lng: -81.24958, radius: 8.7 },
          },
          {
            name: 'Markham',
            slug: 'markham',
            population: 338503,
            geo: { lat: 43.86054, lng: -79.31541, radius: 6.5 },
          },
          {
            name: 'Vaughan',
            slug: 'vaughan',
            population: 323103,
            geo: { lat: 43.82017, lng: -79.54617, radius: 7.5 },
          },
          // {
          //   name: 'Kitchener',
          //   slug: 'kitchener',
          //   population: 256885,
          //   geo: { lat: 43.42394, lng: -80.46872, radius: 6.4 },
          // },
          // {
          //   name: 'Windsor',
          //   slug: 'windsor',
          //   population: 229660,
          //   geo: { lat: 42.29166, lng: -82.98926, radius: 6.0 },
          // },
          {
            name: 'Oakville',
            slug: 'oakville',
            population: 213759,
            geo: { lat: 43.45219, lng: -79.71014, radius: 5.7 },
          },
          // {
          //   name: 'Richmond Hill',
          //   slug: 'richmond-hill',
          //   population: 202022,
          //   geo: { lat: 43.89537, lng: -79.43183, radius: 5.1 },
          // },
          {
            name: 'Burlington',
            slug: 'burlington',
            population: 186948,
            geo: { lat: 43.35803, lng: -79.80515, radius: 5.2 },
          },
          // {
          //   name: 'Oshawa',
          //   slug: 'oshawa',
          //   population: 175383,
          //   geo: { lat: 43.90773, lng: -78.85967, radius: 5.0 },
          // },
          {
            name: 'Sudbury',
            slug: 'sudbury',
            officialName: 'Greater Sudbury',
            population: 166004,
            geo: { lat: 46.52634, lng: -80.99974, radius: 6.7 },
          },
          // {
          //   name: 'Barrie',
          //   slug: 'barrie',
          //   population: 147829,
          //   geo: { lat: 44.36948, lng: -79.68521, radius: 5.2 },
          // },
          {
            name: 'Guelph',
            slug: 'guelph',
            population: 143740,
            geo: { lat: 43.53478, lng: -80.24288, radius: 4.9 },
          },
          // {
          //   name: 'Whitby',
          //   slug: 'whitby',
          //   population: 138501,
          //   geo: { lat: 43.90048, lng: -78.94036, radius: 4.6 },
          // },
          // {
          //   name: 'Cambridge',
          //   slug: 'cambridge',
          //   population: 138479,
          //   geo: { lat: 43.39056, lng: -80.32155, radius: 5.4 },
          // },
          // {
          //   name: 'St. Catharines',
          //   slug: 'st-catharines',
          //   population: 136803,
          //   geo: { lat: 43.16878, lng: -79.23783, radius: 4.7 },
          // },
          {
            name: 'Milton',
            slug: 'milton',
            population: 132979,
            geo: { lat: 43.51505, lng: -79.87287, radius: 3.8 },
          },
          {
            name: 'Kingston',
            slug: 'kingston',
            population: 132485,
            geo: { lat: 44.24895, lng: -76.53389, radius: 5.1 },
          },
          // {
          //   name: 'Ajax',
          //   slug: 'ajax',
          //   population: 126666,
          //   geo: { lat: 43.85912, lng: -79.02991, radius: 3.8 },
          // },
          // {
          //   name: 'Waterloo',
          //   slug: 'waterloo',
          //   population: 121436,
          //   geo: { lat: 43.47809, lng: -80.54575, radius: 4.4 },
          // },
          {
            name: 'Thunder Bay',
            slug: 'thunder-bay',
            population: 108843,
            geo: { lat: 48.41457, lng: -89.26601, radius: 4.9 },
          },
          // {
          //   name: 'Brantford',
          //   slug: 'brantford',
          //   population: 104688,
          //   geo: { lat: 43.15114, lng: -80.2659, radius: 4.4 },
          // },
          {
            name: 'Chatham-Kent',
            slug: 'chatham-kent',
            communities: ['Chatham'],
            population: 103988,
            geo: { lat: 42.4088, lng: -82.22709, radius: 4.3 },
          },
          // {
          //   name: 'Clarington',
          //   slug: 'clarington',
          //   communities: ['Bowmanville', 'Courtice'],
          //   population: 101427,
          //   geo: { lat: 43.91452, lng: -78.70781, radius: 3.9 },
          // },
          // {
          //   name: 'Pickering',
          //   slug: 'pickering',
          //   population: 99186,
          //   geo: { lat: 43.843, lng: -79.10101, radius: 4.3 },
          // },
          // {
          //   name: 'Niagara Falls',
          //   slug: 'niagara-falls',
          //   population: 94415,
          //   geo: { lat: 43.09426, lng: -79.10784, radius: 4.1 },
          // },
          {
            name: 'Newmarket',
            slug: 'newmarket',
            population: 87942,
            geo: { lat: 44.05011, lng: -79.46051, radius: 3.5 },
          },
          {
            name: 'Peterborough',
            slug: 'peterborough',
            population: 83651,
            geo: { lat: 44.30394, lng: -78.32877, radius: 4.1 },
          },
          {
            name: 'Kawartha Lakes',
            slug: 'kawartha-lakes',
            communities: ['Lindsay'],
            population: 79247,
            geo: { lat: 44.43532, lng: -78.69944, radius: 3.2 },
          },
          {
            name: 'Caledon',
            slug: 'caledon',
            communities: ['Bolton'],
            population: 76581,
            geo: { lat: 43.85378, lng: -79.79664, radius: 3.5 },
          },
          // {
          //   name: 'Sault Ste. Marie',
          //   slug: 'sault-ste-marie',
          //   population: 72051,
          //   geo: { lat: 46.52741, lng: -84.32779, radius: 4.1 },
          // },
          {
            name: 'Sarnia',
            slug: 'sarnia',
            population: 72047,
            geo: { lat: 42.98809, lng: -82.35284, radius: 4.0 },
          },
          {
            name: 'Norfolk County',
            slug: 'norfolk-county',
            communities: ['Simcoe'],
            population: 67490,
            geo: { lat: 42.81834, lng: -80.31638, radius: 3.4 },
          },
          {
            name: 'Halton Hills',
            slug: 'halton-hills',
            communities: ['Georgetown'],
            population: 62951,
            geo: { lat: 43.64368, lng: -79.93621, radius: 3.3 },
          },
          // {
          //   name: 'Aurora',
          //   slug: 'aurora',
          //   population: 62057,
          //   geo: { lat: 43.9972, lng: -79.45507, radius: 3.6 },
          // },
          // {
          //   name: 'Welland',
          //   slug: 'welland',
          //   population: 55750,
          //   geo: { lat: 42.99015, lng: -79.25456, radius: 3.4 },
          // },
          {
            name: 'Belleville',
            slug: 'belleville',
            population: 55071,
            geo: { lat: 44.18249, lng: -77.38159, radius: 3.9 },
          },
          // {
          //   name: 'North Bay',
          //   slug: 'north-bay',
          //   population: 52662,
          //   geo: { lat: 46.29036, lng: -79.44666, radius: 5.9 },
          // },
        ],
      },
      {
        name: 'Quebec',
        slug: 'quebec',
        code: 'QC',
        cities: [
          // {
          //   name: 'Montreal',
          //   slug: 'montreal',
          //   population: 1762949,
          //   geo: { lat: 45.53444, lng: -73.63723, radius: 10.6 },
          // },
          // {
          //   name: 'Quebec City',
          //   slug: 'quebec-city',
          //   population: 549459,
          //   geo: { lat: 46.84341, lng: -71.30279, radius: 9.5 },
          // },
          // {
          //   name: 'Laval',
          //   slug: 'laval',
          //   population: 438366,
          //   geo: { lat: 45.6048, lng: -73.72589, radius: 8.9 },
          // },
          // {
          //   name: 'Gatineau',
          //   slug: 'gatineau',
          //   population: 291041,
          //   geo: { lat: 45.47268, lng: -75.68674, radius: 8.2 },
          // },
          // {
          //   name: 'Longueuil',
          //   slug: 'longueuil',
          //   population: 254483,
          //   geo: { lat: 45.51339, lng: -73.44703, radius: 5.3 },
          // },
          // {
          //   name: 'Sherbrooke',
          //   slug: 'sherbrooke',
          //   population: 172950,
          //   geo: { lat: 45.39426, lng: -71.93468, radius: 6.0 },
          // },
          // {
          //   name: 'Lévis',
          //   slug: 'levis',
          //   population: 149683,
          //   geo: { lat: 46.73453, lng: -71.23732, radius: 6.0 },
          // },
          // {
          //   name: 'Saguenay',
          //   slug: 'saguenay',
          //   communities: ['Chicoutimi', 'Jonquière'],
          //   population: 144723,
          //   geo: { lat: 48.40702, lng: -71.09488, radius: 6.2 },
          // },
          // {
          //   name: 'Trois-Rivières',
          //   slug: 'trois-rivieres',
          //   population: 139163,
          //   geo: { lat: 46.35673, lng: -72.58461, radius: 5.7 },
          // },
          // {
          //   name: 'Terrebonne',
          //   slug: 'terrebonne',
          //   population: 119944,
          //   geo: { lat: 45.72056, lng: -73.67203, radius: 4.5 },
          // },
          // {
          //   name: 'Saint-Jean-sur-Richelieu',
          //   slug: 'saint-jean-sur-richelieu',
          //   population: 97873,
          //   geo: { lat: 45.31859, lng: -73.26566, radius: 4.4 },
          // },
          // {
          //   name: 'Brossard',
          //   slug: 'brossard',
          //   population: 91525,
          //   geo: { lat: 45.45342, lng: -73.46282, radius: 3.1 },
          // },
          // {
          //   name: 'Repentigny',
          //   slug: 'repentigny',
          //   population: 86100,
          //   geo: { lat: 45.7589, lng: -73.45425, radius: 3.3 },
          // },
          // {
          //   name: 'Saint-Jérôme',
          //   slug: 'saint-jerome',
          //   population: 80213,
          //   geo: { lat: 45.7829, lng: -74.01131, radius: 4.0 },
          // },
          // {
          //   name: 'Drummondville',
          //   slug: 'drummondville',
          //   population: 79258,
          //   geo: { lat: 45.86961, lng: -72.47694, radius: 4.3 },
          // },
          // {
          //   name: 'Granby',
          //   slug: 'granby',
          //   population: 69025,
          //   geo: { lat: 45.39946, lng: -72.73477, radius: 4.0 },
          // },
          // {
          //   name: 'Mirabel',
          //   slug: 'mirabel',
          //   population: 61108,
          //   geo: { lat: 45.68384, lng: -73.98154, radius: 3.9 },
          // },
          // {
          //   name: 'Blainville',
          //   slug: 'blainville',
          //   population: 59819,
          //   geo: { lat: 45.67515, lng: -73.85686, radius: 3.2 },
          // },
          // {
          //   name: 'Saint-Hyacinthe',
          //   slug: 'saint-hyacinthe',
          //   population: 57239,
          //   geo: { lat: 45.62865, lng: -72.95551, radius: 3.2 },
          // },
        ],
      },
      {
        name: 'Saskatchewan',
        slug: 'saskatchewan',
        code: 'SK',
        cities: [
          // {
          //   name: 'Saskatoon',
          //   slug: 'saskatoon',
          //   population: 266141,
          //   geo: { lat: 52.13597, lng: -106.64669, radius: 6.6 },
          // },
          // {
          //   name: 'Regina',
          //   slug: 'regina',
          //   population: 226404,
          //   geo: { lat: 50.45278, lng: -104.61317, radius: 5.8 },
          // },
        ],
      },
    ],
  },
];
