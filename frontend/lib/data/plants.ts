export type Plant = {
  id: string;
  name: string;
  botanicalName: string;
  commonNames: string[];
  systems: string[];
  primarySystem: string;
  region: string;
  habitat: string;
  uses: string[];
  cultivation: string;
  description: string;
  videoSummary: string;
  audioSummary: string;
  modelHint: string;
};

export const plants: Plant[] = [
  {
    id: "tulsi",
    name: "Tulsi",
    botanicalName: "Ocimum tenuiflorum",
    commonNames: ["Holy Basil", "Tulasi"],
    systems: ["Ayurveda", "Homeopathy"],
    primarySystem: "Ayurveda",
    region: "Pan-India",
    habitat: "Warm tropical courtyards, temple gardens, and home plots",
    uses: ["Immunity", "Respiratory", "Stress Relief"],
    cultivation: "Thrives in partial to full sun with regular light watering and pruning.",
    description: "A sacred medicinal herb used widely for immunity support, breathing comfort, and daily wellness rituals.",
    videoSummary: "Guided lesson on harvesting leaves and preparing infusions.",
    audioSummary: "Tulsi supports immunity, respiratory comfort, and mental clarity.",
    modelHint: "Broad clustered leaves with a central aromatic stem."
  },
  {
    id: "ashwagandha",
    name: "Ashwagandha",
    botanicalName: "Withania somnifera",
    commonNames: ["Indian Ginseng", "Winter Cherry"],
    systems: ["Ayurveda", "Unani"],
    primarySystem: "Ayurveda",
    region: "Northwest India",
    habitat: "Dry subtropical regions with sandy, well-drained soil",
    uses: ["Stress Relief", "Vitality", "Sleep Support"],
    cultivation: "Prefers warm dry conditions and moderate watering until roots mature.",
    description: "A restorative rasayana herb valued for stamina, resilience, and calming formulations.",
    videoSummary: "Root harvesting and drying process for powdered preparation.",
    audioSummary: "Ashwagandha is used traditionally for resilience and restorative vitality.",
    modelHint: "Low shrub with oval leaves, branching stems, and berry clusters."
  },
  {
    id: "neem",
    name: "Neem",
    botanicalName: "Azadirachta indica",
    commonNames: ["Indian Lilac"],
    systems: ["Ayurveda", "Unani", "Siddha"],
    primarySystem: "Ayurveda",
    region: "Indian subcontinent",
    habitat: "Semi-arid to tropical zones with abundant sunlight",
    uses: ["Skin Care", "Oral Care", "Detox"],
    cultivation: "Requires strong sun and minimal watering once established outdoors.",
    description: "A classic bitter medicinal tree associated with skin cleansing and oral hygiene routines.",
    videoSummary: "Leaf processing and topical preparation walkthrough.",
    audioSummary: "Neem is known for cleansing, skin care, and oral wellness support.",
    modelHint: "Tree canopy with serrated compound leaves."
  },
  {
    id: "amla",
    name: "Amla",
    botanicalName: "Phyllanthus emblica",
    commonNames: ["Indian Gooseberry"],
    systems: ["Ayurveda", "Unani", "Homeopathy"],
    primarySystem: "Ayurveda",
    region: "Central and South India",
    habitat: "Deciduous belts and cultivated orchards",
    uses: ["Immunity", "Digestive Health", "Hair Care"],
    cultivation: "Grows best in sun with deep soil, seasonal irrigation, and pruning.",
    description: "A vitamin-rich fruit central to rejuvenative tonics, digestion, and hair care traditions.",
    videoSummary: "Fruit preservation and formulation overview.",
    audioSummary: "Amla is prized for rejuvenation and digestive balance.",
    modelHint: "Medium tree with round light-green fruits."
  },
  {
    id: "aloe-vera",
    name: "Aloe Vera",
    botanicalName: "Aloe barbadensis Miller",
    commonNames: ["Ghritkumari"],
    systems: ["Ayurveda", "Siddha", "Yoga & Naturopathy"],
    primarySystem: "Yoga & Naturopathy",
    region: "Arid and semi-arid India",
    habitat: "Dry sandy soils and sunny terraces",
    uses: ["Skin Care", "Digestive Health", "Cooling"],
    cultivation: "Needs fast-draining soil and offset-based propagation.",
    description: "A succulent used for cooling, topical soothing, and digestive support.",
    videoSummary: "Safe gel extraction and nursery propagation.",
    audioSummary: "Aloe vera is used for cooling, soothing, and digestive wellness.",
    modelHint: "Rosette of thick pointed leaves with gel-rich blades."
  },
  {
    id: "brahmi",
    name: "Brahmi",
    botanicalName: "Bacopa monnieri",
    commonNames: ["Water Hyssop"],
    systems: ["Ayurveda", "Siddha", "Homeopathy"],
    primarySystem: "Ayurveda",
    region: "Wetlands across India",
    habitat: "Moist marshy soil near ponds and irrigation channels",
    uses: ["Memory", "Focus", "Stress Relief"],
    cultivation: "Requires consistently moist soil and bright indirect light.",
    description: "A creeping herb associated with memory, focus, and cooling calmness.",
    videoSummary: "Wetland growth and oil preparation notes.",
    audioSummary: "Brahmi is linked to memory and focus in traditional use.",
    modelHint: "Creeping mat with small fleshy leaves."
  }
];

export const tours = [
  {
    id: "immunity",
    title: "Immunity Walk",
    description: "Explore plants traditionally used for resilience and immune support.",
    plantIds: ["tulsi", "amla"]
  },
  {
    id: "digestive",
    title: "Digestive Harmony Trail",
    description: "Move through herbs associated with digestive comfort and cooling balance.",
    plantIds: ["amla", "aloe-vera"]
  },
  {
    id: "skin",
    title: "Skin & Radiance Path",
    description: "Follow plants used in skin cleansing, soothing, and topical care.",
    plantIds: ["neem", "aloe-vera"]
  }
];
