<script setup>
import { nextTick, onMounted, provide, ref, watch } from "vue";
import { RouterLink, RouterView, useRoute, useRouter } from "vue-router";
import ChatWidget from "./components/ChatWidget.vue";

const route = useRoute();
const router = useRouter();
const menuOpen = ref(false);
const serviceMenuOpen = ref(false);
const charterOpenSignal = ref(0);
const settings = ref({
  tagline: "WHERE TIME MEETS LUXURY",
  footerNote:
    "Independent advisory. All arrangements subject to provider confirmation.",
});
const mainLinks = ref([
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Empty Legs", href: "/empty-legs" },
  { label: "Contact", href: "/contact" },
]);
const services = [
  ["Private Jet Charter", "/private-jet-charter"],
  ["Empty Leg Flights", "/empty-legs"],
  ["Air Ambulance", "/air-ambulance"],
  ["Pet Travel", "/pet-travel"],
  ["Yacht Charter", "/yacht-charter"],
  ["Ground Transportation", "/ground-transportation"],
  ["VIP Concierge", "/vip-concierge"],
];
function waitForCharterForm() {
  if (document.querySelector("#charter-form")) return Promise.resolve();
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (!document.querySelector("#charter-form")) return;
      observer.disconnect();
      window.clearTimeout(timeout);
      resolve();
    });
    observer.observe(document.querySelector("main") || document.body, {
      childList: true,
      subtree: true,
    });
    const timeout = window.setTimeout(() => {
      observer.disconnect();
      resolve();
    }, 5000);
  });
}
function scrollToTopBeforeOpening() {
  if (window.scrollY <= 1) return Promise.resolve();

  return new Promise((resolve) => {
    let timeout;
    const finish = () => {
      window.removeEventListener("scrollend", finish);
      window.clearTimeout(timeout);
      resolve();
    };

    window.addEventListener("scrollend", finish, { once: true });
    timeout = window.setTimeout(finish, 1600);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
async function openCharterForm() {
  menuOpen.value = false;
  serviceMenuOpen.value = false;
  if (route.path !== "/") await router.push("/");
  await nextTick();
  await waitForCharterForm();
  await scrollToTopBeforeOpening();
  charterOpenSignal.value += 1;
}
provide("openCharterForm", openCharterForm);
provide("charterOpenSignal", charterOpenSignal);
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
    serviceMenuOpen.value = false;
  },
);
onMounted(async () => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_CMS_URL || "http://localhost:3000"}/api/globals/site-settings?depth=1`,
    );
    if (!response.ok) return;
    const data = await response.json();
    settings.value = { ...settings.value, ...data };
    if (data.navigation?.length) {
      const primary = new Set(["home", "about", "empty legs", "contact"]);
      const configured = data.navigation.filter((item) =>
        primary.has(String(item.label || "").toLowerCase()),
      );
      if (configured.length) mainLinks.value = configured;
    }
  } catch {
    /* Keep the original static-site navigation while the CMS is offline. */
  }
});
</script>

<template>
  <header class="site-header" id="siteHeader">
    <div class="topline">
      <div class="container">
        <span>Global private aviation &amp; luxury travel solutions</span
        ><span>India&nbsp; · &nbsp;Dubai&nbsp; · &nbsp;Europe</span>
      </div>
    </div>
    <div class="header-main">
      <div class="container header-inner">
        <RouterLink class="brand" to="/"
          ><span class="brand-symbol">W</span
          ><span class="brand-wordmark"
            >THE PRIVATE WINGS<small>{{
              settings.tagline.replace(/\.$/, "").toUpperCase()
            }}</small></span
          ></RouterLink
        >
        <button
          class="mobile-toggle"
          :aria-expanded="menuOpen"
          aria-controls="mainNav"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? "Close" : "Menu" }}
        </button>
        <nav
          :class="['main-nav', { open: menuOpen }]"
          id="mainNav"
          aria-label="Main navigation"
        >
          <RouterLink
            v-for="item in mainLinks.slice(0, 2)"
            :key="item.href"
            :to="item.href"
            >{{ item.label }}</RouterLink
          >
          <div :class="['nav-item', { open: serviceMenuOpen }]">
            <button
              class="nav-trigger"
              :aria-expanded="serviceMenuOpen"
              @click="serviceMenuOpen = !serviceMenuOpen"
            >
              Services&nbsp;⌄
            </button>
            <div class="mega">
              <RouterLink
                v-for="item in services"
                :key="item[1]"
                :to="item[1]"
                >{{ item[0] }}</RouterLink
              >
            </div>
          </div>
          <RouterLink
            v-for="item in mainLinks.slice(2)"
            :key="item.href"
            :to="item.href"
            >{{ item.label }}</RouterLink
          >
          <button
            class="nav-cta nav-cta-button"
            type="button"
            @click="openCharterForm"
          >
            Request a Charter
          </button>
        </nav>
      </div>
    </div>
  </header>
  <main><RouterView /></main>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <RouterLink class="brand" to="/"
            ><span class="brand-symbol">W</span
            ><span class="brand-wordmark"
              >THE PRIVATE WINGS<small>{{
                settings.tagline.replace(/\.$/, "").toUpperCase()
              }}</small></span
            ></RouterLink
          >
          <p style="max-width: 260px; margin-top: 18px">
            Private aviation and luxury travel arrangements, thoughtfully
            coordinated around your journey.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <div class="footer-links">
            <RouterLink to="/about">About us</RouterLink
            ><RouterLink to="/private-jet-charter"
              >Private jet charter</RouterLink
            ><RouterLink to="/empty-legs">Empty leg flights</RouterLink
            ><RouterLink to="/contact">Contact</RouterLink>
          </div>
        </div>
        <div>
          <h3>Our services</h3>
          <div class="footer-links">
            <RouterLink
              v-for="item in services.slice(2)"
              :key="item[1]"
              :to="item[1]"
              >{{ item[0] }}</RouterLink
            >
          </div>
        </div>
        <div>
          <h3>Start a conversation</h3>
          <p>
            Share your route, dates and any preferences. We’ll help explore
            suitable arrangements.
          </p>
          <RouterLink class="small-link" to="/contact"
            >Make an enquiry&nbsp; ↗</RouterLink
          >
        </div>
      </div>
      <div class="footer-bottom">
        <span
          >© {{ new Date().getFullYear() }} THE PRIVATE WINGS ·
          {{ settings.tagline.replace(/\.$/, "").toUpperCase() }}</span
        ><span>{{ settings.footerNote }}</span>
      </div>
    </div>
  </footer>
  <ChatWidget />
</template>
