// shortcut: WhatsApp keys stay hidden until a number is set here (digits with country code, e.g. "919800000000").
const WHATSAPP_NUMBER = "916302768485";

const INSTAGRAM_DM_URL = "https://ig.me/m/capture_crew_hh";
const ALL_SERVICES = [
  "Cinematic shoots",
  "Instagram reels",
  "Event coverage",
  "Brand and commercial shoots",
  "Portrait shoots",
  "Editing and color",
  "Content strategy",
  "iPhone 17 Pro Max style shoots",
];

const CHANNELS = {
  actress: {
    label: "CH1 Actress",
    clips: [
      "./assets/videos/actress/actress-01.mp4",
      "./assets/videos/actress/actress-02.mp4",
      "./assets/videos/actress/actress-03.mp4",
      "./assets/videos/actress/actress-04.mp4",
    ],
  },
  influencer: {
    label: "CH2 Influencer",
    clips: ["./assets/videos/influencers/influencer-01.mp4", "./assets/videos/influencers/influencer-02.mp4"],
  },
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (window.lucide) {
  window.lucide.createIcons({ attrs: { "aria-hidden": "true", focusable: "false" } });
}

const year = $("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

/* ---------- Header + menu ---------- */
const header = $("[data-header]");
const navToggle = $("[data-nav-toggle]");
const siteNav = $("[data-site-nav]");

function setMenu(open) {
  if (!siteNav || !navToggle) return;
  siteNav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

navToggle?.addEventListener("click", () => setMenu(!siteNav.classList.contains("is-open")));
siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav?.classList.contains("is-open")) {
    setMenu(false);
    navToggle?.focus();
  }
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 860) setMenu(false);
});

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 8);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* ---------- DM message ---------- */
const serviceKeys = $$("[data-service]");
const messagePreview = $("[data-message-preview]");
const selectedCount = $("[data-selected-count]");
const statusLine = $("[data-instagram-status]");

function selectedServices() {
  return serviceKeys.filter((key) => key.getAttribute("aria-pressed") === "true").map((key) => key.dataset.service);
}

function buildMessage() {
  const picked = selectedServices();
  const list = picked.length ? picked : ALL_SERVICES;
  return [
    "Hi Capture Crew, I want to know about your services.",
    picked.length ? "I want to book:" : "I am interested in:",
    ...list.map((name) => `- ${name}`),
    "Please share your packages, availability, and booking details.",
  ].join("\n");
}

function renderMessage() {
  const count = selectedServices().length;
  if (selectedCount) {
    selectedCount.textContent = count ? `${count} key${count === 1 ? "" : "s"} lit` : "No keys lit";
    selectedCount.classList.toggle("is-lit", count > 0);
  }
  if (messagePreview) messagePreview.textContent = buildMessage();
  updateWhatsAppLinks();
}

// The LCD reads out what the key under the pointer (or focus) covers.
const keyInfo = $("[data-key-info]");
const keyInfoDefault = keyInfo?.textContent ?? "";
function showKeyInfo(key) {
  if (!keyInfo) return;
  keyInfo.textContent = key ? `${$("strong", key).textContent}: ${$("[data-key-desc]", key).textContent}` : keyInfoDefault;
}

serviceKeys.forEach((key) => {
  key.addEventListener("click", () => {
    key.setAttribute("aria-pressed", String(key.getAttribute("aria-pressed") !== "true"));
    renderMessage();
    showKeyInfo(key);
  });
  key.addEventListener("pointerenter", () => showKeyInfo(key));
  key.addEventListener("focus", () => showKeyInfo(key));
  key.addEventListener("pointerleave", () => showKeyInfo(document.activeElement?.closest?.("[data-service]")));
  key.addEventListener("blur", () => showKeyInfo(null));
});

$("[data-clear-services]")?.addEventListener("click", () => {
  serviceKeys.forEach((key) => key.setAttribute("aria-pressed", "false"));
  renderMessage();
});

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.append(area);
  area.select();
  try {
    return document.execCommand("copy");
  } finally {
    area.remove();
  }
}

async function openInstagramDm(event) {
  event.preventDefault();
  // Open the tab synchronously so pop-up blockers allow it, then copy.
  const dmWindow = window.open("", "_blank");
  if (dmWindow) dmWindow.opener = null;

  let copied = false;
  try {
    copied = await copyText(buildMessage());
  } catch {
    copied = false;
  }
  if (statusLine) {
    statusLine.textContent = copied
      ? "Message copied. Paste it into the Instagram DM that just opened."
      : "Instagram DM is opening. Tell us which shoot you want and your date.";
  }

  if (dmWindow) dmWindow.location.href = INSTAGRAM_DM_URL;
  else window.location.href = INSTAGRAM_DM_URL;
}

$$("[data-instagram-dm]").forEach((link) => link.addEventListener("click", openInstagramDm));

function updateWhatsAppLinks() {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  $$("[data-whatsapp]").forEach((link) => {
    link.hidden = !digits;
    if (digits) link.href = `https://wa.me/${digits}?text=${encodeURIComponent(buildMessage())}`;
  });
}

renderMessage();

/* ---------- The deck ---------- */
const deck = $("[data-deck]");
const deckVideo = $("[data-deck-video]");
const knob = $("[data-knob]");
const playKey = $("[data-deck-play]");
const readoutChannel = $("[data-readout-channel]");
const readoutClip = $("[data-readout-clip]");
const readoutTime = $("[data-readout-time]");
const channelKeys = $$("[data-channel]");

const deckState = { channel: "influencer", clip: 0, playing: !reducedMotion.matches };
const KNOB_STEP = 48; // degrees per detent

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds || 0));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function renderDeck() {
  const channel = CHANNELS[deckState.channel];
  const total = channel.clips.length;
  if (readoutChannel) readoutChannel.textContent = channel.label;
  if (readoutClip) readoutClip.textContent = `Clip ${deckState.clip + 1}/${total}`;
  channelKeys.forEach((key) => key.setAttribute("aria-pressed", String(key.dataset.channel === deckState.channel)));
  if (knob) {
    knob.style.setProperty("--knob-turn", `${deckState.clip * KNOB_STEP - ((total - 1) * KNOB_STEP) / 2}deg`);
    knob.setAttribute("aria-valuemax", String(total));
    knob.setAttribute("aria-valuenow", String(deckState.clip + 1));
    knob.setAttribute("aria-valuetext", `Clip ${deckState.clip + 1} of ${total}`);
  }
  if (playKey) {
    playKey.dataset.state = deckState.playing ? "playing" : "paused";
    playKey.setAttribute("aria-label", deckState.playing ? "Pause reel" : "Play reel");
  }
  deck?.classList.toggle("is-paused", !deckState.playing);
}

function playDeck() {
  if (!deckVideo) return;
  const request = deckVideo.play();
  request?.catch(() => {
    deckState.playing = false;
    renderDeck();
  });
}

function loadClip() {
  if (!deckVideo) return;
  const src = CHANNELS[deckState.channel].clips[deckState.clip];
  deck?.classList.add("is-switching");
  window.setTimeout(() => {
    deckVideo.poster = src.replace(/\/[a-z]+\/([a-z]+-\d+)\.mp4$/, "/posters/$1.jpg");
    deckVideo.src = src;
    deckVideo.load();
    if (deckState.playing) playDeck();
    deck?.classList.remove("is-switching");
  }, reducedMotion.matches ? 0 : 140);
  renderDeck();
}

function setClip(index) {
  const total = CHANNELS[deckState.channel].clips.length;
  const next = Math.min(total - 1, Math.max(0, index));
  if (next === deckState.clip) return renderDeck();
  deckState.clip = next;
  loadClip();
}

function stepClip(delta) {
  const total = CHANNELS[deckState.channel].clips.length;
  deckState.clip = (deckState.clip + delta + total) % total;
  loadClip();
}

channelKeys.forEach((key) => {
  key.addEventListener("click", () => {
    if (key.dataset.channel === deckState.channel) return;
    deckState.channel = key.dataset.channel;
    deckState.clip = 0;
    loadClip();
  });
});

$("[data-deck-prev]")?.addEventListener("click", () => stepClip(-1));
$("[data-deck-next]")?.addEventListener("click", () => stepClip(1));
playKey?.addEventListener("click", () => {
  deckState.playing = !deckState.playing;
  if (deckState.playing) playDeck();
  else deckVideo?.pause();
  renderDeck();
});

deckVideo?.addEventListener("timeupdate", () => {
  if (readoutTime) readoutTime.textContent = formatTime(deckVideo.currentTime);
});

// Knob: drag around its centre; every KNOB_STEP degrees is one detent (one clip).
if (knob) {
  let dragging = null;

  const angleFrom = (event) => {
    const box = knob.getBoundingClientRect();
    return (Math.atan2(event.clientY - (box.top + box.height / 2), event.clientX - (box.left + box.width / 2)) * 180) / Math.PI;
  };

  knob.addEventListener("pointerdown", (event) => {
    if (dragging) return;
    knob.setPointerCapture(event.pointerId);
    dragging = { id: event.pointerId, last: angleFrom(event), travel: 0, moved: 0 };
    knob.classList.add("is-grabbed");
  });

  knob.addEventListener("pointermove", (event) => {
    if (!dragging || event.pointerId !== dragging.id) return;
    const angle = angleFrom(event);
    let delta = angle - dragging.last;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    dragging.last = angle;
    dragging.travel += delta;
    dragging.moved += Math.abs(delta);
    if (Math.abs(dragging.travel) >= KNOB_STEP * 0.6) {
      setClip(deckState.clip + Math.sign(dragging.travel));
      dragging.travel = 0;
    }
  });

  const release = (event) => {
    if (!dragging || event.pointerId !== dragging.id) return;
    // A tap without travel advances one clip.
    if (dragging.moved < 6 && event.type === "pointerup") stepClip(1);
    dragging = null;
    knob.classList.remove("is-grabbed");
  };
  knob.addEventListener("pointerup", release);
  knob.addEventListener("pointercancel", release);

  knob.addEventListener("keydown", (event) => {
    const total = CHANNELS[deckState.channel].clips.length;
    const map = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };
    if (event.key in map) setClip(deckState.clip + map[event.key]);
    else if (event.key === "Home") setClip(0);
    else if (event.key === "End") setClip(total - 1);
    else return;
    event.preventDefault();
  });
}

renderDeck();
if (deckState.playing) playDeck();
reducedMotion.addEventListener?.("change", () => {
  if (reducedMotion.matches && deckState.playing) {
    deckState.playing = false;
    deckVideo?.pause();
    renderDeck();
  }
});

// Pause the deck while it is off screen or the tab is hidden; resume if the visitor had it playing.
let deckVisible = true;
function syncDeckPlayback() {
  if (!deckVideo) return;
  if (deckState.playing && deckVisible && !document.hidden) playDeck();
  else deckVideo.pause();
}
if ("IntersectionObserver" in window && deck) {
  new IntersectionObserver(([entry]) => {
    deckVisible = entry.isIntersecting;
    syncDeckPlayback();
  }).observe(deck);
}
document.addEventListener("visibilitychange", syncDeckPlayback);

// Phones: the fixed Book bar waits until the deck controls have scrolled away (it would cover them)
// and hides while the hero's own Book key is on screen, so it never shows twice.
const heroBook = $(".deck-actions .key-red");
const deckControls = $(".deck-controls");
if (heroBook && deckControls && "IntersectionObserver" in window) {
  const seen = new Map();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => seen.set(entry.target, entry.isIntersecting));
    document.body.classList.toggle("hero-cta-visible", Boolean(seen.get(heroBook) || seen.get(deckControls)));
  });
  io.observe(heroBook);
  io.observe(deckControls);
}

/* ---------- Reel rail ---------- */
const rail = $("[data-rail]");
function scrollRail(direction) {
  if (!rail) return;
  const tape = $(".tape", rail);
  const step = tape ? tape.getBoundingClientRect().width + 20 : rail.clientWidth * 0.8;
  rail.scrollBy({ left: direction * step, behavior: reducedMotion.matches ? "auto" : "smooth" });
}
$("[data-rail-prev]")?.addEventListener("click", () => scrollRail(-1));
$("[data-rail-next]")?.addEventListener("click", () => scrollRail(1));

/* ---------- Tapes: one plays at a time, with the deck's own keys ---------- */
const tapes = $$(".tape").map((tape) => ({
  tape,
  video: $("video", tape),
  play: $("[data-tape-play]", tape),
  sound: $("[data-tape-sound]", tape),
  time: $("[data-tape-time]", tape),
  ratio: 0,
  held: false, // visitor paused it; don't autoplay it again until it leaves view
}));
let chosenTape = null; // a tape the visitor started themselves

function playTape(item) {
  tapes.forEach((other) => other !== item && other.video.pause());
  item.video.play().catch(() => {});
}

function syncTapes() {
  if (document.hidden) return tapes.forEach((item) => item.video.pause());
  if (chosenTape && chosenTape.ratio > 0) return playTape(chosenTape);
  chosenTape = null;
  if (reducedMotion.matches) return;
  const best = tapes.filter((item) => !item.held && item.ratio > 0.55).sort((a, b) => b.ratio - a.ratio)[0];
  if (best) playTape(best);
  else tapes.forEach((item) => item.video.pause());
}

tapes.forEach((item) => {
  const label = item.video.getAttribute("aria-label").toLowerCase();
  item.video.addEventListener("play", () => {
    item.tape.classList.add("is-playing");
    item.play.dataset.state = "playing";
    item.play.setAttribute("aria-label", `Pause ${label}`);
  });
  item.video.addEventListener("pause", () => {
    item.tape.classList.remove("is-playing");
    item.play.dataset.state = "paused";
    item.play.setAttribute("aria-label", `Play ${label}`);
  });
  item.video.addEventListener("timeupdate", () => {
    item.time.textContent = formatTime(item.video.currentTime);
  });

  item.play.addEventListener("click", () => {
    if (item.video.paused) {
      item.held = false;
      chosenTape = item;
      playTape(item);
    } else {
      item.held = true;
      if (chosenTape === item) chosenTape = null;
      item.video.pause();
    }
  });

  item.sound.addEventListener("click", () => {
    const soundOn = item.video.muted;
    // Only one tape is ever audible.
    tapes.forEach((other) => {
      other.video.muted = true;
      other.sound.setAttribute("aria-pressed", "false");
      other.sound.setAttribute("aria-label", `Sound on for ${other.video.getAttribute("aria-label").toLowerCase()}`);
    });
    if (soundOn) {
      item.video.muted = false;
      item.sound.setAttribute("aria-pressed", "true");
      item.sound.setAttribute("aria-label", `Sound off for ${label}`);
      item.held = false;
      chosenTape = item;
      playTape(item);
    }
  });
});

if (tapes.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const item = tapes.find((t) => t.video === entry.target);
        item.ratio = entry.intersectionRatio;
        if (item.ratio === 0) item.held = false;
      });
      syncTapes();
    },
    { threshold: [0, 0.25, 0.55, 0.75, 1] },
  );
  tapes.forEach((item) => observer.observe(item.video));
  document.addEventListener("visibilitychange", syncTapes);
}
