export const image = (name) => `/assets/${name}`;

export const demoPages = {
  home: {
    title: "Your journey. Your aircraft. Your world.",
    description:
      "Exceptional private aviation and luxury travel solutions, thoughtfully arranged around your needs.",
    layout: [
      {
        blockType: "hero",
        eyebrow: "Where time meets luxury",
        heading: "Your journey.\nYour aircraft.\nYour world.",
        body: "Exceptional private aviation and luxury travel solutions, thoughtfully arranged around your needs.",
        image: image("hero-jet.jpg"),
        primaryLabel: "Explore our services",
        primaryHref: "#services",
        showCharterForm: true,
      },
      {
        blockType: "intro",
        eyebrow: "A more considered journey",
        heading: "One thoughtful point of contact, from take-off to arrival.",
        body: "The Private Wings brings private aviation, luxury travel and personalized concierge arrangements together through a network of service providers.",
        body2:
          "From aircraft sourcing to the details around your stay, we help simplify complex journeys with considered options and personal attention.",
        caption: "Beyond private aviation.",
        image: image("cabin.jpg"),
        linkLabel: "Discover our approach",
        linkHref: "/about",
      },
      {
        blockType: "services",
        eyebrow: "One relationship. Many ways to travel.",
        heading: "Considered around you.",
        serviceIds: [
          "private-jet-charter",
          "empty-legs",
          "air-ambulance",
          "pet-travel",
          "yacht-charter",
          "ground-transportation",
          "vip-concierge",
        ],
      },
      {
        blockType: "steps",
        variant: "home",
        eyebrow: "A clear way forward",
        heading: "From first conversation to journey.",
        body: "A considered enquiry process keeps your requirements at the centre while the details are explored with relevant providers.",
        items: [
          {
            title: "Share your plans",
            body: "Route, dates, passengers and preferences begin the conversation.",
          },
          {
            title: "Explore options",
            body: "An advisor reviews the request and explores suitable arrangements.",
          },
          {
            title: "Review proposals",
            body: "Compare available options and clarify the details that matter.",
          },
          {
            title: "Confirm with providers",
            body: "Final availability, terms and operational delivery are confirmed by providers.",
          },
          {
            title: "Coordinate the details",
            body: "We help bring the journey arrangements together.",
          },
        ],
      },
      {
        blockType: "categories",
        eyebrow: "Aircraft guide",
        heading: "The right aircraft for the mission.",
        body: "Explore aircraft categories and representative models. Figures are indicative only and vary by configuration, payload, routing and conditions.",
        note: "Representative examples include Citation CJ3+, Citation XLS+, Challenger 350, Challenger 650 and Gulfstream G650. Model availability and specifications must be confirmed for each enquiry.",
        items: [
          {
            category: "Regional",
            title: "Light Jets",
            body: "Short sectors and smaller groups.",
          },
          {
            category: "Flexible",
            title: "Midsize",
            body: "Comfort across domestic routes.",
          },
          {
            category: "Versatile",
            title: "Super Midsize",
            body: "Regional international travel.",
          },
          {
            category: "Long range",
            title: "Heavy Jets",
            body: "Longer journeys and larger cabins.",
          },
          {
            category: "Intercontinental",
            title: "Ultra-Long-Range",
            body: "Long-haul missions, subject to aircraft.",
          },
        ],
      },
      {
        blockType: "destinations",
        eyebrow: "A world of destinations",
        heading: "Journeys across regions.",
        body: "Popular places across our key markets, with each itinerary considered around your route, timing and preferences.",
        items: [
          {
            title: "India",
            image: image("destinations/mumbai.jpg"),
            locations: "Chennai · Mumbai · Delhi · Bengaluru · Hyderabad",
          },
          {
            title: "Middle East",
            image: image("destinations/dubai.jpg"),
            locations: "Dubai · Abu Dhabi · Doha",
          },
          {
            title: "Europe",
            image: image("destinations/paris.jpg"),
            locations: "London · Paris · Geneva · Milan · Nice",
          },
        ],
      },
      {
        blockType: "emptyLegs",
        eyebrow: "Changing opportunities",
        heading: "A different way to find your next flight.",
        body: "Explore illustrative opportunities by market. Empty-leg schedules change and require confirmation.",
        listingRegion: "India",
        variant: "home",
      },
      {
        blockType: "cta",
        eyebrow: "Your next journey begins here",
        heading: "Tell us where you wish to go.",
        body: "We will help explore the arrangements for your journey.",
        primaryLabel: "Request a charter",
        primaryHref: "/contact?service=Private%20Jet%20Charter",
        secondaryLabel: "Contact our team",
        secondaryHref: "/contact",
      },
    ],
  },
  about: {
    title: "About Us",
    description:
      "Meet The Private Wings, an independent private aviation and luxury travel advisory.",
    layout: [
      {
        blockType: "hero",
        eyebrow: "Our point of view",
        heading: "Exceptional journeys should feel effortless.",
        body: "The Private Wings was established with a simple philosophy: exceptional journeys should feel effortless.",
        image: image("jet-sunset.jpg"),
        primaryLabel: "Discuss a journey",
        primaryHref: "/contact?service=Other%20Concierge%20Services",
      },
      {
        blockType: "intro",
        eyebrow: "The Private Wings",
        heading: "A personal approach to complex travel",
        body: "We connect clients with suitable private aviation and luxury travel solutions through a carefully developed network of service providers. Our approach brings thoughtful sourcing, personalized attention and clear coordination to every enquiry.",
        image: image("jet-sunset.jpg"),
        features: [
          {
            title: "Thoughtful sourcing",
            body: "We explore options around the itinerary, passenger needs and preferences.",
          },
          {
            title: "One conversation",
            body: "A dedicated enquiry can bring aviation and related travel arrangements together.",
          },
          {
            title: "Independent advisory",
            body: "The Private Wings assists with sourcing and coordination; flights are delivered by third-party providers.",
          },
          {
            title: "Considered service",
            body: "We aim to make each step feel clear, discreet and personal.",
          },
        ],
      },
      {
        blockType: "steps",
        eyebrow: "How we can help",
        heading: "A clear next step.",
        items: [
          {
            title: "Share the request",
            body: "Tell us the details that matter to you, including route, timing and preferences.",
          },
          {
            title: "Explore suitable options",
            body: "We can help source possibilities through relevant third-party providers.",
          },
          {
            title: "Confirm the details",
            body: "Availability, final terms and delivery are confirmed by the provider.",
          },
        ],
      },
      {
        blockType: "cta",
        eyebrow: "Where time meets luxury",
        heading: "Let’s discuss your next journey.",
        body: "Share what you have in mind and we will help explore the arrangements.",
        primaryLabel: "Discuss a journey",
        primaryHref: "/contact?service=Other%20Concierge%20Services",
      },
    ],
  },
  "private-jet-charter": {
    title: "Private Jet Charter",
    description:
      "Aircraft options sourced to your route, passengers and preferences.",
    layout: [
      {
        blockType: "hero",
        eyebrow: "Private aviation",
        heading: "The right aircraft for your journey.",
        body: "Private aircraft charter options sourced around your itinerary, passenger requirements and preferences.",
        image: image("jet-sunset.jpg"),
        primaryLabel: "Request a charter",
        primaryHref: "/contact",
      },
      {
        blockType: "aircraft",
        eyebrow: "Representative categories",
        heading: "Explore aircraft by mission.",
        items: [
          {
            model: "Citation CJ3+",
            category: "Light",
            passengers: "6–7",
            range: "2,040 nm",
            typicalUse: "Short regional trips",
          },
          {
            model: "Citation XLS+",
            category: "Midsize",
            passengers: "8–9",
            range: "2,100 nm",
            typicalUse: "Domestic routes",
          },
          {
            model: "Challenger 350",
            category: "Super Midsize",
            passengers: "8–10",
            range: "3,200 nm",
            typicalUse: "Regional international",
          },
          {
            model: "Challenger 650",
            category: "Heavy",
            passengers: "10–12",
            range: "4,000 nm",
            typicalUse: "Longer journeys",
          },
          {
            model: "Gulfstream G650",
            category: "Ultra-Long-Range",
            passengers: "13–16",
            range: "7,000 nm",
            typicalUse: "Intercontinental travel",
          },
        ],
      },
      {
        blockType: "cta",
        heading: "Find your aircraft.",
        body: "Tell us about your route and we will source suitable options.",
        primaryLabel: "Request a charter",
        primaryHref: "/contact",
      },
    ],
  },
  "empty-legs": {
    title: "Empty Leg Flights",
    description:
      "Explore changing repositioning opportunities in India and Europe.",
    layout: [
      {
        blockType: "hero",
        eyebrow: "Selected opportunities · India & Europe",
        heading: "Discover private aviation differently.",
        body: "Empty-leg flights are repositioning sectors that may be available when an aircraft travels to its next departure point. Routes and schedules can change; each opportunity requires confirmation.",
        image: image("jet-terminal.jpg"),
        primaryLabel: "Explore current examples",
        primaryHref: "#listings",
      },
      {
        blockType: "emptyLegs",
        eyebrow: "Illustrative opportunities",
        heading: "Empty leg opportunities",
        body: "These examples are mock data, not live opportunities or bookable inventory.",
        listingRegion: "India",
        variant: "full",
      },
      {
        blockType: "steps",
        variant: "empty-legs",
        eyebrow: "How empty legs work",
        heading: "A flight already repositioning.",
        body: "An empty leg may arise when an aircraft is scheduled to reposition without passengers, for example between two charter missions or while returning to base.",
        items: [
          {
            title: "Flexible plans help",
            body: "Routes and departure times are set around the aircraft’s operational schedule.",
          },
          {
            title: "Every route is different",
            body: "An opportunity may suit part of your itinerary, subject to timing and destination.",
          },
          {
            title: "Availability can change",
            body: "Aircraft schedules can change or a sector may be booked at any time.",
          },
          {
            title: "Ask about your route",
            body: "If an example does not fit, share your preferred route and dates with our team.",
          },
        ],
      },
      {
        blockType: "cta",
        eyebrow: "A route in mind?",
        heading: "Tell us where you wish to go.",
        body: "We will help explore the arrangements for your journey.",
        primaryLabel: "Enquire about empty legs",
        primaryHref: "/contact?service=Empty%20Leg",
      },
    ],
  },
  "air-ambulance": servicePage(
    "Air Ambulance",
    "Specialist medical transport enquiries coordinated with qualified providers.",
    "hero-jet.jpg",
  ),
  "pet-travel": servicePage(
    "Pet Travel",
    "Travel planning for journeys where your companion comes too.",
    "dog-travel.jpg",
  ),
  "yacht-charter": servicePage(
    "Luxury Yacht Charter",
    "Tailored yacht enquiries for coastal journeys and time away.",
    "yacht.jpg",
  ),
  "ground-transportation": servicePage(
    "Luxury Ground Transportation",
    "Chauffeur and airport transfer requests, coordinated to your itinerary.",
    "car.jpg",
  ),
  "vip-concierge": servicePage(
    "VIP Concierge",
    "Hotels, dining and destination details thoughtfully arranged.",
    "hotel.jpg",
  ),
  contact: {
    title: "Contact The Private Wings",
    description:
      "Tell The Private Wings about your private aviation or luxury travel requirements.",
    layout: [
      {
        blockType: "hero",
        eyebrow: "A personal conversation",
        heading: "Your next journey begins here.",
        body: "Tell us where you wish to go. We will help explore the arrangements for your journey.",
        image: image("jet-apron.jpg"),
      },
      {
        blockType: "contactForm",
        eyebrow: "Make an enquiry",
        heading: "How can we help?",
        body: "Share a few details and the kind of support you are looking for.",
      },
    ],
  },
  privacy: {
    title: "Privacy Information",
    description:
      "Privacy information draft for The Private Wings website preview.",
    layout: [
      {
        blockType: "hero",
        eyebrow: "Website information",
        heading: "Privacy information",
        body: "Draft content for review before the website is published.",
        image: image("jet-apron.jpg"),
      },
      {
        blockType: "privacyContent",
        banner:
          "This page is a placeholder for the company’s approved privacy notice. It is not legal advice and does not describe a configured data system.",
        sections: [
          {
            heading: "Enquiries and personal information",
            body: "The final privacy notice should identify the legal entity responsible for personal data, the purposes and lawful basis for processing, recipients and service providers, retention periods, individual rights, contact details for privacy requests, and any international data transfers that apply.",
          },
          {
            heading: "Cookies and analytics",
            body: "No analytics identifiers, cookie consent platform or enquiry storage service are configured in this static preview. Add accurate disclosures and consent controls if these technologies are enabled.",
          },
          {
            heading: "Before publishing",
            body: "Replace this draft with a reviewed notice that reflects the actual form endpoint, CRM or email provider, analytics settings and data retention process.",
          },
        ],
      },
    ],
  },
};

const charterDemo = demoPages["private-jet-charter"];
charterDemo.layout[0] = {
  blockType: "hero",
  eyebrow: "Private aviation",
  heading: "The aircraft should fit the journey.",
  body: "Share your itinerary and preferences. We can help explore private aircraft options for domestic and international travel.",
  image: image("jet-terminal.jpg"),
  primaryLabel: "Request a charter",
  primaryHref: "/contact?service=Private%20Jet%20Charter",
};
charterDemo.layout.splice(1, 0, {
  blockType: "intro",
  eyebrow: "The Private Wings",
  heading: "A considered charter enquiry",
  body: "Every journey is different. Passenger count, route, timing, cabin preferences and baggage can all shape the aircraft options worth considering. The Private Wings sources charter options through relevant third-party providers; aircraft, final pricing and operating details require confirmation.",
  image: image("jet-terminal.jpg"),
  features: [
    {
      title: "Share your itinerary",
      body: "Departure, destination and dates help frame the request.",
    },
    {
      title: "Tell us who is travelling",
      body: "Passenger count, baggage and any special requirements help refine options.",
    },
    {
      title: "Explore aircraft categories",
      body: "Light through ultra-long-range aircraft can be considered when relevant.",
    },
    {
      title: "Review confirmed proposals",
      body: "Availability, terms and operational delivery are confirmed by the provider.",
    },
  ],
});
Object.assign(charterDemo.layout[2], {
  eyebrow: "Private aviation categories",
  heading: "The right aircraft for every journey.",
  body: "Explore representative aircraft by category and typical mission. Select a model to see indicative reference details.",
});
charterDemo.layout.splice(3, 0, {
  blockType: "steps",
  eyebrow: "How we can help",
  heading: "A clear next step.",
  items: [
    {
      title: "Share the request",
      body: "Tell us the details that matter to you, including route, timing and preferences.",
    },
    {
      title: "Explore suitable options",
      body: "We can help source possibilities through relevant third-party providers.",
    },
    {
      title: "Confirm the details",
      body: "Availability, final terms and delivery are confirmed by the provider.",
    },
  ],
});
charterDemo.layout[4] = {
  blockType: "cta",
  eyebrow: "Where time meets luxury",
  heading: "Let’s discuss your next journey.",
  body: "Share what you have in mind and we will help explore the arrangements.",
  primaryLabel: "Request a charter",
  primaryHref: "/contact?service=Private%20Jet%20Charter",
};

function servicePage(title, body, photo) {
  const pages = {
    "Air Ambulance": {
      title: "Medical transport, thoughtfully coordinated.",
      eyebrow: "Specialist coordination",
      body: "A medical flight enquiry involves clinical, aviation and ground arrangements. We help connect the request with specialist providers.",
      photo: "hero-jet.jpg",
      action: "Make an air ambulance enquiry",
      service: "Air Ambulance",
      heading: "A careful, provider-led process",
      copy: "Air ambulance services may involve medical assessment, aircraft sourcing, care team arrangements, permits and ground transfers. Qualified medical and aviation providers determine medical fitness to fly, care level, aircraft suitability and operational feasibility. Share only information you are comfortable providing through an approved, secure channel.",
      features: [
        [
          "Initial details",
          "Route, timing, patient mobility and treating provider details can help frame an enquiry.",
        ],
        [
          "Clinical assessment",
          "Qualified medical providers assess fitness to fly and the appropriate level of care.",
        ],
        [
          "Flight and ground planning",
          "Aircraft, medical crew, permits and ground transport depend on specialist assessment.",
        ],
        [
          "Confirmation",
          "All medical and operational details must be confirmed by the relevant providers.",
        ],
      ],
    },
    "Pet Travel": {
      title: "A journey planned around every passenger.",
      eyebrow: "Travel together",
      body: "Tell us about your route and your pet. We can help explore suitable travel arrangements and the requirements to check.",
      photo: "dog-travel.jpg",
      action: "Plan pet travel",
      service: "Pet Travel",
      heading: "Plan the details before departure",
      copy: "Pet acceptance, documentation and destination rules vary by aircraft, operator, route and local authority. We can help identify questions and coordinate with relevant providers, while the final requirements and approvals must be confirmed for each itinerary.",
      features: [
        [
          "Route and timing",
          "Share the origin, destination and preferred travel dates.",
        ],
        [
          "Pet details",
          "Species, breed, size and carrier needs can affect available arrangements.",
        ],
        [
          "Documentation",
          "Entry, vaccination and travel requirements vary by destination.",
        ],
        [
          "Provider confirmation",
          "Pet acceptance and final arrangements require confirmation.",
        ],
      ],
    },
    "Luxury Yacht Charter": {
      title: "Time on the water, shaped around you.",
      eyebrow: "By sea",
      body: "From a coastal escape to a multi-day itinerary, begin with the kind of journey you have in mind.",
      photo: "yacht.jpg",
      action: "Enquire about a yacht",
      service: "Yacht Charter",
      heading: "A tailored yacht enquiry",
      copy: "A yacht arrangement can be shaped around destination, dates, guest count, onboard preferences and the pace of your itinerary. The Private Wings can help explore options through relevant providers. Yacht availability, crew, itinerary and final terms require confirmation.",
      features: [
        [
          "Choose a destination",
          "Share the coast, region or experience you would like to explore.",
        ],
        [
          "Set the pace",
          "Day charter, a short escape or a longer itinerary can be discussed.",
        ],
        [
          "Share guest preferences",
          "Group size, onboard needs and accessibility help guide the enquiry.",
        ],
        [
          "Confirm through providers",
          "Vessel, crew, itinerary and terms depend on provider confirmation.",
        ],
      ],
    },
    "Luxury Ground Transportation": {
      title: "A considered arrival at every stop.",
      eyebrow: "On the ground",
      body: "Coordinate airport transfers, chauffeur requirements and executive transport around your itinerary.",
      photo: "car.jpg",
      action: "Arrange ground transport",
      service: "Ground Transportation",
      heading: "Ground arrangements, in context",
      copy: "Ground transport can be considered alongside a flight, hotel stay or event. Share your pickup and drop-off locations, schedule, passenger count and vehicle preferences. Service coverage and vehicle availability depend on the location and provider.",
      features: [
        [
          "Airport transfers",
          "Pickup and drop-off details can be coordinated around your itinerary.",
        ],
        [
          "Executive transport",
          "Share the vehicle type and schedule you prefer.",
        ],
        [
          "Multi-stop journeys",
          "Outline stops, waiting time and any timing considerations.",
        ],
        [
          "Local confirmation",
          "Vehicle availability, service area and terms require confirmation.",
        ],
      ],
    },
    "VIP Concierge": {
      title: "The details that make a journey yours.",
      eyebrow: "Personal details",
      body: "Hotel, dining, catering and destination requests can be discussed alongside your travel plans.",
      photo: "hotel.jpg",
      action: "Discuss a concierge request",
      service: "Other Concierge Services",
      heading: "Travel beyond the flight",
      copy: "Tell us what would make the journey feel complete. We can help explore hotel stays, dining, premium catering and destination experiences through relevant providers. Requests are subject to availability, local terms and provider confirmation.",
      features: [
        [
          "Hotel arrangements",
          "Share destination, dates and the kind of stay you prefer.",
        ],
        [
          "Dining and catering",
          "Discuss meal preferences, timing and service requirements.",
        ],
        [
          "Destination experiences",
          "Tell us about interests, occasions and preferred pace.",
        ],
        [
          "Personal assistance",
          "Requests are explored individually and confirmed with providers.",
        ],
      ],
    },
  };
  const data = pages[title] || {
    title,
    eyebrow: "Personalized travel solutions",
    body,
    photo,
    action: "Make an enquiry",
    service: "Other Concierge Services",
    heading: "A considered approach to your plans",
    copy: body,
    features: [],
  };
  const steps = [
    {
      title: "Share the request",
      body: "Tell us the details that matter to you, including route, timing and preferences.",
    },
    {
      title: "Explore suitable options",
      body: "We can help source possibilities through relevant third-party providers.",
    },
    {
      title: "Confirm the details",
      body: "Availability, final terms and delivery are confirmed by the provider.",
    },
  ];
  return {
    title: data.title,
    description: data.body,
    layout: [
      {
        blockType: "hero",
        eyebrow: data.eyebrow,
        heading: data.title,
        body: data.body,
        image: image(data.photo),
        primaryLabel: data.action,
        primaryHref: `/contact?service=${encodeURIComponent(data.service)}`,
      },
      {
        blockType: "intro",
        eyebrow: "The Private Wings",
        heading: data.heading,
        body: data.copy,
        image: image(data.photo),
        features: data.features.map(([title, body]) => ({ title, body })),
      },
      {
        blockType: "steps",
        eyebrow: "How we can help",
        heading: "A clear next step.",
        items: steps,
      },
      {
        blockType: "cta",
        eyebrow: "Where time meets luxury",
        heading: "Let’s discuss your next journey.",
        body: "Share what you have in mind and we will help explore the arrangements.",
        primaryLabel: data.action,
        primaryHref: `/contact?service=${encodeURIComponent(data.service)}`,
      },
    ],
  };
}

export const serviceCards = [
  {
    slug: "private-jet-charter",
    title: "Private Jet Charter",
    body: "Aircraft options sourced to your route, passengers and preferences.",
    image: image("jet-sunset.jpg"),
  },
  {
    slug: "empty-legs",
    title: "Empty Leg Flights",
    body: "Explore changing repositioning opportunities across two markets.",
    image: image("jet-terminal.jpg"),
  },
  {
    slug: "air-ambulance",
    title: "Air Ambulance",
    body: "Medical transport enquiries coordinated with specialist providers.",
    image: image("hero-jet.jpg"),
  },
  {
    slug: "pet-travel",
    title: "Pet Travel",
    body: "Travel planning for journeys where your companion comes too.",
    image: image("dog-travel.jpg"),
  },
  {
    slug: "yacht-charter",
    title: "Yacht Charter",
    body: "Tailored yacht enquiries for coastal journeys and time away.",
    image: image("yacht.jpg"),
  },
  {
    slug: "ground-transportation",
    title: "Ground Transportation",
    body: "Chauffeur and airport transfer requests coordinated to your itinerary.",
    image: image("car.jpg"),
  },
  {
    slug: "vip-concierge",
    title: "VIP Concierge",
    body: "Hotels, dining and destination details thoughtfully arranged.",
    image: image("hotel.jpg"),
  },
];

export const demoEmptyLegs = [
  {
    region: "India",
    from: "Mumbai",
    to: "Bengaluru",
    fromCode: "BOM",
    toCode: "BLR",
    date: "18 Jan 2027",
    time: "10:20",
    aircraft: "Citation XLS+",
    passengers: 8,
    price: "₹ 8,40,000",
    image: image("jet-sunset.jpg"),
  },
  {
    region: "India",
    from: "Delhi",
    to: "Hyderabad",
    fromCode: "DEL",
    toCode: "HYD",
    date: "22 Jan 2027",
    time: "14:10",
    aircraft: "Challenger 350",
    passengers: 9,
    price: "₹ 12,75,000",
    image: image("jet-terminal.jpg"),
  },
  {
    region: "India",
    from: "Chennai",
    to: "Mumbai",
    fromCode: "MAA",
    toCode: "BOM",
    date: "29 Jan 2027",
    time: "08:45",
    aircraft: "Citation CJ3+",
    passengers: 6,
    price: "₹ 6,90,000",
    image: image("hero-jet.jpg"),
  },
  {
    region: "Europe",
    from: "Paris",
    to: "Geneva",
    fromCode: "LFPB",
    toCode: "LSGG",
    date: "20 Jan 2027",
    time: "11:30",
    aircraft: "Embraer Praetor 600",
    passengers: 9,
    price: "EUR 13,400",
    image: image("jet-clouds.jpg"),
  },
  {
    region: "Europe",
    from: "London",
    to: "Nice",
    fromCode: "EGGW",
    toCode: "LFMN",
    date: "24 Jan 2027",
    time: "09:15",
    aircraft: "Challenger 650",
    passengers: 12,
    price: "GBP 18,200",
    image: image("jet-apron.jpg"),
  },
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/private-jet-charter" },
  { label: "Empty legs", href: "/empty-legs" },
  { label: "Contact", href: "/contact" },
];
