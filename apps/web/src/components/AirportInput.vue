<script setup>
import { onBeforeUnmount, ref, watch } from "vue";

const props = defineProps({ modelValue: { type: String, default: "" } });
const emit = defineEmits(["update:modelValue"]);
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
];

const query = ref(props.modelValue);
const open = ref(false);
const loading = ref(false);
const results = ref([]);
let timer;

watch(
  () => props.modelValue,
  (value) => {
    query.value = value;
  },
);
onBeforeUnmount(() => clearTimeout(timer));

function search() {
  open.value = true;
  clearTimeout(timer);
  if (query.value.trim().length < 2) {
    loading.value = false;
    results.value = [];
    return;
  }

  loading.value = true;
  timer = setTimeout(() => {
    const text = query.value.trim().toLowerCase();
    results.value = airports
      .filter((airport) =>
        `${airport.code} ${airport.iata} ${airport.city} ${airport.airport} ${airport.country}`
          .toLowerCase()
          .includes(text),
      )
      .slice(0, 6);
    loading.value = false;
  }, 250);
}

function selectAirport(airport) {
  query.value = `${airport.code} (${airport.iata}), ${airport.city}`;
  emit("update:modelValue", query.value);
  open.value = false;
  loading.value = false;
}
</script>

<template>
  <div class="airport-picker">
    <input
      class="airport-input"
      :value="query"
      role="combobox"
      :aria-expanded="open"
      aria-autocomplete="list"
      autocomplete="off"
      placeholder="Enter city or airport code"
      @input="
        query = $event.target.value;
        emit('update:modelValue', query);
        search();
      "
      @focus="search"
      @keydown.esc="open = false"
    />
    <div v-if="open" class="airport-menu" role="listbox" aria-live="polite">
      <div v-if="loading" class="airport-state">
        <span class="airport-spinner" />Searching airports…
      </div>
      <button
        v-for="airport in results"
        :key="airport.code"
        class="airport-option"
        type="button"
        role="option"
        @click="selectAirport(airport)"
      >
        <span class="airport-flag">✈</span>
        <span class="airport-option-copy"
          ><strong
            >{{ airport.code }} ({{ airport.iata }}), {{ airport.city }}</strong
          ><small>{{ airport.airport }} · {{ airport.country }}</small></span
        >
      </button>
      <div v-if="!loading && query.trim().length < 2" class="airport-state">
        Type at least 2 characters to search airports.
      </div>
      <div v-else-if="!loading && results.length === 0" class="airport-state">
        No matching airport. Try a city or airport code.
      </div>
    </div>
  </div>
</template>
