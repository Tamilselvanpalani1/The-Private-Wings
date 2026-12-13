<script setup>
import { computed, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const busy = ref(false);
const sent = ref(false);
const failure = ref("");
const today = new Date().toISOString().slice(0, 10);
const form = ref({
  name: "",
  email: "",
  phone: "",
  company: "",
  service: route.query.service || "",
  tripType: "One way",
  departure: route.query.route?.split(" to ")[0] || "",
  destination: route.query.route?.split(" to ")[1] || "",
  departureDate: route.query.date || "",
  returnDate: "",
  passengers: "",
  aircraftPreference: route.query.aircraft || "",
  requirements: "",
  privateFlyingExperience: "",
  consent: false,
});
const minReturn = computed(() => form.value.departureDate || today);

async function submit() {
  busy.value = true;
  failure.value = "";
  try {
    const data = { ...form.value, consent: undefined };
    for (const key of [
      "company",
      "departure",
      "destination",
      "departureDate",
      "returnDate",
      "passengers",
      "aircraftPreference",
      "requirements",
      "privateFlyingExperience",
    ])
      if (!data[key]) delete data[key];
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
        "The enquiry could not be delivered. Please try again or contact our team directly.",
      );
    sent.value = true;
  } catch (error) {
    failure.value =
      error.message || "The enquiry could not be delivered. Please try again.";
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <form v-if="!sent" class="form-panel enquiry-form" @submit.prevent="submit">
    <div class="form-grid">
      <div class="field">
        <label for="fullName">Full name *</label
        ><input
          id="fullName"
          v-model.trim="form.name"
          name="name"
          autocomplete="name"
          required
        />
      </div>
      <div class="field">
        <label for="mobile">Mobile number *</label
        ><input
          id="mobile"
          v-model.trim="form.phone"
          name="mobile"
          type="tel"
          autocomplete="tel"
          required
        />
      </div>
      <div class="field">
        <label for="email">Email address *</label
        ><input
          id="email"
          v-model.trim="form.email"
          name="email"
          type="email"
          autocomplete="email"
          required
        />
      </div>
      <div class="field">
        <label for="serviceRequired">Service required *</label
        ><select
          id="serviceRequired"
          v-model="form.service"
          name="service"
          required
        >
          <option value="">Select a service</option>
          <option>Private Jet Charter</option>
          <option>Empty Leg</option>
          <option>Air Ambulance</option>
          <option>Pet Travel</option>
          <option>Yacht Charter</option>
          <option>Ground Transportation</option>
          <option>Other Concierge Services</option>
        </select>
      </div>
      <div class="field">
        <label for="departure">Departure location</label
        ><input
          id="departure"
          v-model.trim="form.departure"
          name="departure"
          placeholder="City or airport"
        />
      </div>
      <div class="field">
        <label for="destination">Destination</label
        ><input
          id="destination"
          v-model.trim="form.destination"
          name="destination"
          placeholder="City or airport"
        />
      </div>
      <div class="field">
        <label for="date">Departure date</label
        ><input
          id="date"
          v-model="form.departureDate"
          name="date"
          type="date"
          :min="today"
        />
      </div>
      <div class="field">
        <label for="returnDate">Return date (optional)</label
        ><input
          id="returnDate"
          v-model="form.returnDate"
          name="returnDate"
          type="date"
          :min="minReturn"
        />
      </div>
      <div class="field">
        <label for="passengers">Number of passengers</label
        ><input
          id="passengers"
          v-model.number="form.passengers"
          name="passengers"
          type="number"
          min="1"
          max="100"
        />
      </div>
      <div class="field">
        <label for="aircraft">Aircraft preference (optional)</label
        ><input
          id="aircraft"
          v-model.trim="form.aircraftPreference"
          name="aircraft"
          placeholder="Model or category"
        />
      </div>
      <div class="field field-wide">
        <label for="requirements">Additional requirements</label
        ><textarea
          id="requirements"
          v-model.trim="form.requirements"
          name="requirements"
          placeholder="Tell us about preferences or special requirements"
        ></textarea>
      </div>
      <div class="field field-wide">
        <label
          style="
            display: flex;
            gap: 10px;
            align-items: flex-start;
            text-transform: none;
            letter-spacing: 0;
            font-size: 11px;
          "
          ><input
            v-model="form.consent"
            type="checkbox"
            required
            style="width: auto; margin: 2px 0"
          />I agree that The Private Wings may use these details to respond to
          this enquiry.</label
        >
      </div>
      <div class="field field-wide">
        <button class="btn btn-dark" type="submit" :disabled="busy">
          {{ busy ? "Sending your enquiry…" : "Submit enquiry ↗" }}
        </button>
        <div v-if="failure" class="form-success" role="alert">
          {{ failure }}
        </div>
        <div class="form-success" aria-live="polite"></div>
        <div class="form-demo">
          Your details will be used only to respond to this enquiry. Options and
          arrangements remain subject to provider confirmation.
        </div>
      </div>
    </div>
  </form>
  <div v-else class="form-success" role="status">
    <span class="eyebrow">REQUEST RECEIVED</span>
    <h3>Thank you for getting in touch.</h3>
    <p>
      Your enquiry has been recorded for our team to review. We will follow up
      using the contact details you provided.
    </p>
  </div>
</template>
