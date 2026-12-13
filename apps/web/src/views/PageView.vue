<script setup>
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { demoPages } from "../content";
import PageBlocks from "../components/PageBlocks.vue";

const route = useRoute();
const page = ref(null);
const loading = ref(true);
const error = ref(false);
const slug = computed(() => (route.params.pathMatch || []).join("/") || "home");
const api = import.meta.env.VITE_CMS_URL || "http://localhost:3000";
function reloadPage() {
  window.location.reload();
}

watch(
  slug,
  async (value) => {
    loading.value = true;
    error.value = false;
    page.value = null;
    const demo = import.meta.env.DEV ? demoPages[value] : null;
    try {
      const response = await fetch(
        `${api}/api/pages?limit=1&depth=2&where[slug][equals]=${encodeURIComponent(value)}&where[_status][equals]=published`,
      );
      if (!response.ok) throw new Error(`CMS returned ${response.status}`);
      const result = await response.json();
      page.value = result.docs?.[0] || demo || null;
    } catch {
      page.value = demo || null;
      error.value = true;
    } finally {
      loading.value = false;
      if (page.value) {
        document.title = `${page.value.seo?.title || page.value.title} | The Private Wings`;
        const description =
          page.value.seo?.description || page.value.description;
        if (description)
          document
            .querySelector('meta[name="description"]')
            ?.setAttribute("content", description);
      }
    }
  },
  { immediate: true },
);
</script>

<template>
  <div v-if="loading" class="page-loading">
    <span class="spinner"></span> Loading page…
  </div>
  <div v-else-if="page"><PageBlocks :blocks="page.layout || []" /></div>
  <section v-else-if="error" class="not-found shell">
    <span class="eyebrow">CONTENT TEMPORARILY UNAVAILABLE</span>
    <h1>We are having trouble loading this page.</h1>
    <p>Please refresh in a moment or return to the homepage.</p>
    <button class="btn btn-dark" type="button" @click="reloadPage">
      Refresh page
    </button>
  </section>
  <section v-else class="not-found shell">
    <span class="eyebrow">404 · PAGE NOT FOUND</span>
    <h1>This destination is unavailable.</h1>
    <p>The page may have moved, or the address may be incorrect.</p>
    <RouterLink class="btn btn-dark" to="/">Return to the homepage</RouterLink>
  </section>
  <div v-if="error && page" class="cms-notice" role="status">
    Preview mode · showing site content while the CMS is unavailable.
  </div>
</template>
