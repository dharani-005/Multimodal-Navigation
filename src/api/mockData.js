// Sample heritage & scenic destinations using the stable short IDs from the
// Heritage Route Planner brief (chen, mah, than, mad, ram, kan, ooty, kod),
// shaped to match the Django /api/v1 frontend contract.

export const MOCK_PLACES = [
  {
    id: 'chen',
    place_id: 'chen',
    name: 'Marina & Kapaleeshwarar Quarter',
    short_name: 'Chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    category: 'Heritage',
    rating: 4.6,
    review_count: 14820,
    lat: 13.0339,
    lng: 80.2699,
    photo_url:
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    accent: '#C25E2E',
    description:
      'A coastal cultural gateway linking Dravidian temple towers in Mylapore with colonial promenade architecture and early-morning filter coffee stalls along the Bay of Bengal.',
    hours: '05:30 AM – 12:30 PM, 04:00 PM – 09:00 PM',
    working_days: 'Open daily',
    best_time: '06:00 AM – 09:30 AM',
    best_months: 'bbooxxxxooob',
    time_needed_mins: 180,
    entry_fee: 'Free entry',
    keywords: ['chennai', 'mylapore', 'temple', 'beach', 'marina', 'coast', 'food', 'filter coffee'],
    highlights: [
      'Seven-tiered colorful Dravidian gopuram in Mylapore',
      'Sunrise stroll along Marina promenade',
      'Heritage brass shops and tiffin rooms around the tank',
    ],
    tips: [
      'Visit the temple tank before 8 AM for soft light and quieter courtyards.',
      'Traditional modest attire is expected inside inner sanctums; footwear counters sit by the east gate.',
      'Pair Mylapore with a sunset walk south toward Elliot’s Beach to skip peak Marina traffic.',
    ],
    nearby_ids: ['mah', 'than'],
  },
  {
    id: 'mah',
    place_id: 'mah',
    name: 'Mahabalipuram Shore Temples',
    short_name: 'Mahabalipuram',
    city: 'Chengalpattu',
    state: 'Tamil Nadu',
    category: 'UNESCO',
    rating: 4.8,
    review_count: 22410,
    lat: 12.6164,
    lng: 80.1993,
    photo_url:
      'https://images.unsplash.com/photo-1621682372775-533449e550ed?auto=format&fit=crop&w=1200&q=80',
    accent: '#B86A2E',
    description:
      'Seventh-century Pallava granite sanctuaries carved directly by the sea. Pancha Rathas, Arjuna’s Penance, and the wind-weathered Shore Temple form an open-air stone museum.',
    hours: '06:00 AM – 06:00 PM',
    working_days: 'Open daily',
    best_time: '06:30 AM – 09:00 AM or Golden Hour',
    best_months: 'bboxxxxooobb',
    time_needed_mins: 240,
    entry_fee: '₹40 (Indians) · ₹600 (Foreign nationals)',
    keywords: ['mahabalipuram', 'mamallapuram', 'unesco', 'shore temple', 'beach', 'stone', 'sculpture'],
    highlights: [
      'Monolithic Five Rathas carved from pink granite',
      'World’s largest open-air bas-relief (Descent of the Ganges)',
      'Krishna’s Butterball balancing boulder park',
    ],
    tips: [
      'Take the East Coast Road (ECR) early morning for smoother driving and coastal views.',
      'A single composite ticket covers both the Shore Temple and Pancha Rathas the same day.',
      'Carry sunglasses and water—granite courtyards radiate strong heat after 11 AM.',
    ],
    nearby_ids: ['chen', 'than'],
  },
  {
    id: 'than',
    place_id: 'than',
    name: 'Brihadeeswarar Big Temple',
    short_name: 'Thanjavur',
    city: 'Thanjavur',
    state: 'Tamil Nadu',
    category: 'UNESCO',
    rating: 4.9,
    review_count: 31290,
    lat: 10.7828,
    lng: 79.1318,
    photo_url:
      'https://images.unsplash.com/photo-1602643163983-ed0babc39797?auto=format&fit=crop&w=1200&q=80',
    accent: '#A94F27',
    description:
      'Commissioned by Raja Raja Chola I in 1010 CE, this sandstone titan rises 66 metres without mortar and anchors the fertile Kaveri delta’s bronze-casting and classical music traditions.',
    hours: '06:00 AM – 12:30 PM, 04:00 PM – 08:30 PM',
    working_days: 'Open daily',
    best_time: '04:30 PM – 06:30 PM (warm stone glow)',
    best_months: 'bboxxxxooobb',
    time_needed_mins: 150,
    entry_fee: 'Free entry',
    keywords: ['thanjavur', 'tanjore', 'chola', 'unesco', 'temple', 'architecture', 'history', 'art'],
    highlights: [
      'Massive 66m Vimana tower glowing ochre at sunset',
      'Monolithic Nandi bull pavilion opposite the main shrine',
      'Chola bronze gallery inside nearby Thanjavur Palace',
    ],
    tips: [
      'Late afternoon illumination makes the sandstone carvings dramatically legible.',
      'Stone floors get very hot between noon and 3:30 PM—pack cotton socks.',
      'Combine with Swamimalai bronze workshops 30 km away for a rich half-day loop.',
    ],
    nearby_ids: ['mad', 'ram', 'mah'],
  },
  {
    id: 'mad',
    place_id: 'mad',
    name: 'Meenakshi Amman Temple',
    short_name: 'Madurai',
    city: 'Madurai',
    state: 'Tamil Nadu',
    category: 'Heritage',
    rating: 4.8,
    review_count: 46800,
    lat: 9.9195,
    lng: 78.1193,
    photo_url:
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
    accent: '#C25E2E',
    description:
      'The beating heart of one of South Asia’s oldest continuously inhabited cities, famed for fourteen polychrome gopurams, the Thousand Pillar Hall, and vibrant night bazaars.',
    hours: '05:00 AM – 12:30 PM, 04:00 PM – 09:30 PM',
    working_days: 'Open daily',
    best_time: '05:30 AM – 08:00 AM or 08:30 PM night ceremony',
    best_months: 'bbooxxxooobb',
    time_needed_mins: 180,
    entry_fee: 'Free entry · Camera deposit required',
    keywords: ['madurai', 'meenakshi', 'temple', 'night market', 'food', 'jigarthanda', 'heritage'],
    highlights: [
      'Fourteen towering sculptural gateways in vivid pigment',
      'Golden Lotus Tank flanked by colonnaded walkways',
      'Late-evening Jigarthanda & street dosa trail near East Gate',
    ],
    tips: [
      'Phones and large bags are barred inside—leave them at your hotel or use the guarded lockers.',
      'Park near Thirumalai Nayakkar Palace and walk 10 minutes to bypass narrow temple lanes.',
      'The evening procession around 9 PM fills the corridors with nadaswaram music.',
    ],
    nearby_ids: ['than', 'ram', 'kod'],
  },
  {
    id: 'ram',
    place_id: 'ram',
    name: 'Rameswaram & Pamban Sea Bridge',
    short_name: 'Rameswaram',
    city: 'Rameswaram',
    state: 'Tamil Nadu',
    category: 'Coastal',
    rating: 4.7,
    review_count: 19650,
    lat: 9.2881,
    lng: 79.3174,
    photo_url:
      'https://images.unsplash.com/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=1200&q=80',
    accent: '#1F5A52',
    description:
      'Set on Pamban Island where turquoise currents meet white sandbars, Rameswaram pairs the longest carved temple corridor in India with the dramatic sea road to Dhanushkodi.',
    hours: '05:00 AM – 01:00 PM, 03:00 PM – 09:00 PM',
    working_days: 'Open daily',
    best_time: '06:00 AM sunrise at Dhanushkodi tip',
    best_months: 'bboxxxxooobb',
    time_needed_mins: 300,
    entry_fee: 'Free entry',
    keywords: ['rameswaram', 'pamban', 'dhanushkodi', 'bridge', 'island', 'beach', 'coastal', 'pilgrimage'],
    highlights: [
      '1.2 km painted pillared corridor inside Ramanathaswamy Temple',
      'Sweep of the sea across the Pamban Bridge crossing',
      'Land’s End sandbar road toward Dhanushkodi ruins',
    ],
    tips: [
      'Dhanushkodi access closes before sunset—head out right after lunch for golden coastal light.',
      'Keep dry clothes handy if visiting the 22 sacred temple wells (theerthams).',
      'Check sea wind advisories when planning morning boat rides or bridge photography.',
    ],
    nearby_ids: ['mad', 'kan', 'than'],
  },
  {
    id: 'kan',
    place_id: 'kan',
    name: 'Kanyakumari Triveni Cape',
    short_name: 'Kanyakumari',
    city: 'Kanyakumari',
    state: 'Tamil Nadu',
    category: 'Coastal',
    rating: 4.7,
    review_count: 25140,
    lat: 8.0883,
    lng: 77.5385,
    photo_url:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    accent: '#1F5A52',
    description:
      'India’s dramatic southern cape where the Arabian Sea, Bay of Bengal, and Indian Ocean converge beneath twin offshore monuments and famous pastel sunrises.',
    hours: '08:00 AM – 04:00 PM (ferry hours)',
    working_days: 'Open daily (weather permitting)',
    best_time: '05:45 AM sunrise & 05:50 PM sunset',
    best_months: 'bbooxxxooobb',
    time_needed_mins: 240,
    entry_fee: 'Ferry ₹75–₹300',
    keywords: ['kanyakumari', 'cape', 'sunrise', 'sunset', 'ocean', 'vivekananda', 'beach', 'ferry'],
    highlights: [
      'Offshore Vivekananda Rock Memorial by ferry',
      'Simultaneous moonrise & sunset views on full-moon evenings',
      'Padmanabhapuram wooden palace en route from the west',
    ],
    tips: [
      'Queue for the first ferry at 7:45 AM to avoid midday heat and long pier lines.',
      'Afternoon coastal winds can pause ferries briefly—confirm schedules at the jetty.',
      'Stay along the east promenade for unobstructed sunrise straight from your terrace.',
    ],
    nearby_ids: ['ram', 'mad'],
  },
  {
    id: 'ooty',
    place_id: 'ooty',
    name: 'Ooty Nilgiri Hills & Tea Estates',
    short_name: 'Ooty',
    city: 'Udhagamandalam',
    state: 'Tamil Nadu',
    category: 'Hills',
    rating: 4.6,
    review_count: 34120,
    lat: 11.4102,
    lng: 76.695,
    photo_url:
      'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=1200&q=80',
    accent: '#2D756B',
    description:
      'Mist-draped Nilgiri ridges rising past 2,200 metres, quilted with heritage tea gardens, botanical cedar lawns, eucalyptus hairpins, and the UNESCO Nilgiri Mountain Railway.',
    hours: '07:00 AM – 06:30 PM',
    working_days: 'Open daily',
    best_time: '08:00 AM – 11:30 AM before valley fog rolls in',
    best_months: 'oobbbooxxobb',
    time_needed_mins: 360,
    entry_fee: '₹50 (Botanical Garden)',
    keywords: ['ooty', 'nilgiris', 'hills', 'nature', 'waterfalls', 'tea', 'lake', 'train', 'mountain'],
    highlights: [
      'Pykara and Emerald Lake viewpoints wrapped in pine forest',
      'Doddabetta Peak panorama on crisp mornings',
      'UNESCO heritage toy train descent toward Coonoor',
    ],
    tips: [
      'Ascend via the 36-hairpin Kalhatti route only with an experienced hill driver; Kotagiri road is gentler.',
      'Book Nilgiri Mountain Railway seats a few days ahead during peak holiday weekends.',
      'Temperatures dip below 10°C after dusk even in summer—pack a light fleece.',
    ],
    nearby_ids: ['kod', 'mad'],
  },
  {
    id: 'kod',
    place_id: 'kod',
    name: 'Kodaikanal Cloud Forest & Lake',
    short_name: 'Kodaikanal',
    city: 'Kodaikanal',
    state: 'Tamil Nadu',
    category: 'Hills',
    rating: 4.7,
    review_count: 28940,
    lat: 10.2381,
    lng: 77.4892,
    photo_url:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    accent: '#2D756B',
    description:
      'Known as the Princess of Hill Stations, Kodaikanal perches along the Palani Hills with a star-shaped lake, shola cloud forests, granite Pillar Rocks, and crisp pine walks.',
    hours: '06:30 AM – 06:00 PM',
    working_days: 'Open daily',
    best_time: '07:00 AM – 10:30 AM (clearest valley views)',
    best_months: 'oobbbooxxobb',
    time_needed_mins: 330,
    entry_fee: 'Free lake loop · Nominal park fees',
    keywords: ['kodaikanal', 'hills', 'nature', 'waterfalls', 'lake', 'pine', 'forest', 'mist', 'trek'],
    highlights: [
      'Coaker’s Walk cliffside promenade above the plains',
      'Pillar Rocks shrouded in drifting cloud ribbons',
      'Cycling loop around the 5 km star-shaped lake',
    ],
    tips: [
      'Visit Pillar Rocks and Guna Caves early morning before afternoon mist obscures the cliff faces.',
      'Weekday mornings let you cycle the entire lake perimeter peacefully.',
      'Stock up on fuel in Batlagundu before starting the winding uphill ghat climb.',
    ],
    nearby_ids: ['mad', 'ooty'],
  },
];

export const PLACE_CATEGORIES = ['All', 'Heritage', 'UNESCO', 'Coastal', 'Hills'];

export const MONTH_LABELS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

export const MOCK_TRIPS_SEED = [
  {
    id: 'trip-chola-weekend',
    title: 'Chola Heritage & Coast Loop',
    destination: 'Thanjavur',
    start_date: '2027-01-16',
    duration_days: 2,
    budget: { amount: 6500, currency: 'INR' },
    interests: ['heritage', 'architecture', 'food'],
    transport_mode: 'DRIVE',
    created_at: '2026-12-18T10:20:00Z',
    notes: 'Focus on sunrise temple photography and local filter coffee stops.',
    summary:
      'A balanced 2-day driving circuit connecting the UNESCO Big Temple with Kaveri delta bronze craft towns and relaxed heritage dining.',
    days: [
      {
        day: 1,
        theme: 'Grand Chola Architecture & Evening Illumination',
        estimated_cost: 3400,
        items: [
          {
            time: '08:30 AM',
            title: 'Arrival & Filter Coffee Breakfast',
            type: 'food',
            place_id: 'than',
            description: 'Traditional tiffin stop near Old Bus Stand before exploring.',
          },
          {
            time: '10:00 AM',
            title: 'Thanjavur Maratha Palace & Bronze Gallery',
            type: 'place',
            place_id: 'than',
            description: 'Curated Chola bronzes and Saraswathi Mahal manuscript hall.',
          },
          {
            time: '04:30 PM',
            title: 'Brihadeeswarar Big Temple Sunset Walk',
            type: 'place',
            place_id: 'than',
            description: 'Golden-hour carvings, Nandi pavilion, and courtyard ambience.',
          },
        ],
      },
      {
        day: 2,
        theme: 'Artisan Villages & Delta Lunch',
        estimated_cost: 3100,
        items: [
          {
            time: '09:00 AM',
            title: 'Swamimalai Lost-Wax Bronze Workshop',
            type: 'place',
            place_id: 'than',
            description: 'Watch seventh-generation artisans cast temple sculpture.',
          },
          {
            time: '01:00 PM',
            title: 'Kaveri Banana-Leaf Meal',
            type: 'food',
            place_id: 'than',
            description: 'Slow-cooked regional sambar, kara kuzhambu, and payasam.',
          },
          {
            time: '03:30 PM',
            title: 'Departure Drive Toward Madurai / Chennai',
            type: 'route',
            place_id: 'mad',
            description: 'Smooth NH highway link with optional coffee halt at Trichy.',
          },
        ],
      },
    ],
  },
  {
    id: 'trip-ooty-mist',
    title: 'Nilgiri Tea & Waterfalls Escape',
    destination: 'Ooty',
    start_date: '2027-02-05',
    duration_days: 3,
    budget: { amount: 9500, currency: 'INR' },
    interests: ['nature', 'waterfalls', 'tea'],
    transport_mode: 'DRIVE',
    created_at: '2026-12-12T15:40:00Z',
    notes: 'Book toy train return segment in advance.',
    summary:
      'Cool mountain itinerary balancing eucalyptus viewpoints, lakeside picnics, and heritage tea tasting across Ooty and Coonoor.',
    days: [
      {
        day: 1,
        theme: 'Lakeside Arrival & Botanical Walk',
        estimated_cost: 3200,
        items: [
          {
            time: '10:30 AM',
            title: 'Government Botanical Garden Stroll',
            type: 'place',
            place_id: 'ooty',
            description: 'Terraced fern house, fossil tree, and pine canopy.',
          },
          {
            time: '01:00 PM',
            title: 'Hill Station Bakehouse Lunch',
            type: 'food',
            place_id: 'ooty',
            description: 'Warm soups, sourdough sandwiches, and Nilgiri black tea.',
          },
          {
            time: '04:00 PM',
            title: 'Ooty Boat House Sunset Loop',
            type: 'place',
            place_id: 'ooty',
            description: 'Calm lakeside walk before evening mist drops.',
          },
        ],
      },
      {
        day: 2,
        theme: 'Pykara Waterfalls & Pine Ridges',
        estimated_cost: 3300,
        items: [
          {
            time: '08:30 AM',
            title: 'Pykara Falls & Shola Forest Trail',
            type: 'place',
            place_id: 'ooty',
            description: 'Cascading river steps surrounded by dense evergreen hills.',
          },
          {
            time: '12:30 PM',
            title: 'Tea Factory Tasting Room',
            type: 'food',
            place_id: 'ooty',
            description: 'First-flush white and silver-tip estate samples.',
          },
        ],
      },
      {
        day: 3,
        theme: 'Coonoor Heritage Toy Train',
        estimated_cost: 3000,
        items: [
          {
            time: '09:15 AM',
            title: 'Nilgiri Mountain Railway Descent',
            type: 'route',
            place_id: 'ooty',
            description: 'Historic viaducts and valley panoramas down to Coonoor.',
          },
        ],
      },
    ],
  },
];

// Haversine distance helper (km)
export function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function buildMockRoutes(originPlace, destPlace, travelMode = 'DRIVE') {
  const straightKm = Math.max(
    18,
    haversineKm(originPlace.lat, originPlace.lng, destPlace.lat, destPlace.lng)
  );
  const modeSpeed =
    {
      DRIVE: 56,
      TRANSIT: 44,
      WALK: 4.8,
      BICYCLE: 16,
    }[travelMode] || 52;

  const baseDist = Math.round(straightKm * 1.24);
  const baseDur = Math.round((baseDist / modeSpeed) * 60);

  const mid = (t, curve = 0) => {
    const lat = originPlace.lat + (destPlace.lat - originPlace.lat) * t;
    const lng = originPlace.lng + (destPlace.lng - originPlace.lng) * t;
    const dx = destPlace.lng - originPlace.lng;
    const dy = destPlace.lat - originPlace.lat;
    return {
      lat: Number((lat - dx * curve).toFixed(4)),
      lng: Number((lng + dy * curve).toFixed(4)),
    };
  };

  // Pick a real intermediate place if one lies roughly between them
  const intermediate = MOCK_PLACES.find((p) => {
    if (p.id === originPlace.id || p.id === destPlace.id) return false;
    const d1 = haversineKm(originPlace.lat, originPlace.lng, p.lat, p.lng);
    const d2 = haversineKm(p.lat, p.lng, destPlace.lat, destPlace.lng);
    return d1 + d2 < straightKm * 1.38;
  });

  const makeStops = (totalDist, variant) => {
    const stops = [
      {
        type: 'place',
        name: originPlace.short_name || originPlace.name,
        subtitle: 'Departure point',
        kmFromStart: 0,
        lat: originPlace.lat,
        lng: originPlace.lng,
      },
      {
        type: 'food',
        name:
          variant === 'scenic'
            ? 'Highway Filter Coffee & Tiffin Verandah'
            : variant === 'heritage'
              ? 'Old Town Banana-Leaf Kitchen'
              : 'Junction Bakery & Refreshment Stop',
        subtitle: variant === 'scenic' ? 'Local favourite · 4.6 ★' : 'Quick stop · 4.5 ★',
        kmFromStart: Math.round(totalDist * 0.34),
      },
    ];
    if (intermediate && totalDist > 110) {
      stops.push({
        type: 'place',
        name: intermediate.short_name,
        subtitle: `${intermediate.category} detour · ${intermediate.rating} ★`,
        kmFromStart: Math.round(totalDist * 0.56),
        lat: intermediate.lat,
        lng: intermediate.lng,
      });
    }
    if (totalDist > 160) {
      stops.push({
        type: 'hotel',
        name:
          variant === 'scenic'
            ? 'Palms & Courtyard Heritage Inn'
            : 'Highway Orchid Rest Lodge',
        subtitle: 'Midway stay option · 4.4 ★',
        kmFromStart: Math.round(totalDist * 0.76),
      });
    }
    stops.push({
      type: 'place',
      name: destPlace.short_name || destPlace.name,
      subtitle: 'Destination',
      kmFromStart: totalDist,
      lat: destPlace.lat,
      lng: destPlace.lng,
    });
    return stops;
  };

  return [
    {
      id: `${originPlace.id}-${destPlace.id}-fastest`,
      label: travelMode === 'DRIVE' ? 'Fastest Highway' : 'Recommended Route',
      tag: 'Best match',
      summary:
        travelMode === 'DRIVE'
          ? 'Smooth national corridor with predictable rest stops'
          : 'Most direct connection with lowest wait time',
      travel_mode: travelMode,
      distance_km: baseDist,
      duration_mins: baseDur,
      tolls: travelMode === 'DRIVE' ? Math.max(0, Math.round(baseDist * 0.85)) : 0,
      polyline: [
        { lat: originPlace.lat, lng: originPlace.lng },
        mid(0.28, 0.04),
        mid(0.62, -0.02),
        { lat: destPlace.lat, lng: destPlace.lng },
      ],
      stops: makeStops(baseDist, 'fastest'),
      tips: [
        `Leave before 7:00 AM from ${originPlace.short_name} to clear city exit traffic cleanly.`,
        ...destPlace.tips.slice(0, 2),
      ],
    },
    {
      id: `${originPlace.id}-${destPlace.id}-scenic`,
      label: 'Scenic Backroads',
      tag: 'Most scenic',
      summary: intermediate
        ? `Curves via ${intermediate.short_name} with coffee estates & photo viewpoints`
        : 'Quieter state lanes passing villages and shaded avenues',
      travel_mode: travelMode,
      distance_km: Math.round(baseDist * 1.14),
      duration_mins: Math.round(baseDur * 1.2),
      tolls: 0,
      polyline: [
        { lat: originPlace.lat, lng: originPlace.lng },
        intermediate ? { lat: intermediate.lat, lng: intermediate.lng } : mid(0.42, 0.16),
        mid(0.76, 0.09),
        { lat: destPlace.lat, lng: destPlace.lng },
      ],
      stops: makeStops(Math.round(baseDist * 1.14), 'scenic'),
      tips: [
        'Best driven during daylight hours for coastal or ridge viewpoints along the backroad.',
        'Carry light cash for small tea stalls and rural produce stands.',
        destPlace.tips[0],
      ],
    },
    {
      id: `${originPlace.id}-${destPlace.id}-relaxed`,
      label: 'Heritage & Food Stop',
      tag: 'Relaxed pace',
      summary: 'Built for unhurried travellers with curated dining & stay breaks',
      travel_mode: travelMode,
      distance_km: Math.round(baseDist * 1.07),
      duration_mins: Math.round(baseDur * 1.28),
      tolls: travelMode === 'DRIVE' ? Math.max(0, Math.round(baseDist * 0.45)) : 0,
      polyline: [
        { lat: originPlace.lat, lng: originPlace.lng },
        mid(0.35, -0.14),
        mid(0.68, -0.09),
        { lat: destPlace.lat, lng: destPlace.lng },
      ],
      stops: makeStops(Math.round(baseDist * 1.07), 'heritage'),
      tips: [
        `Plan a 45-minute lunch break roughly ${Math.round(baseDist * 0.36)} km into the trip.`,
        destPlace.tips[1] || destPlace.tips[0],
        `Best time to arrive at ${destPlace.short_name}: ${destPlace.best_time}.`,
      ],
    },
  ];
}

export function buildMockItinerary(payload) {
  const destText = payload.destination?.trim() || 'Ooty';
  const match = MOCK_PLACES.find(
    (p) =>
      p.short_name.toLowerCase().includes(destText.toLowerCase()) ||
      p.name.toLowerCase().includes(destText.toLowerCase()) ||
      p.city.toLowerCase().includes(destText.toLowerCase())
  );
  const place = match || MOCK_PLACES[6];
  const daysCount = Math.max(1, Math.min(7, Number(payload.duration_days) || 2));
  const totalBudget = Number(payload.budget?.amount) || 5000;
  const currency = payload.budget?.currency || 'INR';
  const interests = payload.interests?.length ? payload.interests : ['heritage', 'food'];
  const perDay = Math.round(totalBudget / daysCount);

  const days = Array.from({ length: daysCount }, (_, idx) => {
    const d = idx + 1;
    const focus = interests[idx % interests.length];
    return {
      day: d,
      theme:
        d === 1
          ? `Arrival & Signature ${place.short_name} Landmarks`
          : `Slow Exploration: ${focus.charAt(0).toUpperCase() + focus.slice(1)} & Local Culture`,
      estimated_cost: perDay,
      items: [
        {
          time: '08:30 AM',
          title: d === 1 ? `Morning walk at ${place.name}` : `${focus.charAt(0).toUpperCase() + focus.slice(1)} trail & viewpoint`,
          type: 'place',
          place_id: place.id,
          description: place.highlights[idx % place.highlights.length],
        },
        {
          time: '01:00 PM',
          title: `Regional Lunch Spot in ${place.city}`,
          type: 'food',
          place_id: place.id,
          description: `Curated local dining matched to your ${currency} ${totalBudget.toLocaleString()} budget.`,
        },
        {
          time: '04:30 PM',
          title: d === daysCount ? 'Sunset wrap-up & scenic return prep' : 'Afternoon craft market & golden hour',
          type: 'place',
          place_id: place.id,
          description: place.tips[idx % place.tips.length],
        },
      ],
    };
  });

  return {
    id: `trip-${Date.now()}`,
    title: `${daysCount}-Day ${place.short_name} ${interests[0].charAt(0).toUpperCase() + interests[0].slice(1)} Plan`,
    destination: destText,
    start_date: payload.start_date || new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
    duration_days: daysCount,
    budget: { amount: totalBudget, currency },
    interests,
    transport_mode: payload.transport_mode || 'DRIVE',
    created_at: new Date().toISOString(),
    notes: 'Generated in preview mode (auto-saved locally until Django backend connects).',
    summary: `A paced ${daysCount}-day ${payload.transport_mode || 'DRIVE'} itinerary around ${place.short_name} focused on ${interests.join(', ')}.`,
    days,
  };
}
