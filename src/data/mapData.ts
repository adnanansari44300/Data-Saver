import { MapRegion } from "../types";

export const mapRegionsData: MapRegion[] = [
  {
    id: "paris",
    name: "Paris",
    country: "France",
    sizeMb: 42.5,
    description: "City of Light. Includes Zone 1-3 central metro grid, Seine waterways, Eiffel Tower sector, and emergency SOS channels.",
    riverPath: "M -10,85 C 20,80 40,65 55,50 C 70,35 80,30 110,25",
    roads: [
      { id: "p-road-1", name: "Champs-Élysées", points: [[15, 35], [45, 50]] },
      { id: "p-road-2", name: "Boulevard Saint-Germain", points: [[30, 65], [75, 55]] },
      { id: "p-road-3", name: "Rue de Rivoli", points: [[45, 50], [85, 45]] },
      { id: "p-road-4", name: "Boulevard Sébastopol", points: [[60, 20], [60, 50]] },
      { id: "p-road-5", name: "Avenue de la Bourdonnais", points: [[20, 50], [20, 75]] }
    ],
    pois: [
      {
        id: "p-poi-1",
        name: "Eiffel Tower",
        category: "landmark",
        description: "Iconic wrought-iron lattice tower on the Champ de Mars.",
        address: "Champ de Mars, 5 Avenue Anatole France, 75007 Paris",
        x: 25,
        y: 60,
        offlineTip: "No mobile network nearby? Use the free public terminal at the North Pillar or consult this offline map for the nearest metro (Bir-Hakeim)."
      },
      {
        id: "p-poi-2",
        name: "Louvre Museum",
        category: "landmark",
        description: "World's largest art museum, home to the Mona Lisa.",
        address: "Rue de Rivoli, 75001 Paris",
        x: 55,
        y: 48,
        offlineTip: "The main pyramid entrance has long lines. Use the underground Carrousel du Louvre entrance (marked with a subway sign) to save time."
      },
      {
        id: "p-poi-3",
        name: "Notre-Dame Cathedral",
        category: "landmark",
        description: "Medieval Catholic cathedral on the Île de la Cité.",
        address: "6 Parvis Notre-Dame - Pl. Jean-Paul II, 75004 Paris",
        x: 72,
        y: 53,
        offlineTip: "Located directly in the center of Paris. Point Zero is right in front—used to measure all distances in France."
      },
      {
        id: "p-poi-4",
        name: "Hôtel-Dieu Hospital Emergency",
        category: "medical",
        description: "Central medical care and emergency clinic.",
        address: "1 Parvis Notre-Dame, 75004 Paris",
        x: 69,
        y: 49,
        phone: "+33 1 42 34 82 34",
        offlineTip: "Open 24/7. Accepts international travel insurance cards. Dial 112 from an offline phone for emergency ambulances."
      },
      {
        id: "p-poi-5",
        name: "Commissariat de Police Central",
        category: "police",
        description: "District Police Headquarters. Report lost passports here.",
        address: "9 Boulevard du Palais, 75004 Paris",
        x: 61,
        y: 47,
        phone: "+33 1 53 71 53 71",
        offlineTip: "Report lost items or stolen passports here immediately. Always request a 'Récépissé de déclaration de perte' for replacement processing."
      },
      {
        id: "p-poi-6",
        name: "Châtelet - Les Halles Station",
        category: "transit",
        description: "Mega transit hub connecting RER A, B, D and Metro lines.",
        address: "Forum des Halles, 75001 Paris",
        x: 60,
        y: 38,
        offlineTip: "Extremely complex layout. Follow yellow 'Sortie' (Exit) signs. RER B goes directly to Charles de Gaulle (CDG) Airport."
      },
      {
        id: "p-poi-7",
        name: "Café de Flore",
        category: "food",
        description: "Famous historic cafe known for philosopher clienteles.",
        address: "172 Boulevard Saint-Germain, 75006 Paris",
        x: 42,
        y: 62,
        offlineTip: "Menu pricing is higher at tables. Standing at the counter ('au comptoir') for an espresso saves over 50%!"
      }
    ]
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    sizeMb: 78.2,
    description: "Sleek metropolis. Yamanote train loop, Shibuya and Shinjuku main junctions, central medical dispatch, and travel assistance channels.",
    riverPath: "M 80,-10 C 78,20 82,45 85,60 C 88,75 92,90 95,110",
    roads: [
      { id: "t-road-1", name: "Meiji-dori Avenue", points: [[20, 20], [30, 80]] },
      { id: "t-road-2", name: "Yamanote Line (West Arc)", points: [[15, 25], [18, 50], [22, 75]] },
      { id: "t-road-3", name: "Sotobori-dori Avenue", points: [[30, 45], [75, 45]] },
      { id: "t-road-4", name: "Kuramae-bashi-dori", points: [[50, 28], [85, 28]] },
      { id: "t-road-5", name: "Kiyosumi-dori Avenue", points: [[82, 30], [82, 80]] }
    ],
    pois: [
      {
        id: "t-poi-1",
        name: "Shibuya Crossing",
        category: "landmark",
        description: "The world's busiest pedestrian scramble intersection.",
        address: "2 Chome-2-1 Dogenzaka, Shibuya, Tokyo 150-0043",
        x: 23,
        y: 72,
        offlineTip: "Excellent high-angle photos can be taken from the Shibuya Station second-floor connecting corridor or the magnetic building rooftop."
      },
      {
        id: "t-poi-2",
        name: "Senso-ji Buddhist Temple",
        category: "landmark",
        description: "Tokyo's oldest and most historic Buddhist temple.",
        address: "2 Chome-3-1 Asakusa, Taito City, Tokyo 111-0032",
        x: 82,
        y: 25,
        offlineTip: "The outer shopping street (Nakamise-dori) closes by 7 PM, but the temple grounds are illuminated and gorgeous at night for crowds-free walking."
      },
      {
        id: "t-poi-3",
        name: "Tokyo Tower",
        category: "landmark",
        description: "Eiffel Tower-inspired communications and observation tower.",
        address: "4 Chome-2-8 Shibakoen, Minato City, Tokyo 105-0011",
        x: 48,
        y: 64,
        offlineTip: "Nearest offline-navigable subway station is Akabanebashi (Oedo Line). Saves walking distance compared to Kamiyacho."
      },
      {
        id: "t-poi-4",
        name: "Tokyo Metropolitan Hiroo Hospital",
        category: "medical",
        description: "Major hospital equipped with English-speaking emergency staff.",
        address: "2 Chome-34-10 Ebisu, Shibuya City, Tokyo 150-0013",
        x: 35,
        y: 82,
        phone: "+81 3-3444-1181",
        offlineTip: "Acclaimed for English translation help in emergency care. Call 119 for ambulances. Show this offline card to a taxi driver."
      },
      {
        id: "t-poi-5",
        name: "Shinjuku Police Koban Station",
        category: "police",
        description: "High-density police box box assisting lost travelers.",
        address: "1 Chome-1-4 Nishi-Shinjuku, Shinjuku City, Tokyo 160-0023",
        x: 18,
        y: 42,
        phone: "+81 3-3346-0110",
        offlineTip: "Japanese Kobans are small neighborhood police boxes. Walk in if you are lost, need directions, or have lost an item. They hold extensive lost-found logs."
      },
      {
        id: "t-poi-6",
        name: "Shinjuku Station (East Exit)",
        category: "transit",
        description: "World's busiest transportation hub serving 3.6M passengers daily.",
        address: "3 Chome Shinjuku, Tokyo 160-0022",
        x: 19,
        y: 48,
        offlineTip: "Over 200 exits! Use this offline guide: follow yellow signs for 'East Exit' to reach Kabukicho, or 'West Exit' for metropolitan skyscrapers."
      },
      {
        id: "t-poi-7",
        name: "Tsukiji Outer Market Sushi",
        category: "food",
        description: "Densely packed pathways filled with sushi, street food, and shops.",
        address: "4 Chome Tsukiji, Chuo City, Tokyo 104-0045",
        x: 68,
        y: 68,
        offlineTip: "Most legendary breakfast sushi stalls require queuing by 5 AM. Bring cash! Small vendors do not accept international credit cards."
      }
    ]
  },
  {
    id: "london",
    name: "London",
    country: "United Kingdom",
    sizeMb: 55.4,
    description: "Historic heart. River Thames bends, West End theatre grids, Big Ben, emergency NHS channels, and underground tube hubs.",
    riverPath: "M -10,65 C 20,62 35,55 50,55 C 65,55 75,70 110,62",
    roads: [
      { id: "l-road-1", name: "Piccadilly & Regent St", points: [[25, 45], [45, 40], [45, 20]] },
      { id: "l-road-2", name: "Oxford Street", points: [[15, 25], [75, 25]] },
      { id: "l-road-3", name: "Westminster Bridge Rd", points: [[42, 58], [55, 68]] },
      { id: "l-road-4", name: "Victoria Embankment", points: [[45, 43], [68, 52]] },
      { id: "l-road-5", name: "Whitehall", points: [[45, 42], [44, 58]] }
    ],
    pois: [
      {
        id: "l-poi-1",
        name: "Big Ben & Westminster",
        category: "landmark",
        description: "Famous Neo-Gothic clock tower at the north end of Parliament.",
        address: "London SW1A 0AA",
        x: 43,
        y: 59,
        offlineTip: "Best photo angle is from across the Westminster Bridge, or exiting Westminster Tube station Exit 3 immediately."
      },
      {
        id: "l-poi-2",
        name: "British Museum",
        category: "landmark",
        description: "World-famous museum dedicated to human history, art and culture.",
        address: "Great Russell St, London WC1B 3DG",
        x: 48,
        y: 22,
        offlineTip: "General admission is 100% free! You do not need an active internet connection to buy tickets. Walk inside directly."
      },
      {
        id: "l-poi-3",
        name: "London Eye",
        category: "landmark",
        description: "Giant Ferris wheel on the South Bank of the River Thames.",
        address: "Riverside Building, County Hall, London SE1 7PB",
        x: 52,
        y: 56,
        offlineTip: "Pre-book tickets on public Wi-Fi before arriving to save £10+. Lines are longest between 12 PM and 3 PM."
      },
      {
        id: "l-poi-4",
        name: "St Thomas' Hospital A&E",
        category: "medical",
        description: "NHS emergency room situated directly opposite Big Ben.",
        address: "Westminster Bridge Rd, London SE1 7EH",
        x: 50,
        y: 65,
        phone: "+44 20 7188 7188",
        offlineTip: "Accident & Emergency (A&E) open 24/7. NHS emergency care is free at point of contact for acute issues. Dial 999 for ambulance."
      },
      {
        id: "l-poi-5",
        name: "Charing Cross Police Station",
        category: "police",
        description: "Central London Metropolitan police unit near Trafalgar Square.",
        address: "Trafalgar Square, London WC2N 4JP",
        x: 45,
        y: 41,
        phone: "+44 20 7240 1212",
        offlineTip: "Open 24 hours. Conveniently located near major tourist hubs if you need to report card theft or pocketpicking."
      },
      {
        id: "l-poi-6",
        name: "King's Cross St Pancras Tube",
        category: "transit",
        description: "Major tube and national rail junction. Home of Platform 9 3/4.",
        address: "Euston Rd, London N1 9AL",
        x: 50,
        y: 12,
        offlineTip: "Intersects 6 Underground lines. St Pancras next door runs the Eurostar to Paris/Brussels. Download tube map PDF on offline disk!"
      },
      {
        id: "l-poi-7",
        name: "Ye Olde Cheshire Cheese",
        category: "food",
        description: "One of London's oldest pubs, rebuilt in 1667 after the Great Fire.",
        address: "145 Fleet St, London EC4A 2BU",
        x: 75,
        y: 38,
        offlineTip: "Walk into the gloomy cellar vaults. Cell service is 0% inside, but the historical atmosphere of Charles Dickens is authentic."
      }
    ]
  }
];
