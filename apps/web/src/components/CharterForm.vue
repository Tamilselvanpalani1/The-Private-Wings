<script setup>
import { computed, inject, reactive, ref, watch } from "vue";
import AirportInput from "./AirportInput.vue";

const airports = [
  {
    code: "VABB",
    iata: "BOM",
    city: "Mumbai",
    airport: "Chhatrapati Shivaji Maharaj International",
    country: "India",
  },
  {
    code: "VIDP",
    iata: "DEL",
    city: "Delhi",
    airport: "Indira Gandhi International",
    country: "India",
  },
  {
    code: "VOMM",
    iata: "MAA",
    city: "Chennai",
    airport: "Chennai International",
    country: "India",
  },
  {
    code: "VOBL",
    iata: "BLR",
    city: "Bengaluru",
    airport: "Kempegowda International",
    country: "India",
  },
  {
    code: "VOHS",
    iata: "HYD",
    city: "Hyderabad",
    airport: "Rajiv Gandhi International",
    country: "India",
  },
  {
    code: "OMDB",
    iata: "DXB",
    city: "Dubai",
    airport: "Dubai International",
    country: "UAE",
  },
  {
    code: "OMAA",
    iata: "AUH",
    city: "Abu Dhabi",
    airport: "Zayed International",
    country: "UAE",
  },
  {
    code: "OTHH",
    iata: "DOH",
    city: "Doha",
    airport: "Hamad International",
    country: "Qatar",
  },
  {
    code: "EGLL",
    iata: "LHR",
    city: "London",
    airport: "Heathrow",
    country: "United Kingdom",
  },
  {
    code: "LFPG",
    iata: "CDG",
    city: "Paris",
    airport: "Charles de Gaulle",
    country: "France",
  },
  {
    code: "LSGG",
    iata: "GVA",
    city: "Geneva",
    airport: "Geneva Airport",
    country: "Switzerland",
  },
  {
    code: "LIMC",
    iata: "MXP",
    city: "Milan",
    airport: "Malpensa",
    country: "Italy",
  },
  {
    code: "LFMN",
    iata: "NCE",
    city: "Nice",
    airport: "Côte d’Azur Airport",
    country: "France",
  },
];
const tripType = ref("One way");
const step = ref(1);
const expanded = ref(false);
const busy = ref(false);
const success = ref(false);
const error = ref("");
const services = ref([]);
const main = reactive({
  from: "",
  to: "",
  date: "",
  time: "",
  returnDate: "",
  passengers: "",
  aircraft: "",
});
const segments = ref([emptySegment(), emptySegment()]);
const detail = reactive({
  name: "",
  email: "",
  phone: "",
  company: "",
  experience: "",
  requirements: "",
});
const airportState = reactive({});
const charterOpenSignal = inject("charterOpenSignal", null);
const firstDate = computed(() =>
  tripType.value === "Multi city" ? segments.value[0]?.date || "" : main.date,
);
const listingOptions = [
  "Ground Transportation",
  "Catering Services",
  "Pet Accommodation",
];
watch(charterOpenSignal, (value, previous) => {
  if (value === previous) return;
  error.value = "";
  step.value = 1;
  expanded.value = true;
});
function emptySegment() {
  return { from: "", to: "", date: "", time: "", collapsed: false };
}
function searchAirports(key, query) {
  const state = (airportState[key] ||= {
    query: "",
    results: [],
    searching: false,
    open: false,
    timer: null,
  });
  state.query = query;
  state.open = true;
  if (query.trim().length < 2) {
    clearTimeout(state.timer);
    state.searching = false;
    state.results = [];
    return;
  }
  state.searching = true;
  clearTimeout(state.timer);
  state.timer = setTimeout(() => {
    const normalized = query.trim().toLowerCase();
    state.results =
      normalized.length < 2
        ? []
        : airports
            .filter((item) =>
              `${item.code} ${item.iata} ${item.city} ${item.airport} ${item.country}`
                .toLowerCase()
                .includes(normalized),
            )
            .slice(0, 6);
    state.searching = false;
  }, 300);
}
function pickAirport(target, item, key) {
  target[key] = `${item.code} (${item.iata}), ${item.city}`;
  airportState[key].open = false;
  airportState[key].searching = false;
}
function airportField(target, key, label) {
  return { target, key, label };
}
function validFirstStep() {
  const legs = tripType.value === "Multi city" ? segments.value : [main];
  return (
    legs.every((leg) => leg.from && leg.to && leg.date) &&
    Number(main.passengers) > 0
  );
}
function nextStep() {
  error.value = "";
  if (!validFirstStep()) {
    error.value =
      "Add departure, destination, date and passenger count to continue.";
    return;
  }
  if (
    tripType.value === "Round trip" &&
    main.returnDate &&
    main.returnDate < main.date
  ) {
    error.value = "Return date must be on or after departure date.";
    return;
  }
  step.value = 2;
  expanded.value = true;
  window.setTimeout(
    () => document.querySelector(".charter-contact-name")?.focus(),
    40,
  );
}
function itinerary() {
  if (tripType.value === "Multi city")
    return segments.value
      .map(
        (leg, i) =>
          `Flight ${i + 1}: ${leg.from} → ${leg.to}, ${leg.date} ${leg.time}`,
      )
      .join("\n");
  return `${main.from} → ${main.to} (${tripType.value}), ${main.date} ${main.time}${main.returnDate ? `, return ${main.returnDate}` : ""}`;
}
async function submit() {
  busy.value = true;
  error.value = "";
  const data = {
    ...detail,
    service: "Private Jet Charter",
    tripType: tripType.value,
    departure:
      tripType.value === "Multi city" ? segments.value[0].from : main.from,
    destination:
      tripType.value === "Multi city" ? segments.value.at(-1).to : main.to,
    departureDate: firstDate.value,
    returnDate: main.returnDate || undefined,
    passengers: Number(main.passengers),
    aircraftPreference: main.aircraft || undefined,
    requirements: `${detail.requirements}${detail.requirements ? "\n\n" : ""}${itinerary()}${services.value.length ? `\nAdditional services: ${services.value.join(", ")}` : ""}`,
    privateFlyingExperience: detail.experience,
  };
  try {
    const response = await fetch(
      `${import.meta.env.VITE_CMS_URL || "http://localhost:3000"}/api/enquiries`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      },
    );
    if (!response.ok)
      throw new Error(
        "We could not send your request right now. Please try again or contact our team.",
      );
    success.value = true;
  } catch (e) {
    error.value = e.message;
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <div v-if="expanded" class="charter-backdrop" @click="expanded = false"></div>
  <form
    id="charter-form"
    :class="['charter-widget', { 'is-open': expanded }]"
    @submit.prevent="step === 1 ? nextStep() : submit()"
  >
    <div v-if="success" class="charter-form-status">
      <span class="eyebrow">ENQUIRY RECEIVED</span>
      <p>
        Your enquiry has been received. Our team will review the details and
        follow up with you.
      </p>
    </div>
    <template v-else>
      <div
        v-if="!expanded"
        class="charter-compact"
        aria-label="Start a charter enquiry"
      >
        <button class="compact-field" type="button" @click="expanded = true">
          <span class="form-icon field-icon">⌖</span
          ><span
            ><small>Origin</small
            ><strong>{{ main.from || "Select departure" }}</strong></span
          ><span class="compact-arrow">⌄</span>
        </button>
        <button class="compact-field" type="button" @click="expanded = true">
          <span class="form-icon field-icon">⌖</span
          ><span
            ><small>Destination</small
            ><strong>{{ main.to || "Select destination" }}</strong></span
          ><span class="compact-arrow">⌄</span>
        </button>
        <button class="compact-field" type="button" @click="expanded = true">
          <span class="form-icon field-icon">▦</span
          ><span
            ><small>Date</small
            ><strong>{{ main.date || "Choose a date" }}</strong></span
          ><span class="compact-arrow">⌄</span>
        </button>
      </div>
      <div v-else class="charter-expanded">
        <div class="charter-panel-head">
          <div class="trip-tabs" role="tablist" aria-label="Trip type">
            <button
              v-for="option in ['One way', 'Round trip', 'Multi city']"
              :key="option"
              type="button"
              :class="['trip-tab', { active: tripType === option }]"
              role="tab"
              :aria-selected="tripType === option"
              @click="
                tripType = option;
                step = 1;
              "
            >
              ✈&nbsp; {{ option }}
            </button>
          </div>
          <button
            class="collapse-charter"
            type="button"
            aria-label="Close charter enquiry"
            @click="expanded = false"
          >
            ⌃
          </button>
        </div>
        <section v-if="step === 1" class="charter-step">
          <div v-if="tripType !== 'Multi city'" class="charter-fields">
            <div v-for="key in ['from', 'to']" :key="key" class="charter-field">
              <label>{{ key === "from" ? "From" : "To" }} <b>*</b></label>
              <div class="airport-picker">
                <input
                  class="airport-input"
                  :value="main[key]"
                  role="combobox"
                  aria-autocomplete="list"
                  autocomplete="off"
                  placeholder="Enter city or airport"
                  @input="
                    main[key] = $event.target.value;
                    searchAirports(key, main[key]);
                  "
                  @focus="searchAirports(key, main[key])"
                />
                <div
                  v-if="airportState[key]?.open"
                  class="airport-menu"
                  role="listbox"
                  aria-live="polite"
                >
                  <div v-if="airportState[key].searching" class="airport-state">
                    <span class="airport-spinner"></span>Searching airports…
                  </div>
                  <button
                    v-for="airport in airportState[key].results"
                    :key="airport.code"
                    type="button"
                    class="airport-option"
                    role="option"
                    @click="pickAirport(main, airport, key)"
                  >
                    <span class="airport-flag">✈</span
                    ><span class="airport-option-copy"
                      ><strong
                        >{{ airport.code }} ({{ airport.iata }}),
                        {{ airport.city }}</strong
                      ><small
                        >{{ airport.airport }} · {{ airport.country }}</small
                      ></span
                    >
                  </button>
                  <div
                    v-if="
                      !airportState[key].searching &&
                      !airportState[key].results.length &&
                      airportState[key].query.length >= 2
                    "
                    class="airport-state"
                  >
                    No matching airports. Try a city or airport code.
                  </div>
                  <div
                    v-if="
                      !airportState[key].searching &&
                      airportState[key].query.length < 2
                    "
                    class="airport-state"
                  >
                    Type at least 2 characters to search airports.
                  </div>
                </div>
              </div>
            </div>
            <div class="charter-field">
              <label>Departure date <b>*</b></label
              ><input
                v-model="main.date"
                type="date"
                :min="new Date().toISOString().slice(0, 10)"
                required
              />
            </div>
            <div class="charter-field">
              <label>Departure time <b>*</b></label
              ><input v-model="main.time" type="time" required />
            </div>
            <div v-if="tripType === 'Round trip'" class="charter-field">
              <label>Return date <b>*</b></label
              ><input
                v-model="main.returnDate"
                type="date"
                :min="main.date"
                required
              />
            </div>
          </div>
          <div v-else class="multi-city-itinerary">
            <div class="flight-segments-heading">
              <h3><span aria-hidden="true">✈</span> Flight Segments</h3>
            </div>
            <div class="flight-segments">
              <article
                v-for="(leg, i) in segments"
                :key="i"
                class="flight-segment"
                :data-segment="i + 1"
              >
                <div class="flight-segment-header">
                  <h4>
                    <span aria-hidden="true">✈</span>&nbsp; Flight {{ i + 1 }}
                  </h4>
                  <button
                    v-if="segments.length > 2"
                    class="remove-flight"
                    type="button"
                    :aria-label="`Remove flight ${i + 1}`"
                    @click="segments.splice(i, 1)"
                  >
                    Remove
                  </button>
                  <button
                    class="segment-collapse"
                    type="button"
                    :aria-expanded="String(!leg.collapsed)"
                    :aria-label="`${leg.collapsed ? 'Expand' : 'Collapse'} flight ${i + 1}`"
                    @click="leg.collapsed = !leg.collapsed"
                  >
                    <svg
                      class="form-icon"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="m6 14 6-6 6 6" />
                    </svg>
                  </button>
                </div>
                <div class="flight-segment-body" :hidden="leg.collapsed">
                  <div
                    v-for="key in ['from', 'to']"
                    :key="key"
                    class="charter-field"
                  >
                    <label>{{ key === "from" ? "From" : "To" }} <b>*</b></label
                    ><AirportInput
                      :model-value="leg[key]"
                      @update:model-value="leg[key] = $event"
                    />
                  </div>
                  <div class="charter-field">
                    <label>Departure date <b>*</b></label
                    ><input v-model="leg.date" type="date" required />
                  </div>
                  <div class="charter-field">
                    <label>Departure time <b>*</b></label
                    ><input v-model="leg.time" type="time" required />
                  </div>
                </div>
              </article>
            </div>
            <button
              class="add-flight"
              type="button"
              :disabled="segments.length >= 5"
              @click="segments.push(emptySegment())"
            >
              ＋&nbsp; Add Another Flight
            </button>
          </div>
          <div class="charter-action-row">
            <div class="charter-field">
              <label>♧&nbsp; Passengers <b>*</b></label
              ><select v-model="main.passengers" required>
                <option value="">Select passengers</option>
                <option v-for="i in 16" :key="i" :value="String(i)">
                  {{ i }} {{ i === 1 ? "passenger" : "passengers" }}
                </option>
              </select>
            </div>
            <div class="charter-field">
              <label>✈&nbsp; Aircraft type</label
              ><select v-model="main.aircraft">
                <option value="">Select aircraft (optional)</option>
                <option>Light Jet</option>
                <option>Midsize Jet</option>
                <option>Super Midsize Jet</option>
                <option>Heavy Jet</option>
                <option>Ultra-Long-Range Jet</option>
              </select>
            </div>
            <button class="continue-charter" type="button" @click="nextStep">
              Continue to additional details <span>→</span>
            </button>
          </div>
          <p v-if="error" class="charter-form-status" role="alert">
            {{ error }}
          </p>
        </section>
        <section v-else class="charter-step">
          <div class="details-intro">
            <div class="eyebrow">✧&nbsp; Additional Services</div>
            <button class="back-charter" type="button" @click="step = 1">
              ‹&nbsp; Back
            </button>
          </div>
          <div class="additional-services">
            <label
              v-for="item in listingOptions"
              :key="item"
              class="service-check"
              ><input v-model="services" type="checkbox" :value="item" /><span
                class="check-icon"
                >✧</span
              >{{ item }}</label
            >
          </div>
          <div class="contact-heading">♙&nbsp; Contact Information</div>
          <div class="charter-fields details-fields">
            <div class="charter-field">
              <label>Full Name <b>*</b></label
              ><input
                v-model.trim="detail.name"
                class="charter-contact-name"
                required
                autocomplete="name"
                placeholder="Enter your full name"
              />
            </div>
            <div class="charter-field">
              <label>Email <b>*</b></label
              ><input
                v-model.trim="detail.email"
                required
                type="email"
                autocomplete="email"
                placeholder="Enter your email"
              />
            </div>
            <div class="charter-field">
              <label>Phone <b>*</b></label
              ><input
                v-model.trim="detail.phone"
                required
                type="tel"
                autocomplete="tel"
                placeholder="Enter your phone number"
              />
            </div>
            <div class="charter-field">
              <label>Company</label
              ><input
                v-model.trim="detail.company"
                autocomplete="organization"
                placeholder="Enter your company name"
              />
            </div>
            <div class="charter-field">
              <label>Have you flown privately before? <b>*</b></label
              ><select v-model="detail.experience" required>
                <option value="">Select an option</option>
                <option>Yes</option>
                <option>No</option>
                <option>Prefer not to say</option>
              </select>
            </div>
            <div class="charter-field details-wide">
              <label>Additional requirements</label
              ><textarea
                v-model.trim="detail.requirements"
                rows="2"
                placeholder="Share any preferences or anything else we should know"
              ></textarea>
            </div>
          </div>
          <p class="tailored-note">
            You’ll receive tailored options by text or email.
          </p>
          <p v-if="error" class="charter-form-status" role="alert">
            {{ error }}
          </p>
          <button class="submit-charter" type="submit" :disabled="busy">
            {{ busy ? "Sending your request…" : "Submit Request" }}
            <span>{{ busy ? "◌" : "→" }}</span>
          </button>
          <p class="charter-privacy">
            No obligation. A charter specialist will review your request and
            follow up with available options.
          </p>
        </section>
      </div>
    </template>
  </form>
</template>
