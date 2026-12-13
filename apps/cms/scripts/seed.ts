import path from "node:path";
import { fileURLToPath } from "node:url";
import { getPayload } from "payload";
import config from "../payload.config";

const here = path.dirname(fileURLToPath(import.meta.url));
const publicAssets = path.resolve(here, "../../web/public/assets");
const payload = await getPayload({ config });
const mediaCache = new Map<string, string>();

async function media(file: string, alt: string) {
  if (mediaCache.has(file)) return mediaCache.get(file)!;
  const prior = await payload.find({
    collection: "media",
    where: { alt: { equals: alt } },
    limit: 1,
    overrideAccess: true,
  });
  const record =
    prior.docs[0] ||
    (await payload.create({
      collection: "media",
      data: { alt },
      filePath: path.join(publicAssets, file),
      overrideAccess: true,
    }));
  mediaCache.set(file, String(record.id));
  return String(record.id);
}

async function upsert(collection: any, key: string, value: string, data: any) {
  const existing = await payload.find({
    collection,
    where: { [key]: { equals: value } },
    limit: 1,
    overrideAccess: true,
  });
  if (existing.docs[0])
    return payload.update({
      collection,
      id: existing.docs[0].id,
      data,
      overrideAccess: true,
    });
  return payload.create({ collection, data, overrideAccess: true });
}

const servicesData = [
  [
    "private-jet-charter",
    "Private Jet Charter",
    "Aircraft options sourced to your route, passengers and preferences.",
    "jet-sunset.jpg",
  ],
  [
    "empty-legs",
    "Empty Leg Flights",
    "Explore changing repositioning opportunities across India and Europe.",
    "jet-terminal.jpg",
  ],
  [
    "air-ambulance",
    "Air Ambulance",
    "Medical transport enquiries coordinated with specialist providers.",
    "hero-jet.jpg",
  ],
  [
    "pet-travel",
    "Pet Travel",
    "Travel planning for journeys where your companion comes too.",
    "dog-travel.jpg",
  ],
  [
    "yacht-charter",
    "Yacht Charter",
    "Tailored yacht enquiries for coastal journeys and time away.",
    "yacht.jpg",
  ],
  [
    "ground-transportation",
    "Ground Transportation",
    "Chauffeur and airport transfer requests coordinated to your itinerary.",
    "car.jpg",
  ],
  [
    "vip-concierge",
    "VIP Concierge",
    "Hotels, dining and destination details thoughtfully arranged.",
    "hotel.jpg",
  ],
];

const services = [];
for (const [
  order,
  [slug, title, summary, imageFile],
] of servicesData.entries()) {
  const image = await media(imageFile, `${title} service photography`);
  services.push(
    await upsert("services", "slug", slug, {
      slug,
      title,
      summary,
      image,
      imageAlt: title,
      page: `/${slug}`,
      order,
      published: true,
    }),
  );
}

const aircraftData = [
  ["Light", "Citation CJ3+", "6–7", "2,040 nm", "Short regional trips"],
  ["Midsize", "Citation XLS+", "8–9", "2,100 nm", "Domestic routes"],
  [
    "Super Midsize",
    "Challenger 350",
    "8–10",
    "3,200 nm",
    "Regional international",
  ],
  ["Heavy", "Challenger 650", "10–12", "4,000 nm", "Longer journeys"],
  [
    "Ultra-Long-Range",
    "Gulfstream G650",
    "13–16",
    "7,000 nm",
    "Intercontinental travel",
  ],
];
const aircraft = [];
for (const [
  order,
  [category, model, passengers, range, typicalUse],
] of aircraftData.entries()) {
  aircraft.push(
    await upsert("aircraft", "model", model, {
      category,
      model,
      passengers,
      range,
      typicalUse,
      order,
      published: true,
    }),
  );
}

const hero = async (
  eyebrow: string,
  heading: string,
  body: string,
  file: string,
  label = "Make an enquiry",
  href = "/contact",
  showCharterForm = false,
) => ({
  blockType: "hero",
  eyebrow,
  heading,
  body,
  image: await media(file, `${heading} hero image`),
  imageAlt: heading,
  showCharterForm,
  primaryLabel: label,
  primaryHref: href,
});
const intro = async (
  eyebrow: string,
  heading: string,
  body: string,
  file: string,
  features: [string, string][] = [],
) => ({
  blockType: "intro",
  eyebrow,
  heading,
  body,
  image: await media(file, heading),
  imageAlt: heading,
  features: features.map(([title, body]) => ({ title, body })),
});
const cta = (
  heading: string,
  body: string,
  label = "Request a charter",
  service = "Private Jet Charter",
) => ({
  blockType: "cta",
  eyebrow: "Where time meets luxury",
  heading,
  body,
  primaryLabel: label,
  primaryHref: `/contact?service=${encodeURIComponent(service)}`,
});
const pages = [
  {
    slug: "home",
    title: "Your journey. Your aircraft. Your world.",
    description:
      "Private aviation and luxury travel solutions thoughtfully arranged around your needs.",
    layout: [
      await hero(
        "Where time meets luxury",
        "Your journey.\nYour aircraft.\nYour world.",
        "Exceptional private aviation and luxury travel solutions, thoughtfully arranged around your needs.",
        "hero-jet.jpg",
        "Explore our services",
        "#services",
        true,
      ),
      {
        ...(await intro(
          "A more considered journey",
          "One thoughtful point of contact, from take-off to arrival.",
          "The Private Wings brings private aviation, luxury travel and personalized concierge arrangements together through a network of service providers.",
          "cabin.jpg",
        )),
        body2:
          "From aircraft sourcing to the details around your stay, we help simplify complex journeys with considered options and personal attention.",
        caption: "Beyond private aviation.",
        linkLabel: "Discover our approach",
        linkHref: "/about",
      },
      {
        blockType: "services",
        eyebrow: "One relationship. Many ways to travel.",
        heading: "Considered around you.",
        items: services.map((x) => x.id),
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
        eyebrow: "Where we connect",
        heading: "Popular destinations, thoughtfully connected.",
        body: "Explore places our clients frequently travel. Every journey is sourced individually and depends on provider availability.",
        items: [
          {
            title: "India",
            locations: "Mumbai · Delhi · Chennai · Bengaluru · Hyderabad",
            image: await media("destinations/mumbai.jpg", "Mumbai skyline"),
          },
          {
            title: "Middle East",
            locations: "Dubai · Abu Dhabi · Doha",
            image: await media("destinations/dubai.jpg", "Dubai skyline"),
          },
          {
            title: "Europe",
            locations: "London · Paris · Geneva · Milan · Nice",
            image: await media("destinations/paris.jpg", "Paris city view"),
          },
        ],
      },
      {
        blockType: "emptyLegs",
        eyebrow: "Selected opportunities · India & Europe",
        heading: "Discover private aviation differently.",
        body: "Empty-leg routes and schedules change frequently. Examples shown on this preview are illustrative, not live inventory.",
        listingRegion: "India",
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
  {
    slug: "about",
    title: "About Us",
    description:
      "Meet The Private Wings, an independent private aviation and luxury travel advisory.",
    layout: [
      await hero(
        "Our point of view",
        "Exceptional journeys should feel effortless.",
        "The Private Wings was established with a simple philosophy: exceptional journeys should feel effortless.",
        "jet-sunset.jpg",
        "Discuss a journey",
        "/contact?service=Other%20Concierge%20Services",
      ),
      await intro(
        "The Private Wings",
        "A personal approach to complex travel",
        "We connect clients with suitable private aviation and luxury travel solutions through a carefully developed network of service providers. Our approach brings thoughtful sourcing, personalized attention and clear coordination to every enquiry.",
        "jet-sunset.jpg",
        [
          [
            "Thoughtful sourcing",
            "We explore options around the itinerary, passenger needs and preferences.",
          ],
          [
            "One conversation",
            "A dedicated enquiry can bring aviation and related travel arrangements together.",
          ],
          [
            "Independent advisory",
            "The Private Wings assists with sourcing and coordination; flights are delivered by third-party providers.",
          ],
          [
            "Considered service",
            "We aim to make each step feel clear, discreet and personal.",
          ],
        ],
      ),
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
      cta(
        "Let’s discuss your next journey.",
        "Share what you have in mind and we will help explore the arrangements.",
        "Discuss a journey",
        "Other Concierge Services",
      ),
    ],
  },
  {
    slug: "private-jet-charter",
    title: "Private Jet Charter",
    description:
      "Explore private aircraft charter options sourced around your route and requirements.",
    layout: [
      await hero(
        "Private aviation",
        "The aircraft should fit the journey.",
        "Share your itinerary and preferences. We can help explore private aircraft options for domestic and international travel.",
        "jet-terminal.jpg",
        "Request a charter",
      ),
      await intro(
        "The Private Wings",
        "A considered charter enquiry",
        "Every journey is different. Passenger count, route, timing, cabin preferences and baggage can all shape the aircraft options worth considering. The Private Wings sources charter options through relevant third-party providers; aircraft, final pricing and operating details require confirmation.",
        "jet-terminal.jpg",
        [
          [
            "Share your itinerary",
            "Departure, destination and dates help frame the request.",
          ],
          [
            "Tell us who is travelling",
            "Passenger count, baggage and any special requirements help refine options.",
          ],
          [
            "Explore aircraft categories",
            "Light through ultra-long-range aircraft can be considered when relevant.",
          ],
          [
            "Review confirmed proposals",
            "Availability, terms and operational delivery are confirmed by the provider.",
          ],
        ],
      ),
      {
        blockType: "aircraft",
        eyebrow: "Private aviation categories",
        heading: "The right aircraft for every journey.",
        body: "Explore representative aircraft by category and typical mission. Select a model to see indicative reference details.",
        items: aircraft.map((x) => x.id),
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
      cta(
        "Let’s discuss your next journey.",
        "Share what you have in mind and we will help explore the arrangements.",
      ),
    ],
  },
  {
    slug: "empty-legs",
    title: "Empty Leg Flights",
    description:
      "Explore changing repositioning opportunities in India and Europe.",
    layout: [
      await hero(
        "Selected opportunities · India & Europe",
        "Discover private aviation differently.",
        "Empty-leg flights are repositioning sectors that may be available when an aircraft travels to its next departure point. Routes and schedules can change; each opportunity requires confirmation.",
        "jet-terminal.jpg",
        "Explore current examples",
        "#listings",
      ),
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
  {
    slug: "contact",
    title: "Contact The Private Wings",
    description:
      "Tell The Private Wings about your private aviation or luxury travel requirements.",
    layout: [
      await hero(
        "A personal conversation",
        "Your next journey begins here.",
        "Tell us where you wish to go. We will help explore the arrangements for your journey.",
        "jet-apron.jpg",
      ),
      {
        blockType: "contactForm",
        eyebrow: "Make an enquiry",
        heading: "How can we help?",
        body: "Share a few details and the kind of support you are looking for.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Information",
    description:
      "Privacy information draft for The Private Wings website preview.",
    layout: [
      await hero(
        "Website information",
        "Privacy information",
        "Draft content for review before the website is published.",
        "jet-apron.jpg",
      ),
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
];

const servicePageCopy: Record<string, [string, string, string]> = {
  "air-ambulance": [
    "Medical transport, thoughtfully coordinated.",
    "A medical flight enquiry involves clinical, aviation and ground arrangements. We help connect the request with specialist providers.",
    "hero-jet.jpg",
  ],
  "pet-travel": [
    "A journey planned around every passenger.",
    "Tell us about your route and your pet. We can help explore suitable travel arrangements and the requirements to check.",
    "dog-travel.jpg",
  ],
  "yacht-charter": [
    "Time on the water, shaped around you.",
    "From a coastal escape to a multi-day itinerary, begin with the kind of journey you have in mind.",
    "yacht.jpg",
  ],
  "ground-transportation": [
    "A considered arrival at every stop.",
    "Coordinate airport transfers, chauffeur requirements and executive transport around your itinerary.",
    "car.jpg",
  ],
  "vip-concierge": [
    "The details that make a journey yours.",
    "Hotel, dining, catering and destination requests can be discussed alongside your travel plans.",
    "hotel.jpg",
  ],
};
for (const [slug, [title, body, file]] of Object.entries(servicePageCopy)) {
  const intros: Record<string, [string, string, [string, string][]]> = {
    "air-ambulance": [
      "The Private Wings",
      "A careful, provider-led process",
      [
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
    ],
    "pet-travel": [
      "The Private Wings",
      "Plan the details before departure",
      [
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
    ],
    "yacht-charter": [
      "The Private Wings",
      "A tailored yacht enquiry",
      [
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
    ],
    "ground-transportation": [
      "The Private Wings",
      "Ground arrangements, in context",
      [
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
    ],
    "vip-concierge": [
      "The Private Wings",
      "Travel beyond the flight",
      [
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
    ],
  };
  const introCopy: Record<string, string> = {
    "air-ambulance":
      "Air ambulance services may involve medical assessment, aircraft sourcing, care team arrangements, permits and ground transfers. Qualified medical and aviation providers determine medical fitness to fly, care level, aircraft suitability and operational feasibility. Share only information you are comfortable providing through an approved, secure channel.",
    "pet-travel":
      "Pet acceptance, documentation and destination rules vary by aircraft, operator, route and local authority. We can help identify questions and coordinate with relevant providers, while the final requirements and approvals must be confirmed for each itinerary.",
    "yacht-charter":
      "A yacht arrangement can be shaped around destination, dates, guest count, onboard preferences and the pace of your itinerary. The Private Wings can help explore options through relevant providers. Yacht availability, crew, itinerary and final terms require confirmation.",
    "ground-transportation":
      "Ground transport can be considered alongside a flight, hotel stay or event. Share your pickup and drop-off locations, schedule, passenger count and vehicle preferences. Service coverage and vehicle availability depend on the location and provider.",
    "vip-concierge":
      "Tell us what would make the journey feel complete. We can help explore hotel stays, dining, premium catering and destination experiences through relevant providers. Requests are subject to availability, local terms and provider confirmation.",
  };
  const serviceNames: Record<string, string> = {
    "air-ambulance": "Air Ambulance",
    "pet-travel": "Pet Travel",
    "yacht-charter": "Yacht Charter",
    "ground-transportation": "Ground Transportation",
    "vip-concierge": "Other Concierge Services",
  };
  const [eyebrow, heading, features] = intros[slug];
  const action =
    slug === "air-ambulance"
      ? "Make an air ambulance enquiry"
      : slug === "pet-travel"
        ? "Plan pet travel"
        : slug === "yacht-charter"
          ? "Enquire about a yacht"
          : slug === "ground-transportation"
            ? "Arrange ground transport"
            : "Discuss a concierge request";
  const serviceName = serviceNames[slug];
  const serviceHref = `/contact?service=${encodeURIComponent(serviceName)}`;
  pages.push({
    slug,
    title,
    description: body,
    layout: [
      await hero(
        slug === "air-ambulance"
          ? "Specialist coordination"
          : slug === "pet-travel"
            ? "Travel together"
            : slug === "yacht-charter"
              ? "By sea"
              : slug === "ground-transportation"
                ? "On the ground"
                : "Personal details",
        title,
        body,
        file,
        action,
        serviceHref,
      ),
      await intro(eyebrow, heading, introCopy[slug], file, features),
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
      cta(
        "Let’s discuss your next journey.",
        "Share what you have in mind and we will help explore the arrangements.",
        action,
        serviceName,
      ),
    ],
  });
}

for (const page of pages)
  await upsert("pages", "slug", page.slug, { ...page, _status: "published" });

const mockRoutes = [
  [
    "India",
    "Mumbai",
    "Bengaluru",
    "BOM",
    "BLR",
    "2027-01-18T10:20:00.000Z",
    "Citation XLS+",
    8,
    "₹ 8,40,000",
  ],
  [
    "India",
    "Delhi",
    "Hyderabad",
    "DEL",
    "HYD",
    "2027-01-22T14:10:00.000Z",
    "Challenger 350",
    9,
    "₹ 12,75,000",
  ],
  [
    "India",
    "Chennai",
    "Mumbai",
    "MAA",
    "BOM",
    "2027-01-29T08:45:00.000Z",
    "Citation CJ3+",
    6,
    "₹ 6,90,000",
  ],
  [
    "Europe",
    "Paris",
    "Geneva",
    "LFPB",
    "LSGG",
    "2027-01-20T11:30:00.000Z",
    "Embraer Praetor 600",
    9,
    "EUR 13,400",
  ],
  [
    "Europe",
    "London",
    "Nice",
    "EGGW",
    "LFMN",
    "2027-01-24T09:15:00.000Z",
    "Challenger 650",
    12,
    "GBP 18,200",
  ],
];
for (const [
  region,
  from,
  to,
  fromCode,
  toCode,
  departureDate,
  aircraftName,
  passengers,
  indicativePrice,
] of mockRoutes) {
  await upsert("empty-legs", "routeLabel", `${from} → ${to}`, {
    routeLabel: `${from} → ${to}`,
    region,
    from,
    to,
    fromCode,
    toCode,
    departureDate,
    aircraft: aircraftName,
    passengers,
    indicativePrice,
    status: "draft",
    isIllustrative: true,
  });
}

await payload.updateGlobal({
  slug: "site-settings",
  data: {
    tagline: "Where time meets luxury.",
    footerNote:
      "Independent advisory. All arrangements subject to provider confirmation.",
    navigation: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Private Jet Charter", href: "/private-jet-charter" },
      { label: "Empty Legs", href: "/empty-legs" },
      { label: "Contact", href: "/contact" },
    ],
  },
  overrideAccess: true,
});

console.log(
  `Seed complete: ${pages.length} pages, ${services.length} services, ${aircraft.length} aircraft examples, ${mockRoutes.length} draft mock routes.`,
);
process.exit(0);
