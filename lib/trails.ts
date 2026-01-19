export interface Trail {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  region: "atlas" | "sahara" | "rif" | "anti-atlas";
  difficulty: "easy" | "moderate" | "challenging" | "expert";
  duration: string;
  distance: string;
  elevation: string;
  bestSeason: string;
  highlights: string[];
  heroImage: string;
  gallery: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
  }[];
}

export const trails: Trail[] = [
  {
    slug: "toubkal-summit",
    title: "Mount Toubkal Summit",
    subtitle: "North Africa's highest peak at 4,167m",
    description:
      "Conquer the roof of North Africa on this iconic trek to Mount Toubkal. Starting from Imlil village, wind through traditional Berber settlements, alpine meadows, and rocky terrain before reaching the summit for breathtaking panoramic views of the Atlas range and beyond.",
    region: "atlas",
    difficulty: "challenging",
    duration: "2-3 days",
    distance: "28 km",
    elevation: "2,500m gain",
    bestSeason: "April - October",
    highlights: [
      "Summit North Africa's highest peak",
      "Traditional Berber villages",
      "Toubkal Refuge mountain hut",
      "Panoramic Atlas views",
      "Alpine lakes and meadows",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?w=800",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800",
    ],
    itinerary: [
      {
        day: 1,
        title: "Imlil to Toubkal Refuge",
        description:
          "Begin in Imlil village (1,740m), trek through walnut groves and Berber hamlets to the Toubkal Refuge (3,207m). Acclimatize and prepare for summit day.",
      },
      {
        day: 2,
        title: "Summit Day",
        description:
          "Early start for the summit push. Navigate scree slopes and rocky terrain to reach the 4,167m peak. Descend to Imlil or overnight at the refuge.",
      },
      {
        day: 3,
        title: "Descent (optional)",
        description:
          "Leisurely descent through the Mizane Valley, visiting villages and enjoying the mountain scenery.",
      },
    ],
  },
  {
    slug: "erg-chebbi-dunes",
    title: "Erg Chebbi Desert Trek",
    subtitle: "Golden dunes of the Sahara",
    description:
      "Immerse yourself in the magic of the Sahara with a trek through the towering dunes of Erg Chebbi. Watch the sand shift from gold to orange to pink as the sun moves across the sky, camp under countless stars, and experience the profound silence of the desert.",
    region: "sahara",
    difficulty: "moderate",
    duration: "2-4 days",
    distance: "15-40 km",
    elevation: "Minimal",
    bestSeason: "October - April",
    highlights: [
      "150m tall sand dunes",
      "Spectacular sunrise and sunset",
      "Desert camping under stars",
      "Nomadic Berber culture",
      "Camel trekking option",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800",
      "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800",
    ],
    itinerary: [
      {
        day: 1,
        title: "Enter the Dunes",
        description:
          "Start from Merzouga, trek into Erg Chebbi as the afternoon light paints the dunes gold. Set up camp and watch a legendary Saharan sunset.",
      },
      {
        day: 2,
        title: "Deep Desert Exploration",
        description:
          "Wake for sunrise over the dunes. Trek deeper into the erg, visit nomadic families, and discover the diverse desert ecosystem.",
      },
    ],
  },
  {
    slug: "mgoun-massif-traverse",
    title: "M'Goun Massif Traverse",
    subtitle: "Remote peaks of the Central High Atlas",
    description:
      "A spectacular multi-day trek through one of Morocco's most remote and beautiful regions. Cross high passes, descend into hidden valleys, and experience authentic Berber hospitality in villages untouched by mass tourism.",
    region: "atlas",
    difficulty: "challenging",
    duration: "5-7 days",
    distance: "80 km",
    elevation: "3,000m gain",
    bestSeason: "May - September",
    highlights: [
      "Summit M'Goun (4,068m)",
      "Remote Berber villages",
      "Dramatic gorges and valleys",
      "Traditional mountain hospitality",
      "Varied landscapes",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?w=800",
    ],
    itinerary: [
      {
        day: 1,
        title: "Ait Bougmez Valley",
        description:
          "Arrive in the 'Happy Valley', meet your team, and begin the trek through terraced fields and traditional villages.",
      },
      {
        day: 2,
        title: "Tizi n'Ait Imi Pass",
        description:
          "Climb to the 3,000m pass with stunning views. Descend to remote summer pastures.",
      },
      {
        day: 3,
        title: "M'Goun Summit",
        description:
          "Early start for Morocco's second-highest peak. Technical but rewarding climb to 4,068m.",
      },
      {
        day: 4,
        title: "Gorges and Valleys",
        description:
          "Descend through dramatic M'Goun Gorge to the Dades Valley.",
      },
    ],
  },
  {
    slug: "chefchaouen-rif-trail",
    title: "Chefchaouen & Rif Mountains",
    subtitle: "The Blue Pearl and its verdant peaks",
    description:
      "Explore the lush Rif Mountains from the enchanting blue city of Chefchaouen. Trek through cedar and pine forests, past waterfalls and traditional villages, with views stretching to the Mediterranean.",
    region: "rif",
    difficulty: "moderate",
    duration: "3-5 days",
    distance: "45 km",
    elevation: "1,800m gain",
    bestSeason: "March - June, September - November",
    highlights: [
      "Blue medina of Chefchaouen",
      "Talassemtane National Park",
      "God's Bridge natural arch",
      "Cedar and fir forests",
      "Mediterranean views",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1553244922-c7d3c5cabe10?w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1553244922-c7d3c5cabe10?w=800",
      "https://images.unsplash.com/photo-1548018560-c7196cee065c?w=800",
    ],
    itinerary: [
      {
        day: 1,
        title: "Chefchaouen to Akchour",
        description:
          "Leave the blue city behind and trek to Akchour, visiting God's Bridge natural formation along the way.",
      },
      {
        day: 2,
        title: "Talassemtane Forest",
        description:
          "Trek through ancient cedar forests, home to Barbary macaques and diverse birdlife.",
      },
      {
        day: 3,
        title: "Ridge Walk",
        description:
          "Follow mountain ridges with views north to the Mediterranean and south to interior Morocco.",
      },
    ],
  },
  {
    slug: "paradise-valley",
    title: "Paradise Valley Day Hike",
    subtitle: "Emerald pools near Agadir",
    description:
      "A perfect introduction to Moroccan hiking, this day trek takes you through palm groves and along river beds to natural swimming pools surrounded by red cliffs. A refreshing escape from the coast.",
    region: "anti-atlas",
    difficulty: "easy",
    duration: "1 day",
    distance: "8 km",
    elevation: "300m gain",
    bestSeason: "Year-round",
    highlights: [
      "Natural swimming pools",
      "Palm-lined valley",
      "Dramatic cliff scenery",
      "Local Berber villages",
      "Easy access from Agadir",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1596005554384-d293674c91d7?w=1200",
    gallery: [],
    itinerary: [
      {
        day: 1,
        title: "Paradise Valley Loop",
        description:
          "Morning departure, trek through the valley, swim in emerald pools, enjoy lunch by the water, and return by afternoon.",
      },
    ],
  },
  {
    slug: "draa-valley-trek",
    title: "Draa Valley Expedition",
    subtitle: "Oasis trail through ancient kasbahs",
    description:
      "Follow the ancient caravan route along Morocco's longest river through a landscape of towering kasbahs, endless palm groves, and pre-Saharan terrain. Connect with Berber and Draoua cultures in villages that have changed little over centuries.",
    region: "sahara",
    difficulty: "moderate",
    duration: "4-6 days",
    distance: "60 km",
    elevation: "800m gain",
    bestSeason: "October - April",
    highlights: [
      "Ancient mud-brick kasbahs",
      "Date palm oases",
      "Desert landscapes",
      "Traditional villages",
      "Pre-Saharan culture",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1200",
    gallery: [],
    itinerary: [
      {
        day: 1,
        title: "Agdz to Tamnougalt",
        description:
          "Begin at Agdz, explore the historic Tamnougalt kasbah, overnight in traditional riad.",
      },
      {
        day: 2,
        title: "Palm Grove Walking",
        description:
          "Trek through endless date palm groves, meet local farmers, camp under stars.",
      },
      {
        day: 3,
        title: "Kasbah Country",
        description:
          "Pass numerous historic kasbahs, each with its own story, ending in Zagora.",
      },
    ],
  },
];

export function getTrailBySlug(slug: string): Trail | undefined {
  return trails.find((trail) => trail.slug === slug);
}

export function getTrailsByRegion(region: Trail["region"]): Trail[] {
  return trails.filter((trail) => trail.region === region);
}

export function getTrailsByDifficulty(difficulty: Trail["difficulty"]): Trail[] {
  return trails.filter((trail) => trail.difficulty === difficulty);
}

export function getFeaturedTrails(count: number = 4): Trail[] {
  return trails.slice(0, count);
}
