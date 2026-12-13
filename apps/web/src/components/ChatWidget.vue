<script setup>
import { computed, nextTick, onMounted, ref } from "vue";
import { demoPages, serviceCards } from "../content";

const open = ref(false);
const draft = ref("");
const busy = ref(false);
const feed = ref(null);
const input = ref(null);
const launcher = ref(null);
const messages = ref([]);
const cmsDocuments = ref([]);
const suggestions = [
  "What services do you offer?",
  "How do empty-leg flights work?",
  "Can I travel with your pet?",
];

const knowledge = computed(() =>
  cmsDocuments.value.length
    ? cmsDocuments.value
    : Object.entries(demoPages).map(([slug, page]) => ({
        title: page.title,
        url: slug === "home" ? "/" : `/${slug}`,
        text: `${page.description || ""} ${(page.layout || []).map((block) => `${block.heading || ""} ${block.body || ""} ${(block.items || []).map((item) => `${item.title || item.question || ""} ${item.answer || item.locations || ""}`).join(" ")}`).join(" ")}`,
      })),
);

const hasAsked = computed(() =>
  messages.value.some((message) => message.from === "user"),
);

onMounted(async () => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_CMS_URL || "http://localhost:3000"}/api/pages?limit=100&depth=2&where[_status][equals]=published`,
    );
    if (!response.ok) return;
    const result = await response.json();
    cmsDocuments.value = (result.docs || []).map((page) => ({
      title: page.title,
      url: page.slug === "home" ? "/" : `/${page.slug}`,
      text: `${page.description || ""} ${(page.layout || []).map((block) => `${block.eyebrow || ""} ${block.heading || ""} ${block.body || ""} ${(block.items || []).map((item) => `${item.title || item.model || item.question || ""} ${item.summary || item.answer || item.locations || item.typicalUse || ""}`).join(" ")}`).join(" ")}`,
    }));
  } catch {
    // Use the static site's bundled content while Payload is unavailable.
  }
});

function normalize(value) {
  return String(value)
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function answer(question) {
  const terms = normalize(question)
    .split(/\s+/)
    .filter((word) => word.length > 2);
  const docs = [
    ...knowledge.value,
    ...serviceCards.map((item) => ({
      title: item.title,
      url: `/${item.slug}`,
      text: `${item.title} ${item.body}`,
    })),
  ];
  const ranked = docs
    .map((doc) => {
      const text = normalize(`${doc.title} ${doc.text}`);
      const score = terms.reduce(
        (total, term) => total + (text.includes(term) ? 1 : 0),
        0,
      );
      return { ...doc, score };
    })
    .filter((doc) => doc.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!ranked.length || ranked[0].score < Math.min(2, terms.length)) {
    return {
      text: "I couldn’t find a reliable answer to that in the website content. Please contact our team and they can help with your specific request.",
      sources: [{ title: "Contact our team", url: "/contact" }],
    };
  }

  const selected = ranked.slice(0, 2);
  const excerpts = selected
    .map((doc) =>
      doc.text.split(/[.!?]/).filter(Boolean).slice(0, 2).join(". "),
    )
    .filter(Boolean);
  return {
    text: excerpts.join(" ") || selected[0].title,
    sources: [
      ...new Map(
        selected.map((doc) => [doc.url, { title: doc.title, url: doc.url }]),
      ).values(),
    ],
  };
}

async function scrollToLatest() {
  await nextTick();
  feed.value?.scrollTo({ top: feed.value.scrollHeight, behavior: "smooth" });
}

async function openChat() {
  if (open.value) {
    open.value = false;
    await nextTick();
    launcher.value?.focus();
    return;
  }
  open.value = true;
  if (!messages.value.length) {
    messages.value.push({
      from: "assistant",
      text: "Hello. Ask me about our services, aircraft guidance, destinations or how to make an enquiry. I’ll look for an answer in the website content.",
      time: new Date(),
    });
  }
  await nextTick();
  input.value?.focus();
}

async function closeChat() {
  open.value = false;
  await nextTick();
  launcher.value?.focus();
}

async function send(value = draft.value) {
  const question = value.trim();
  if (!question || busy.value) return;
  messages.value.push({ from: "user", text: question, time: new Date() });
  draft.value = "";
  busy.value = true;
  await scrollToLatest();
  await new Promise((resolve) => setTimeout(resolve, 420));
  messages.value.push({
    from: "assistant",
    ...answer(question),
    time: new Date(),
  });
  busy.value = false;
  await scrollToLatest();
  input.value?.focus();
}

function resizeInput(event) {
  event.target.style.height = "auto";
  event.target.style.height = `${Math.min(event.target.scrollHeight, 112)}px`;
}

function onInputKeydown(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    send();
  }
}

function time(date) {
  return new Intl.DateTimeFormat([], {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}
</script>

<template>
  <section class="site-chatbot" aria-label="Website assistant">
    <section
      v-if="open"
      id="siteChatPanel"
      class="chat-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="siteChatTitle"
    >
      <header class="chat-header">
        <div class="chat-brand-mark" aria-hidden="true">W</div>
        <div class="chat-header-copy">
          <h2 id="siteChatTitle">The Private Wings</h2>
          <p>Website assistant · answers from our site</p>
        </div>
        <button
          class="chat-close"
          type="button"
          aria-label="Close chat"
          @click="closeChat"
        >
          ×
        </button>
      </header>

      <div
        ref="feed"
        class="chat-messages"
        role="log"
        aria-live="polite"
        aria-relevant="additions text"
      >
        <article
          v-for="(message, index) in messages"
          :key="index"
          :class="['chat-message', `chat-${message.from}`]"
        >
          <p>{{ message.text }}</p>
          <div v-if="message.sources?.length" class="chat-sources">
            <RouterLink
              v-for="source in message.sources"
              :key="source.url"
              :to="source.url"
              @click="closeChat"
            >
              {{ source.title }}
            </RouterLink>
          </div>
          <time :datetime="message.time.toISOString()">{{
            time(message.time)
          }}</time>
        </article>
        <div
          v-if="busy"
          class="chat-typing"
          role="status"
          aria-label="Searching the website"
        >
          <span></span><span></span><span></span><em>Searching the website</em>
        </div>
      </div>

      <div v-if="!hasAsked" class="chat-suggestions">
        <span>Suggested questions</span>
        <button
          v-for="question in suggestions"
          :key="question"
          type="button"
          @click="send(question)"
        >
          {{ question }}
        </button>
      </div>

      <form class="chat-compose" @submit.prevent="send()">
        <label class="visually-hidden" for="siteChatInput"
          >Ask a question about The Private Wings</label
        >
        <textarea
          id="siteChatInput"
          ref="input"
          v-model="draft"
          rows="1"
          maxlength="500"
          placeholder="Ask about our services…"
          @input="resizeInput"
          @keydown="onInputKeydown"
        ></textarea>
        <button
          type="submit"
          aria-label="Send message"
          :disabled="busy || !draft.trim()"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" />
          </svg>
        </button>
      </form>
      <p class="chat-footnote">
        Answers are based on website content. No external AI service is used.
      </p>
    </section>

    <button
      ref="launcher"
      class="chat-launcher"
      type="button"
      :aria-label="
        open
          ? 'Close The Private Wings assistant'
          : 'Open The Private Wings assistant'
      "
      :aria-expanded="open"
      aria-controls="siteChatPanel"
      @click="openChat"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.2-3A7.5 7.5 0 1 1 20 11.5Z"
        />
        <path d="M8 11h8M8 14h5" />
      </svg>
      <span class="chat-launcher-label">Ask our assistant</span>
    </button>
  </section>
</template>
