<script setup>
import { computed, inject, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { demoEmptyLegs, image, serviceCards } from "../content";
import CharterForm from "./CharterForm.vue";
import EnquiryForm from "./EnquiryForm.vue";

const props = defineProps({ blocks: { type: Array, default: () => [] } });
const openCharterForm = inject("openCharterForm", () => {});
const legs = ref([]);
const region = ref("India");
const query = ref("");
const dateFilter = ref("");
const aircraftFilter = ref("");
const activeDestinationRegion = ref("India");
const featuredAircraftIndex = ref(0);
const selectedLeg = ref(null);
const loadingLegs = ref(false);
const legDialog = ref(null);
const isDemoListingsPreview = computed(
  () => import.meta.env.DEV && legs.value.length === 0,
);
const destinationPhoto = {
  chennai: "destinations/chennai.jpg",
  mumbai: "destinations/mumbai.jpg",
  delhi: "destinations/delhi.jpg",
  bengaluru: "destinations/bengaluru.jpg",
  hyderabad: "destinations/hyderabad.jpg",
  dubai: "destinations/dubai.jpg",
  "abu dhabi": "destinations/abu-dhabi.jpg",
  doha: "destinations/doha.jpg",
  london: "destinations/london.jpg",
  paris: "destinations/paris.jpg",
  geneva: "destinations/geneva.jpg",
  milan: "destinations/milan.jpg",
  nice: "destinations/nice.jpg",
};
const regionNames = ["India", "Middle East", "Europe"];
const regionPlaces = {
  India: ["Chennai", "Mumbai", "Delhi", "Bengaluru", "Hyderabad"],
  "Middle East": ["Dubai", "Abu Dhabi", "Doha"],
  Europe: ["London", "Paris", "Geneva", "Milan", "Nice"],
};
const regionDescriptions = {
  India: [
    "Chennai · Mumbai · Delhi · Bengaluru · Hyderabad",
    "A journey through India.",
    "From coastal cities to business centres, we help explore suitable aviation and travel arrangements across India.",
  ],
  "Middle East": [
    "Dubai · Abu Dhabi · Doha",
    "A journey through the Middle East.",
    "Explore business hubs and destinations across the Gulf through provider-led aviation and travel arrangements.",
  ],
  Europe: [
    "London · Paris · Geneva · Milan · Nice",
    "A journey through Europe.",
    "From established business centres to leisure destinations, we help source options around your itinerary.",
  ],
};
const fallbackAircraft = [
  {
    category: "Light jet",
    model: "Citation CJ3+",
    passengers: "6–7",
    range: "2,040 nm",
    rangeKm: "3,780 km",
    typicalUse: "Short regional trips",
    description:
      "A light jet option for short regional sectors and day trips, subject to aircraft availability and route requirements.",
    image: image("jet-terminal.jpg"),
  },
  {
    category: "Midsize jet",
    model: "Citation XLS+",
    passengers: "8–9",
    range: "2,100 nm",
    rangeKm: "3,890 km",
    typicalUse: "Domestic routes",
    description:
      "A flexible midsize cabin for domestic routes and regional travel, depending on the mission profile.",
    image: image("jet-sunset.jpg"),
  },
  {
    category: "Super midsize jet",
    model: "Challenger 350",
    passengers: "8–10",
    range: "3,200 nm",
    rangeKm: "5,930 km",
    typicalUse: "Regional international",
    description:
      "A representative super-midsize option for regional international journeys.",
    image: image("hero-jet.jpg"),
  },
  {
    category: "Heavy jet",
    model: "Challenger 650",
    passengers: "10–12",
    range: "4,000 nm",
    rangeKm: "7,400 km",
    typicalUse: "Longer journeys",
    description:
      "A representative heavy jet category for longer routes and larger passenger groups.",
    image: image("jet-clouds.jpg"),
  },
  {
    category: "Ultra-long-range jet",
    model: "Gulfstream G650",
    passengers: "13–16",
    range: "7,000 nm",
    rangeKm: "12,960 km",
    typicalUse: "Intercontinental travel",
    description:
      "A representative ultra-long-range model for intercontinental missions.",
    image: image("jet-apron.jpg"),
  },
];
function heroLines(block) {
  const heading = block.heading || "";
  return (
    block.showCharterForm && !heading.includes("\n")
      ? heading.replace(/\.\s+/g, ".\n")
      : heading
  ).split("\n");
}
const bundledMedia = new Set([
  "cabin.jpg",
  "car.jpg",
  "dog-travel.jpg",
  "earth-blue-marble.jpg",
  "hero-jet.jpg",
  "hotel.jpg",
  "jet-apron.jpg",
  "jet-clouds.jpg",
  "jet-sunset.jpg",
  "jet-terminal.jpg",
  "yacht.jpg",
]);
const bundledDestinationMedia = new Set([
  "abu-dhabi.jpg",
  "bengaluru.jpg",
  "chennai.jpg",
  "delhi.jpg",
  "doha.jpg",
  "dubai.jpg",
  "geneva.jpg",
  "hyderabad.jpg",
  "london.jpg",
  "milan.jpg",
  "mumbai.jpg",
  "nice.jpg",
  "paris.jpg",
]);

function asset(value) {
  if (!value) return "";
  const selected =
    typeof value === "string"
      ? value.startsWith("/") || value.startsWith("http")
        ? value
        : image(value)
      : value.url || value.sizes?.hero?.url || value.sizes?.card?.url || "";

  // Seeded Payload media is also bundled with the static Vue site. Prefer that
  // copy so these images keep working on shared hosting even when CMS media
  // storage is unavailable. Newly uploaded CMS files continue to use their CMS URL.
  const filename =
    typeof value === "object"
      ? value.filename || selected.split("/").pop()?.split("?")[0]
      : selected.split("/").pop()?.split("?")[0];
  if (selected.includes("/api/media/file/") && filename) {
    if (bundledDestinationMedia.has(filename.toLowerCase()))
      return image(`destinations/${filename}`);
    if (bundledMedia.has(filename.toLowerCase())) return image(filename);
  }

  return selected.startsWith("/api/")
    ? `${import.meta.env.VITE_CMS_URL || "http://localhost:3000"}${selected}`
    : selected;
}
function textValue(value) {
  return typeof value === "string" ? value : value?.title || "";
}
function destinationItems(block) {
  const supplied = (block.items || []).flatMap((item) => {
    const label = item.region || item.title;
    const cities = item.locations
      ?.split("·")
      .map((city) => city.trim())
      .filter(Boolean);
    if (!cities?.length)
      return [
        { ...item, region: label, title: item.city || item.name || item.title },
      ];
    return cities.map((city) => ({
      region: label,
      title: city,
      image: destinationPhoto[city.toLowerCase()] || item.image,
      imageAlt: `${city}, ${label}`,
    }));
  });
  return supplied.length
    ? supplied
    : regionNames.flatMap((name) =>
        regionPlaces[name].map((city) => ({
          region: name,
          title: city,
          image: destinationPhoto[city.toLowerCase()],
          imageAlt: `${city}, ${name}`,
        })),
      );
}
function destinationsFor(block, name) {
  return destinationItems(block).filter((place) => place.region === name);
}
function aircraftItems(block) {
  return block.items?.length
    ? block.items.map((item) => {
        const model = item.model || item.title;
        const fallback = fallbackAircraft.find(
          (entry) => entry.model === model,
        );
        return {
          ...item,
          model,
          image:
            asset(item.image) || fallback?.image || image("jet-terminal.jpg"),
          description:
            item.description ||
            fallback?.description ||
            item.typicalUse ||
            "Representative aircraft example. Confirm specifications and availability for the requested journey.",
        };
      })
    : fallbackAircraft;
}
const currentAircraft = (block) =>
  aircraftItems(block)[featuredAircraftIndex.value] || aircraftItems(block)[0];
const listingSource = computed(() =>
  legs.value.length
    ? legs.value
    : import.meta.env.DEV
      ? demoEmptyLegs.map((item) => ({ ...item, isIllustrative: true }))
      : [],
);
const filteredLegs = computed(() =>
  listingSource.value
    .filter(
      (item) => region.value === "All regions" || item.region === region.value,
    )
    .filter(
      (item) =>
        !query.value ||
        `${item.from} ${item.to} ${item.fromCountry || ""} ${item.toCountry || ""}`
          .toLowerCase()
          .includes(query.value.toLowerCase()),
    )
    .filter(
      (item) =>
        !dateFilter.value ||
        (item.dateISO || item.departureDate?.slice(0, 10)) === dateFilter.value,
    )
    .filter(
      (item) => !aircraftFilter.value || item.aircraft === aircraftFilter.value,
    ),
);

function setLegDialog(element) {
  if (element) legDialog.value = element;
}
function openLeg(item) {
  selectedLeg.value = item;
  if (legDialog.value && !legDialog.value.open) legDialog.value.showModal();
}
function closeLeg() {
  legDialog.value?.close?.();
}
function onLegDialogClick(event) {
  if (event.target === legDialog.value) closeLeg();
}
function enquiryHref(service = "Private Jet Charter") {
  return `/contact?service=${encodeURIComponent(service)}`;
}
function queryHref(item) {
  return `/contact?${new URLSearchParams({ service: "Empty Leg", route: `${item.from} to ${item.to}`, date: item.dateISO || item.departureDate || "", aircraft: item.aircraft || "" }).toString()}`;
}

onMounted(async () => {
  const api = import.meta.env.VITE_CMS_URL || "http://localhost:3000";
  loadingLegs.value = true;
  try {
    const response = await fetch(
      `${api}/api/empty-legs?limit=100&depth=1&where[status][equals]=available&where[isIllustrative][equals]=false&sort=departureDate`,
    );
    if (response.ok) {
      const data = await response.json();
      legs.value = (data.docs || []).map((item) => ({
        ...item,
        image: asset(item.image),
        date: item.departureDate
          ? new Date(item.departureDate).toLocaleDateString(undefined, {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : "",
        dateISO: item.departureDate?.slice(0, 10),
        time: item.departureTime || "Time on enquiry",
        price: item.indicativePrice || "Price on enquiry",
      }));
    }
  } catch {
    /* Keep the labelled mock preview until the listings feed is available. */
  } finally {
    loadingLegs.value = false;
  }
});
</script>

<template>
  <template
    v-for="(block, index) in blocks"
    :key="block.id || `${block.blockType}-${index}`"
  >
    <section
      v-if="block.blockType === 'hero' && block.showCharterForm"
      class="hero"
    >
      <div
        class="hero-media"
        role="img"
        :aria-label="block.imageAlt || 'Private aircraft on an airport apron'"
        :style="{
          backgroundImage: `linear-gradient(90deg,#1C2A39e8 0%,#1C2A3995 45%,#1C2A391f 100%),linear-gradient(0deg,#1C2A39a6,transparent 48%),url('${asset(block.image) || image('hero-jet.jpg')}')`,
        }"
      ></div>
      <div class="container hero-content">
        <div class="eyebrow">{{ block.eyebrow }}</div>
        <h1 class="display">
          <template v-for="(line, i) in heroLines(block)" :key="i"
            ><br v-if="i" /><span
              :style="
                i === heroLines(block).length - 1
                  ? { color: 'var(--gold-light)' }
                  : {}
              "
              >{{ line }}</span
            ></template
          >
        </h1>
        <p class="hero-copy">{{ block.body }}</p>
        <div class="hero-actions">
          <a class="btn btn-outline-light" href="#services">{{
            block.primaryLabel || "Explore our services"
          }}</a>
        </div>
        <CharterForm />
      </div>
    </section>
    <section v-else-if="block.blockType === 'hero'" class="page-hero">
      <div class="container">
        <div class="eyebrow">{{ block.eyebrow }}</div>
        <h1>{{ block.heading }}</h1>
        <p>{{ block.body }}</p>
        <RouterLink
          v-if="block.primaryLabel"
          class="btn btn-light"
          :to="block.primaryHref || '/contact'"
          >{{ block.primaryLabel }}&nbsp; ↗</RouterLink
        >
      </div>
    </section>

    <section v-else-if="block.blockType === 'intro'" class="section">
      <div v-if="block.features?.length" class="container split-section">
        <div class="split-photo">
          <img
            :src="asset(block.image) || image('jet-sunset.jpg')"
            :alt="block.imageAlt || block.heading"
            loading="lazy"
          />
        </div>
        <div>
          <div class="eyebrow">{{ block.eyebrow }}</div>
          <h2 class="section-title">{{ block.heading }}</h2>
          <p class="lede">{{ block.body }}</p>
          <p v-if="block.body2" class="lede">{{ block.body2 }}</p>
          <div class="feature-list">
            <div
              v-for="feature in block.features"
              :key="feature.id || feature.title"
              class="feature"
            >
              <strong>{{ feature.title }}</strong>
              <p>{{ feature.body }}</p>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="container intro-grid">
        <div class="intro-image">
          <img
            :src="asset(block.image) || image('cabin.jpg')"
            :alt="block.imageAlt || block.heading"
            loading="lazy"
          />
          <div class="image-caption">
            {{ block.caption || "Beyond private aviation." }}
          </div>
        </div>
        <div class="intro-copy">
          <div class="eyebrow">{{ block.eyebrow }}</div>
          <h2 class="section-title">{{ block.heading }}</h2>
          <p class="lede">{{ block.body }}</p>
          <p v-if="block.body2" class="lede">{{ block.body2 }}</p>
          <RouterLink
            v-if="block.linkLabel"
            class="small-link"
            :to="block.linkHref || '/about'"
            >{{ block.linkLabel }}&nbsp; ↗</RouterLink
          >
        </div>
      </div>
    </section>

    <section
      v-else-if="block.blockType === 'services'"
      id="services"
      class="section services"
    >
      <div class="container">
        <div class="service-head">
          <div>
            <div class="eyebrow">{{ block.eyebrow }}</div>
            <h2 class="section-title">{{ block.heading }}</h2>
          </div>
          <RouterLink class="small-link" to="/contact"
            >{{ block.linkLabel || "Discuss your requirements" }}&nbsp;
            ↗</RouterLink
          >
        </div>
        <div class="service-grid">
          <RouterLink
            v-for="(service, n) in block.items?.length
              ? block.items
              : serviceCards"
            :key="service.id || service.slug"
            class="service-card"
            :to="service.page || `/${service.slug}`"
            ><img
              :src="
                asset(service.image) ||
                image(serviceCards[n % serviceCards.length].image)
              "
              :alt="service.imageAlt || service.title"
              loading="lazy"
            />
            <div class="card-copy">
              <span class="service-num">{{
                service.number || `${String(n + 1).padStart(2, "0")} / SERVICE`
              }}</span>
              <h3>{{ textValue(service.title) }}</h3>
              <p>{{ service.summary || service.body }}</p>
              <span class="arrow" aria-hidden="true">↗</span>
            </div></RouterLink
          >
        </div>
      </div>
    </section>

    <section
      v-else-if="block.blockType === 'steps' && block.variant === 'home'"
      class="section how"
    >
      <div class="container">
        <div class="eyebrow">{{ block.eyebrow }}</div>
        <h2 class="section-title">{{ block.heading }}</h2>
        <p class="lede" style="color: #f4f7f9">{{ block.body }}</p>
        <div class="how-grid">
          <div
            v-for="(step, i) in block.items || []"
            :key="step.id || step.title"
            class="step"
          >
            <span class="n">{{ String(i + 1).padStart(2, "0") }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </div>
        </div>
      </div>
    </section>
    <section
      v-else-if="block.blockType === 'steps' && block.variant === 'empty-legs'"
      class="section services section-tight"
    >
      <div class="container">
        <div class="eyebrow">{{ block.eyebrow }}</div>
        <h2 class="section-title">{{ block.heading }}</h2>
        <p class="lede" style="margin-bottom: 28px">{{ block.body }}</p>
        <div class="steps-list">
          <article
            v-for="step in block.items || []"
            :key="step.id || step.title"
            class="info-card"
          >
            <h3>{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </article>
        </div>
      </div>
    </section>
    <section
      v-else-if="block.blockType === 'steps'"
      class="section services section-tight"
    >
      <div class="container">
        <div class="eyebrow">{{ block.eyebrow }}</div>
        <h2 class="section-title">{{ block.heading }}</h2>
        <div class="steps-list">
          <article
            v-for="step in block.items || []"
            :key="step.id || step.title"
            class="info-card"
          >
            <h3>{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <section
      v-else-if="block.blockType === 'categories'"
      class="section category-section"
    >
      <div class="container">
        <div class="eyebrow">{{ block.eyebrow }}</div>
        <h2 class="section-title">{{ block.heading }}</h2>
        <p class="lede">{{ block.body }}</p>
        <div class="category-list">
          <div
            v-for="item in block.items || []"
            :key="item.id || item.title"
            class="category"
          >
            <small>{{ item.category }}</small>
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </div>
        </div>
        <p class="note" style="margin-top: 18px">{{ block.note }}</p>
        <RouterLink class="small-link" to="/private-jet-charter"
          >Explore aircraft options&nbsp; ↗</RouterLink
        >
      </div>
    </section>

    <section
      v-else-if="block.blockType === 'destinations'"
      id="destinations"
      class="section destinations"
    >
      <div class="container">
        <div class="destination-topline">
          <span class="eyebrow">{{ block.eyebrow }}</span><span
            class="destination-topline-rule"
            aria-hidden="true"
          ></span
          ><span class="destination-topline-note">{{
            regionNames.join(" · ").toUpperCase()
          }}</span>
        </div>
        <div class="destination-layout">
          <aside class="destination-chooser">
            <h2 class="section-title">{{ block.heading }}</h2>
            <p class="destination-intro-copy">{{ block.body }}</p>
            <div
              class="destination-tabs"
              role="tablist"
              aria-label="Choose a destination region"
              aria-orientation="vertical"
            >
              <button
                v-for="(name, i) in regionNames"
                :key="name"
                :class="[
                  'destination-tab',
                  { active: activeDestinationRegion === name },
                ]"
                type="button"
                role="tab"
                :aria-selected="activeDestinationRegion === name"
                aria-controls="destinationPanel"
                @click="activeDestinationRegion = name"
              >
                <span class="destination-index">{{
                  String(i + 1).padStart(2, "0")
                }}</span><span class="destination-tab-copy"
                  >{{ name
                  }}<small>{{ regionDescriptions[name][0] }}</small></span
                ><span class="destination-arrow" aria-hidden="true">↗</span>
              </button>
            </div>
            <p class="destination-disclaimer">
              {{
                block.disclaimer ||
                "Destinations are examples. Routes and arrangements depend on provider availability and operational requirements."
              }}
            </p>
          </aside>
          <div
            class="destination-panel"
            id="destinationPanel"
            role="tabpanel"
            tabindex="0"
          >
            <div class="destination-panel-heading">
              <div class="eyebrow">
                {{ activeDestinationRegion.toUpperCase() }}
              </div>
              <h3>{{ regionDescriptions[activeDestinationRegion][1] }}</h3>
              <p>{{ regionDescriptions[activeDestinationRegion][2] }}</p>
            </div>
            <div
              class="destination-marquee"
              role="region"
              :aria-label="`${activeDestinationRegion} destinations, automatically scrolling right to left`"
            >
              <div
                :key="activeDestinationRegion"
                class="destination-track destination-track-running"
              >
                <div class="destination-rail">
                  <article
                    v-for="(place, i) in destinationsFor(
                      block,
                      activeDestinationRegion,
                    )"
                    :key="place.title"
                    class="destination-card"
                  >
                    <img
                      :src="
                        asset(place.image) || image('destinations/mumbai.jpg')
                      "
                      :alt="
                        place.imageAlt ||
                        `${place.title}, ${activeDestinationRegion}`
                      "
                      loading="lazy"
                    /><span class="destination-card-shade"></span>
                    <div class="destination-card-copy">
                      <span
                        >{{ activeDestinationRegion }} · Destination
                        {{ String(i + 1).padStart(2, "0") }}</span
                      >
                      <h4>{{ place.title }}</h4>
                    </div>
                  </article>
                </div>
                <div class="destination-rail" aria-hidden="true">
                  <article
                    v-for="(place, i) in destinationsFor(
                      block,
                      activeDestinationRegion,
                    )"
                    :key="`repeat-${place.title}`"
                    class="destination-card"
                  >
                    <img
                      :src="
                        asset(place.image) || image('destinations/mumbai.jpg')
                      "
                      alt=""
                      loading="lazy"
                    /><span class="destination-card-shade"></span>
                    <div class="destination-card-copy">
                      <span
                        >{{ activeDestinationRegion }} · Destination
                        {{ String(i + 1).padStart(2, "0") }}</span
                      >
                      <h4>{{ place.title }}</h4>
                    </div>
                  </article>
                </div>
              </div>
            </div>
            <div class="destination-marquee-caption">
              <span>FEATURED DESTINATIONS</span
              ><span class="destination-motion-note"
                >Move pointer over the images to pause</span
              >
            </div>
            <p class="destination-mobile-note">
              More destinations follow as the strip scrolls.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section
      v-else-if="block.blockType === 'aircraft'"
      class="section aircraft-showcase"
      id="aircraft"
    >
      <div class="container">
        <div class="aircraft-heading">
          <div>
            <div class="eyebrow">{{ block.eyebrow }}</div>
            <h2 class="section-title">{{ block.heading }}</h2>
            <p class="lede">{{ block.body }}</p>
          </div>
          <RouterLink
            class="small-link"
            to="/contact?service=Private%20Jet%20Charter"
            >Request aircraft options&nbsp; ↗</RouterLink
          >
        </div>
        <div class="aircraft-explorer">
          <div
            class="aircraft-feature"
            role="tabpanel"
            aria-live="polite"
            :aria-labelledby="`aircraftTab${featuredAircraftIndex}`"
          >
            <div class="aircraft-photo-wrap">
              <img
                :src="currentAircraft(block).image"
                :alt="
                  currentAircraft(block).imageAlt ||
                  `Representative ${currentAircraft(block).model} aircraft`
                "
                loading="lazy"
              /><span class="photo-note">Representative aircraft imagery</span>
            </div>
            <div class="aircraft-feature-copy">
              <div class="eyebrow">{{ currentAircraft(block).category }}</div>
              <h3>{{ currentAircraft(block).model }}</h3>
              <p>{{ currentAircraft(block).description }}</p>
              <div class="aircraft-stats">
                <div>
                  <small>Passengers</small
                  ><strong>{{ currentAircraft(block).passengers }}</strong>
                </div>
                <div>
                  <small>Approx. range</small
                  ><strong
                    >{{ currentAircraft(block).range }}
                    <span v-if="currentAircraft(block).rangeKm"
                      >/ {{ currentAircraft(block).rangeKm }}</span
                    ></strong
                  >
                </div>
                <div>
                  <small>Typical mission</small
                  ><strong>{{ currentAircraft(block).typicalUse }}</strong>
                </div>
              </div>
              <RouterLink
                class="btn btn-light"
                :to="`/contact?service=Private%20Jet%20Charter&aircraft=${encodeURIComponent(currentAircraft(block).model)}`"
                >Enquire about this aircraft&nbsp; →</RouterLink
              >
            </div>
          </div>
          <aside class="aircraft-models">
            <div class="models-heading">
              <span>Representative models</span
              ><span
                >{{
                  String(aircraftItems(block).length).padStart(2, "0")
                }}
                aircraft</span
              >
            </div>
            <div
              class="aircraft-tabs"
              role="tablist"
              aria-label="Select representative aircraft model"
            >
              <button
                v-for="(item, i) in aircraftItems(block)"
                :id="`aircraftTab${i}`"
                :key="item.id || item.model"
                :class="[
                  'aircraft-option',
                  { selected: featuredAircraftIndex === i },
                ]"
                type="button"
                role="tab"
                :aria-selected="featuredAircraftIndex === i"
                aria-controls="aircraftPanel"
                @click="featuredAircraftIndex = i"
              >
                <img :src="item.image" alt="" aria-hidden="true" /><span
                  ><strong>{{ item.model }}</strong
                  ><small
                    >{{ item.passengers }} passengers · {{ item.range }}</small
                  ></span
                ><b>{{ item.category }}</b>
              </button>
            </div>
          </aside>
        </div>
        <p class="aircraft-disclaimer">
          {{
            block.disclaimer ||
            "Aircraft models are representative examples and are not owned or guaranteed available by The Private Wings. Passenger capacity and range are indicative reference figures; actual specifications vary by aircraft configuration, payload, routing and conditions. Confirm current details for each enquiry."
          }}
        </p>
      </div>
    </section>

    <section
      v-else-if="block.blockType === 'emptyLegs' && block.variant !== 'full'"
      class="section empty-preview"
    >
      <div class="container">
        <div>
          <div class="eyebrow">{{ block.eyebrow }}</div>
          <h2 class="section-title">{{ block.heading }}</h2>
          <p class="lede">{{ block.body }}</p>
          <span v-if="isDemoListingsPreview" class="mock-flag"
            >Mock listings for preview only</span
          >
          <div
            class="market-toggle"
            role="tablist"
            aria-label="Empty leg market"
          >
            <button
              v-for="market in ['India', 'Europe']"
              :key="market"
              class="market-tab"
              type="button"
              :aria-selected="region === market"
              @click="region = market"
            >
              {{ market }}
            </button>
          </div>
          <input
            v-model="query"
            class="filters"
            type="search"
            placeholder="Search a city or country"
            aria-label="Search available routes"
            style="
              margin: 0;
              padding: 12px;
              background: #f4f7f915;
              color: #f4f7f9;
              border: 1px solid #f4f7f950;
            "
          />
        </div>
        <div class="leg-list">
          <template v-if="filteredLegs.length"
            ><article
              v-for="item in filteredLegs.slice(0, 3)"
              :key="item.id || `${item.from}-${item.to}`"
              class="leg-card"
            >
              <div>
                <div class="leg-route">
                  {{ item.from }}
                  <span style="color: var(--gold-light)">→</span> {{ item.to }}
                </div>
                <div class="leg-meta">
                  {{ item.date }} · {{ item.aircraft }} · Up to
                  {{ item.passengers }} passengers
                </div>
              </div>
              <div class="leg-price">
                {{ item.price
                }}<small>{{
                  item.isIllustrative
                    ? "ILLUSTRATIVE PRICE"
                    : "INDICATIVE PRICE"
                }}</small>
              </div>
            </article></template
          >
          <div v-else class="leg-empty">
            {{
              loadingLegs
                ? "Loading current opportunities…"
                : "No current opportunities match this market or search. Ask us about your preferred dates and destination."
            }}
          </div>
        </div>
      </div>
      <div class="container" style="position: relative; margin-top: 30px">
        <RouterLink class="btn btn-outline-light" to="/empty-legs"
          >View empty leg opportunities&nbsp; ↗</RouterLink
        ><span
          v-if="isDemoListingsPreview"
          class="note"
          style="display: block; color: #f4f7f9; margin-top: 13px"
          >Illustrative mock data only. Not live availability or an offer to
          book.</span
        >
      </div>
    </section>

    <section
      v-else-if="block.blockType === 'emptyLegs'"
      id="listings"
      class="section"
    >
      <div class="container">
        <div v-if="isDemoListingsPreview" class="demo-banner">
          <strong>DEMO CONTENT:</strong> Every route, date, aircraft, status and
          price below is mock data for this static preview only. These are not
          live opportunities and cannot be booked.
        </div>
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: end;
            gap: 24px;
            margin-top: 34px;
          "
        >
          <div>
            <div class="eyebrow">Choose a market</div>
            <h2 class="section-title">{{ block.heading }}</h2>
          </div>
          <p class="note" style="max-width: 360px">
            {{
              block.availabilityNote ||
              "Availability and arrangements are subject to confirmation by the relevant provider."
            }}
          </p>
        </div>
        <div
          class="market-toggle"
          role="tablist"
          aria-label="Select country market"
        >
          <button
            v-for="market in ['India', 'Europe']"
            :key="market"
            class="market-tab"
            type="button"
            :aria-selected="region === market"
            @click="region = market"
          >
            {{ market }}
          </button>
        </div>
        <div class="filters">
          <input
            v-model="query"
            type="search"
            placeholder="Search departure or destination"
            aria-label="Search route"
          /><input
            v-model="dateFilter"
            type="date"
            aria-label="Filter by departure date"
          /><select v-model="aircraftFilter" aria-label="Filter by aircraft">
            <option value="">All aircraft</option>
            <option v-for="craft in aircraftItems({})" :key="craft.model">
              {{ craft.model }}
            </option>
          </select>
        </div>
        <div class="result-count" aria-live="polite" style="margin: 0 0 16px">
          {{
            loadingLegs
              ? "Loading current opportunities…"
              : `${filteredLegs.length} ${filteredLegs.length === 1 ? "opportunity" : "opportunities"} in ${region}`
          }}
        </div>
        <div v-if="filteredLegs.length" class="leg-cards">
          <article
            v-for="item in filteredLegs"
            :key="item.id || `${item.from}-${item.to}`"
            class="leg-detail"
          >
            <div class="leg-photo">
              <img
                :src="asset(item.image) || image('jet-terminal.jpg')"
                :alt="`Representative ${item.aircraft} aircraft`"
                loading="lazy"
              /><span class="leg-photo-market"
                >{{ item.region }} ·
                {{ item.isIllustrative ? "ILLUSTRATIVE" : "AVAILABLE" }}</span
              >
            </div>
            <div class="leg-detail-body">
              <div class="leg-card-route">
                <strong>{{ item.from }}</strong><span aria-hidden="true">→</span
                ><strong>{{ item.to }}</strong>
              </div>
              <div class="leg-card-code">
                {{ item.fromCode }} <span>→</span> {{ item.toCode }}
              </div>
              <div class="leg-card-meta">
                <div>
                  <span aria-hidden="true">▦</span>{{ item.date }} ·
                  {{ item.time }}
                </div>
                <div><span aria-hidden="true">✈</span>{{ item.aircraft }}</div>
                <div>
                  <span aria-hidden="true">♙</span
                  >{{ item.passengers }} passengers
                </div>
              </div>
            </div>
            <footer class="leg-card-footer">
              <div>
                <small>Starting from</small><strong>{{ item.price }}</strong
                ><em>{{
                  item.isIllustrative
                    ? "Illustrative mock price"
                    : "Indicative · subject to confirmation"
                }}</em>
              </div>
              <button class="leg-view" type="button" @click="openLeg(item)">
                View
              </button>
            </footer>
          </article>
        </div>
        <div
          v-else
          class="empty"
          style="
            grid-column: 1/-1;
            border: 1px solid var(--line);
            padding: 48px 24px;
            text-align: center;
          "
        >
          <div class="eyebrow">
            {{
              loadingLegs ? "Checking availability" : "No current opportunities"
            }}
          </div>
          <h3 style="font: 26px var(--serif); font-weight: 400">
            {{ region }} opportunities
          </h3>
          <p class="note">
            {{
              block.emptyStateMessage ||
              "There are no current opportunities for this market. Enquire about your preferred route and dates."
            }}
          </p>
          <RouterLink class="btn btn-dark" :to="enquiryHref('Empty Leg')"
            >Make an enquiry</RouterLink
          >
        </div>
        <p v-if="isDemoListingsPreview" class="note" style="margin-top: 18px">
          Prices and flight information are illustrative mock values. Real
          customer-facing prices must come from approved offer fields. These are
          not live opportunities or booking offers.
        </p>
        <p v-else class="note" style="margin-top: 18px">
          {{
            block.availabilityNote ||
            "Availability and arrangements are subject to confirmation by the relevant provider."
          }}
        </p>
        <dialog
          :ref="setLegDialog"
          class="leg-detail-dialog"
          aria-labelledby="legDialogRoute"
          @click="onLegDialogClick"
        >
          <button
            type="button"
            class="leg-dialog-close"
            aria-label="Close opportunity details"
            @click="closeLeg"
          >
            ×</button
          ><img
            :src="asset(selectedLeg?.image) || image('jet-terminal.jpg')"
            alt="Representative aircraft"
          />
          <div class="leg-dialog-body">
            <div class="eyebrow">
              {{ selectedLeg?.region }} ·
              {{
                selectedLeg?.isIllustrative
                  ? "Illustrative example"
                  : "Available to enquire"
              }}
            </div>
            <h2 id="legDialogRoute">
              {{ selectedLeg?.from }} → {{ selectedLeg?.to }}
            </h2>
            <div class="leg-dialog-facts">
              <p>
                {{ selectedLeg?.date }} · {{ selectedLeg?.time }} local
                departure
              </p>
              <p>{{ selectedLeg?.aircraft }}</p>
              <p>Up to {{ selectedLeg?.passengers }} passengers</p>
            </div>
            <div class="leg-dialog-price">
              <span>{{
                selectedLeg?.isIllustrative
                  ? "Illustrative price"
                  : "Indicative price"
              }}</span><strong>{{ selectedLeg?.price }}</strong>
            </div>
            <p class="note">
              {{
                selectedLeg?.isIllustrative
                  ? "This is a fictional preview listing, not live availability or a booking offer."
                  : "Availability, pricing and arrangements remain subject to confirmation by the relevant provider."
              }}
            </p>
            <RouterLink
              class="btn btn-dark"
              :to="queryHref(selectedLeg || {})"
              @click="closeLeg"
              >Enquire about this route&nbsp; →</RouterLink
            >
          </div>
        </dialog>
      </div>
    </section>

    <section v-else-if="block.blockType === 'faq'" class="section">
      <div class="container">
        <div class="eyebrow">{{ block.eyebrow }}</div>
        <h2 class="section-title">{{ block.heading }}</h2>
        <div class="feature-list">
          <details
            v-for="row in block.items || []"
            :key="row.id || row.question"
            class="feature"
          >
            <summary>{{ row.question }}</summary>
            <p>{{ row.answer }}</p>
          </details>
        </div>
      </div>
    </section>
    <section v-else-if="block.blockType === 'contactForm'" class="section">
      <div class="container split-section">
        <div>
          <div class="eyebrow">{{ block.eyebrow || "Make an enquiry" }}</div>
          <h2 class="section-title">{{ block.heading }}</h2>
          <p class="lede">{{ block.body }}</p>
          <div class="feature-list">
            <div class="feature">
              <strong>Private and considered</strong>
              <p>
                Only provide information needed to understand your initial
                enquiry.
              </p>
            </div>
            <div class="feature">
              <strong>Provider confirmation</strong>
              <p>
                Options and arrangements remain subject to relevant provider
                confirmation.
              </p>
            </div>
          </div>
          <p class="note">
            Your request is recorded for our team to review. Email and WhatsApp
            notifications depend on the business notification settings.
          </p>
        </div>
        <EnquiryForm />
      </div>
    </section>
    <section v-else-if="block.blockType === 'privacyContent'" class="section">
      <div class="container" style="max-width: 850px">
        <div class="demo-banner">
          <strong>DRAFT:</strong> {{ block.banner }}
        </div>
        <template
          v-for="item in block.sections || []"
          :key="item.id || item.heading"
          ><h2 class="section-title" style="margin-top: 30px">
            {{ item.heading }}
          </h2>
          <p class="lede">{{ item.body }}</p></template
        >
      </div>
    </section>
    <section v-else-if="block.blockType === 'cta'" class="final-cta">
      <div class="container">
        <div class="eyebrow">
          {{ block.eyebrow || "Your next journey begins here" }}
        </div>
        <h2 class="section-title">{{ block.heading }}</h2>
        <p>{{ block.body }}</p>
        <button
          v-if="
            /request\s+a\s+charter/i.test(
              block.primaryLabel || 'Request a charter',
            )
          "
          class="btn btn-dark"
          type="button"
          @click="openCharterForm"
        >
          {{ block.primaryLabel || "Request a charter" }}</button><RouterLink
          v-else
          class="btn btn-dark"
          :to="block.primaryHref || '/contact'"
          >{{ block.primaryLabel || "Request a charter" }}</RouterLink
        ><span v-if="block.secondaryLabel"
          >&nbsp;
          <RouterLink class="btn" :to="block.secondaryHref || '/contact'">{{
            block.secondaryLabel
          }}</RouterLink></span
        >
      </div>
    </section>
  </template>
</template>
