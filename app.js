/* =========================================================
   Zubo Pets — app.js
   WebGL hero · scroll puppy · GSAP · carousel · counters
   ========================================================= */

/* ---------- Data ---------- */
const SERVICES = [
  { icon: "footprints", name: "Walking", tag: "from ₹1,197/week", desc: "GPS-tracked walks with verified walkers. Get photos, walk duration and distance after every walk via WhatsApp.", price: "₹1,197+", link: "https://www.zubopets.com/book-walking" },
  { icon: "scissors", name: "Grooming", tag: "Bath ₹1,049 · Trim ₹1,199", desc: "Professional bath and trim sessions that keep your pet clean, comfortable and looking their best.", price: "₹1,049+", link: "https://www.zubopets.com/book-grooming" },
  { icon: "graduation-cap", name: "Training", tag: "from ₹749/session", desc: "Professional, positive-reinforcement training led by experienced partners for a calmer, happier pet.", price: "₹749+", link: "https://www.zubopets.com/book-training" },
  { icon: "stethoscope", name: "Vet Care", tag: "Virtual ₹249 · Home ₹849", desc: "On-demand virtual consultations or at-home vet visits whenever your pet needs expert attention.", price: "₹249+", link: "https://www.zubopets.com/book-vet" },
  { icon: "heart-handshake", name: "Companion", tag: "from ₹199/hour", desc: "Caring company for your pet by the hour — perfect for busy days when they shouldn't be alone.", price: "₹199/hr", link: "https://www.zubopets.com/book-companion" },
  { icon: "house", name: "Boarding & Daycare", tag: "Coming soon", desc: "Safe boarding and daycare services are on the way. Join the waitlist to be the first to know.", price: "Soon", link: "https://www.zubopets.com/" },
];

// "Why Zubo Pets" trust points shown in the marquee
const CITIES = [
  { icon: "badge-check", label: "Aadhaar Verified" },
  { icon: "shield-check", label: "₹5,000 Accident Cover" },
  { icon: "award", label: "Trained Partners" },
  { icon: "stethoscope", label: "On-Demand Vet" },
  { icon: "map-pin", label: "Live Tracking" },
  { icon: "message-circle", label: "Prompt Support" },
  { icon: "shield", label: "Police Check" },
  { icon: "heart", label: "1:1 Care" },
];

const TESTIMONIALS = [
  { stars: 5, time: "3 months ago", img: "https://www.zubopets.com/testimonial/mrunal-pet.jpeg", quote: "We're really happy with the service from Zubo Pets. The walkers are warm, attentive, and genuinely seem to enjoy spending time with the dogs, which makes a huge difference. The detailed updates after each walk are a great touch — the photos along with the walk duration and distance help us stay completely in the loop. A smooth, trustworthy and well-managed experience overall.", name: "D V Mrunal", initials: "DV" },
  { stars: 5, time: "3 months ago", img: "https://www.zubopets.com/testimonial/gourav-pet.jpeg", quote: "I am very happy with Zubo Pet's dog walking service. Always on time and very professional. Shares Strava updates and photos during the walk, which is reassuring. Walkers are well-mannered and clearly great with dogs.", name: "Gourav Garg", initials: "GG" },
  { stars: 5, time: "6 months ago", img: "https://www.zubopets.com/testimonial/sandhya-pet.jpeg", quote: "Bheem is a typical GSD who wouldn't spare anyone. We FINALLY found Zubo Pets. The way Hamid and Ayyappadas handled him was incredible — within 30 minutes Bheem was walking with them, and by day 10 he walked happily. Punctual, polite and so professional. Loved the way you tracked the walk and shared it with us!", name: "Sandhya Nayak", initials: "SN" },
  { stars: 5, time: "3 months ago", img: "https://www.zubopets.com/testimonial/rohan-pet.jpeg", quote: "Proper dog walking service. Walker is punctual and flexible with timings. They send regular updates and tracking links which I appreciate. No complaints at all, highly recommended for peace of mind.", name: "Rohan Jain", initials: "RJ" },
  { stars: 5, time: "7 months ago", img: "https://www.zubopets.com/testimonial/vishnu-pet.jpeg", quote: "The walker was clean, neatly dressed and had treats and water. Will recommend their service for anyone who wants the best for their dog. They even picked the poop in bio-degradable bags — something new with walkers.", name: "Vishnu RK", initials: "VR" },
];

const PRICING = [
  { tier: "First Walk Special", price: "₹99", per: " only", feats: ["Limited-time offer (was ₹199)", "One trial walk", "Live tracking + photo updates", "Meet your Zubo Partner"], cta: "Claim Offer", featured: false, link: "https://www.zubopets.com/book-walking" },
  { tier: "1 Walk / Day", price: "₹3,990", per: "/month", feats: ["₹1,197 / week option", "One GPS-tracked walk daily", "Photos, distance & duration", "WhatsApp updates after each walk"], cta: "Choose Plan", featured: true, link: "https://www.zubopets.com/book-walking" },
  { tier: "2 Walks / Day", price: "₹5,485", per: "/month", feats: ["₹1,988 / week option", "Two GPS-tracked walks daily", "Priority scheduling", "₹5,000 accident cover included"], cta: "Choose Plan", featured: false, link: "https://www.zubopets.com/book-walking" },
];

/* ---------- Boot ---------- */
window.addEventListener("DOMContentLoaded", () => {
  buildServices();
  buildCities();
  buildTestimonials();
  buildPricing();

  // render all Lucide icons (data-lucide) into inline SVGs
  if (typeof lucide !== "undefined") lucide.createIcons();

  initNavbar();
  initNavigation();
  initReveal();
  initCounters();
  initCarousel();
  initTiltCards();
  initCustomCursor();
  initPuppy();
  initStory();

  // WebGL only on capable (non-touch) devices
  if (window.matchMedia("(pointer: fine)").matches && typeof THREE !== "undefined") {
    try { initWebGL(); } catch (e) { console.warn("WebGL init failed:", e); }
  }
});

/* =========================================================
   BUILDERS
   ========================================================= */
function buildServices() {
  const grid = document.getElementById("servicesGrid");
  grid.innerHTML = SERVICES.map((s) => `
    <div class="flip-card reveal">
      <div class="flip-inner">
        <div class="flip-face flip-front">
          <div class="svc-icon"><i data-lucide="${s.icon}"></i></div>
          <h3>${s.name}</h3>
          <span class="svc-tag">${s.tag}</span>
          <span class="flip-hint">Hover to learn more ↻</span>
        </div>
        <div class="flip-face flip-back">
          <h3>${s.name}</h3>
          <p>${s.desc}</p>
          <span class="svc-price">${s.price}</span>
          <a href="${s.link}" class="btn btn-primary">Book now</a>
        </div>
      </div>
    </div>`).join("");
}

function buildCities() {
  const track = document.getElementById("marqueeTrack");
  const chips = CITIES.map((c) => `<span class="city-chip"><i data-lucide="${c.icon}"></i> ${c.label}</span>`).join("");
  track.innerHTML = chips + chips; // duplicate for seamless loop
}

/* =========================================================
   WHY ZUBO — story timeline
   The 3 steps from "How It Works":
   01 Book your service → 02 Meet your Zubo Partner →
   03 Greet your happy pet. Loops.
   ========================================================= */
function initStory() {
  const stage = document.getElementById("zuboStory");
  if (!stage || typeof gsap === "undefined") return;

  const caps = [...stage.querySelectorAll(".story-caption")];
  const steps = [...stage.querySelectorAll(".story-step")];
  const far = stage.querySelector(".story-far");
  const world = stage.querySelector(".story-world");
  const actors = stage.querySelector(".story-actors");
  const caretaker = stage.querySelector(".actor-caretaker");
  const dog = stage.querySelector(".actor-dog");
  const leash = stage.querySelector(".actor-leash");
  const heart = stage.querySelector(".dog-heart");
  const phone = stage.querySelector(".story-phone");
  const motto = stage.querySelector(".story-motto");
  const mottoCard = stage.querySelector(".motto-card");

  // highlight the active step + its caption
  const setStep = (i) => {
    caps.forEach((c, n) => c.classList.toggle("on", n === i));
    steps.forEach((s, n) => s.classList.toggle("on", n === i));
  };
  const walking = (on) => stage.classList.toggle("walking", on);

  // Reduced motion: show the final, readable state with the motto.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setStep(2);
    gsap.set(leash, { opacity: 1 });
    gsap.set(caretaker, { x: 0, opacity: 1 });
    gsap.set(motto, { opacity: 1 });
    gsap.set(mottoCard, { y: 0, scale: 1, opacity: 1 });
    return;
  }

  gsap.set(caretaker, { x: 260, opacity: 0 });
  gsap.set(leash, { opacity: 0 });
  gsap.set([far, world], { x: 0 });
  gsap.set(actors, { scaleX: 1, transformOrigin: "50% 100%" });
  gsap.set(heart, { scale: 0, opacity: 0, y: 0 });
  setStep(0);

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, paused: true });

  // ===== STEP 01 — Book your service =====
  tl.set(motto, { opacity: 0 })
    .set(mottoCard, { y: 16, scale: 0.96, opacity: 0 })
    .set(phone, { opacity: 0, scale: 0.9, y: 0 })
    .call(() => { setStep(0); walking(false); })
    .to(phone, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" })
    .to(phone, { y: -8, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 1 })
    .to(phone, { opacity: 0, scale: 0.92, duration: 0.45, ease: "power2.in" }, "+=0.3");

  // ===== STEP 02 — Meet your Zubo Partner (arrive + GPS-tracked walk) =====
  tl.call(() => setStep(1))
    .to(caretaker, { x: 0, opacity: 1, duration: 1.3, ease: "power2.out" })
    .to(dog, { y: -16, duration: 0.18, repeat: 3, yoyo: true, ease: "power1.out" }, "<0.4")
    .to(leash, { opacity: 1, duration: 0.4 }, "-=0.3");

  // walk out (world scrolls left)
  tl.call(() => walking(true), null, "+=0.15")
    .to(far, { x: -300, duration: 4.4, ease: "none" }, "walk")
    .to(world, { x: -760, duration: 4.4, ease: "none" }, "walk");

  // turn around and head home
  tl.to(actors, { scaleX: -1, duration: 0.45, ease: "power1.inOut" })
    .to(far, { x: 0, duration: 4.4, ease: "none" }, "back")
    .to(world, { x: 0, duration: 4.4, ease: "none" }, "back")
    .to(actors, { scaleX: 1, duration: 0.35, ease: "power1.inOut" });

  // ===== STEP 03 — Greet your happy pet (home safe + Zubo motto) =====
  tl.call(() => { setStep(2); walking(false); })
    .fromTo(heart, { scale: 0, opacity: 0, y: 0 }, { scale: 1, opacity: 1, y: -16, duration: 0.6, ease: "back.out(2.2)" }, "-=0.1")
    .to(heart, { y: -34, opacity: 0, duration: 0.9, ease: "power1.in" })
    .to(motto, { opacity: 1, duration: 0.5 }, "-=0.5")
    .to(mottoCard, { y: 0, scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.6)" }, "<")
    .to({}, { duration: 2.2 })
    .to(motto, { opacity: 0, duration: 0.6 })
    .to(mottoCard, { y: -10, opacity: 0, duration: 0.6 }, "<");

  // play only while the section is on screen
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.isIntersecting ? tl.play() : tl.pause())),
      { threshold: 0.2 }
    );
    io.observe(stage);
  } else {
    tl.play();
  }
}

function buildTestimonials() {
  const track = document.getElementById("carouselTrack");
  const dots = document.getElementById("carouselDots");
  track.innerHTML = TESTIMONIALS.map((t) => `
    <div class="tcard">
      <div class="tcard-inner">
        <div class="tcard-media">
          <img src="${t.img}" alt="${t.name}'s pet" loading="lazy" draggable="false" />
        </div>
        <div class="tcard-body">
          <div class="tcard-top">
            <div class="stars">${"\u2605".repeat(t.stars)}</div>
            <span class="tcard-time">${t.time}</span>
          </div>
          <blockquote>“${t.quote}”</blockquote>
          <div class="who">
            <span class="avatar">${t.initials}</span>
            <span class="who-text">
              <span class="who-name">${t.name}</span>
              <span class="who-verified"><i data-lucide="badge-check"></i> Verified review</span>
            </span>
          </div>
        </div>
      </div>
    </div>`).join("");
  dots.innerHTML = TESTIMONIALS.map((_, i) => `<button class="dot${i === 0 ? " active" : ""}" data-i="${i}" aria-label="Go to review ${i + 1}"></button>`).join("");
}

function buildPricing() {
  const grid = document.getElementById("pricingGrid");
  grid.innerHTML = PRICING.map((p) => `
    <div class="price-card reveal${p.featured ? " featured" : ""}">
      <div class="price-tier">${p.tier}</div>
      <div class="price-amount">${p.price}<span>${p.per}</span></div>
      <ul class="price-feats">${p.feats.map((f) => `<li>${f}</li>`).join("")}</ul>
      <a href="${p.link}" class="btn ${p.featured ? "btn-primary" : "btn-dark"}">${p.cta}</a>
    </div>`).join("");
}

/* =========================================================
   NAVBAR — frosted on scroll + mobile toggle
   ========================================================= */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => links.classList.toggle("open"));
}

/* =========================================================
   NAVIGATION — smooth scroll + puppy jump
   ========================================================= */
function initNavigation() {
  if (typeof gsap !== "undefined" && gsap.registerPlugin) {
    gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);
  }

  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      document.getElementById("navLinks").classList.remove("open");
      puppyJump();

      const y = target.getBoundingClientRect().top + window.scrollY - 70;
      if (typeof gsap !== "undefined") {
        gsap.to(window, { duration: 1, scrollTo: y, ease: "power2.inOut" });
      } else {
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    });
  });
}

/* =========================================================
   REVEAL on scroll + section → puppy speech
   ========================================================= */
function initReveal() {
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));

  // section detection for puppy speech bubble
  const sections = document.querySelectorAll("[data-puppy-line]");
  const speechIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting && en.intersectionRatio > 0.4) {
        setPuppyLine(en.target.getAttribute("data-puppy-line"));
      }
    });
  }, { threshold: [0.4, 0.6] });
  sections.forEach((s) => speechIO.observe(s));
}

/* =========================================================
   COUNTERS — count-up on reveal
   ========================================================= */
function initCounters() {
  const nums = document.querySelectorAll(".stat-num");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      io.unobserve(el);
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || "";
      const prefix = el.dataset.prefix || "";
      const isDecimal = el.dataset.decimal === "true";
      const dur = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        let val = target * eased;
        if (isDecimal) {
          el.textContent = prefix + (val / 10).toFixed(1);
        } else {
          el.textContent = prefix + Math.floor(val).toLocaleString() + (p === 1 ? suffix : "");
        }
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = isDecimal ? prefix + (target / 10).toFixed(1) : prefix + Math.floor(target).toLocaleString() + suffix;
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  nums.forEach((n) => io.observe(n));
}

/* =========================================================
   CAROUSEL — manual slide (drag / swipe) + dots
   ========================================================= */
function initCarousel() {
  const track = document.getElementById("carouselTrack");
  const carousel = document.getElementById("carousel");
  const dots = [...document.querySelectorAll("#carouselDots .dot")];
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  let idx = 0;
  const total = TESTIMONIALS.length;
  const step = 100; // each card fills 100% of the clipped track, so slide one full card per step

  const go = (i) => {
    idx = Math.max(0, Math.min(total - 1, i));
    track.style.transform = `translateX(-${idx * step}%)`;
    dots.forEach((d, k) => d.classList.toggle("active", k === idx));
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === total - 1;
  };

  dots.forEach((d) => d.addEventListener("click", () => go(+d.dataset.i)));
  if (prevBtn) prevBtn.addEventListener("click", () => go(idx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => go(idx + 1));

  // Drag / swipe support
  let startX = 0;
  let dragging = false;
  const viewport = carousel.querySelector(".carousel-viewport") || carousel;
  const width = () => viewport.offsetWidth || 1;

  const onDown = (e) => {
    dragging = true;
    startX = (e.touches ? e.touches[0].clientX : e.clientX);
    carousel.classList.add("dragging");
  };
  const onMove = (e) => {
    if (!dragging) return;
    const x = (e.touches ? e.touches[0].clientX : e.clientX);
    const pct = ((x - startX) / width()) * step;
    track.style.transform = `translateX(-${idx * step - pct}%)`;
  };
  const onUp = (e) => {
    if (!dragging) return;
    dragging = false;
    carousel.classList.remove("dragging");
    const x = (e.changedTouches ? e.changedTouches[0].clientX : e.clientX);
    const dx = x - startX;
    const threshold = width() * 0.15;
    if (dx > threshold) go(idx - 1);
    else if (dx < -threshold) go(idx + 1);
    else go(idx);
  };

  carousel.addEventListener("mousedown", onDown);
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
  carousel.addEventListener("touchstart", onDown, { passive: true });
  carousel.addEventListener("touchmove", onMove, { passive: true });
  carousel.addEventListener("touchend", onUp);

  go(0);
}

/* =========================================================
   PRICING — 3D tilt from cursor
   ========================================================= */
function initTiltCards() {
  document.querySelectorAll(".price-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const base = card.classList.contains("featured") ? 1.05 : 1;
      card.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) scale(${base + 0.02})`;
    });
    card.addEventListener("mouseleave", () => {
      const base = card.classList.contains("featured") ? "scale(1.05)" : "scale(1)";
      card.style.transform = `perspective(900px) rotateY(0) rotateX(0) ${base}`;
    });
  });
}

/* =========================================================
   CUSTOM CURSOR — paw print
   ========================================================= */
function initCustomCursor() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const cursor = document.getElementById("cursor");
  let x = 0, y = 0, cx = 0, cy = 0;
  document.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });
  document.addEventListener("mousedown", () => cursor.classList.add("click"));
  document.addEventListener("mouseup", () => cursor.classList.remove("click"));
  const loop = () => {
    cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)${cursor.classList.contains("click") ? " scale(1.6) rotate(-20deg)" : ""}`;
    requestAnimationFrame(loop);
  };
  loop();
  document.querySelectorAll("a, button, .flip-card").forEach((el) => {
    el.addEventListener("mouseenter", () => (cursor.style.opacity = "0.6"));
    el.addEventListener("mouseleave", () => (cursor.style.opacity = "1"));
  });
}

/* =========================================================
   THE SCROLL PUPPY — state machine
   ========================================================= */
let puppyState = "idle";
let puppyJumping = false;
let lastSpeech = "";

function initPuppy() {
  const wrap = document.getElementById("puppyWrap");
  const trail = document.getElementById("pawTrail");
  setPuppyState("idle");
  setTimeout(() => setPuppyLine("Woof! Let's explore! \u{1F43E}"), 600);

  const MIN_POS = 4;          // % from left
  const MAX_POS = 86;         // % from left
  let lastScroll = window.scrollY;
  let pos = MIN_POS;          // current % from left
  let idleTimer;
  let lastPawTime = 0;

  // upper bound (% from left) that keeps the whole dog on screen,
  // accounting for its real width — never goes beyond the viewport
  const maxPos = () => {
    const vw = window.innerWidth;
    const w = wrap.getBoundingClientRect().width || 0;
    const edgeMargin = 8; // px gap from the right edge
    const limit = ((vw - w - edgeMargin) / vw) * 100;
    return Math.max(MIN_POS, Math.min(MAX_POS, limit));
  };

  // map the page scroll progress (0..1) to the puppy's horizontal position,
  // so the dog moves in proportion to how much of the page has been explored
  const progressToPos = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    return MIN_POS + progress * (maxPos() - MIN_POS);
  };

  // place the puppy at the right spot for the initial scroll position
  pos = progressToPos();
  wrap.style.left = pos + "%";

  const onScroll = () => {
    const cur = window.scrollY;
    const delta = cur - lastScroll;
    lastScroll = cur;
    if (puppyJumping) return;

    const speed = Math.abs(delta);
    if (speed < 1) return;

    // direction: scroll down -> puppy moves right; scroll up -> moves left
    const dir = delta > 0 ? 1 : -1;
    wrap.classList.toggle("face-left", dir < 0);

    // position is tied to scroll progress, not scroll speed
    pos = progressToPos();
    wrap.style.left = pos + "%";

    // state reflects how briskly you're scrolling (animation only, not distance)
    if (speed > 6) setPuppyState("running");
    else setPuppyState("walking");

    // paw trail (throttled)
    const now = performance.now();
    if (now - lastPawTime > 120 && speed > 4) {
      dropPaw(trail, pos, dir);
      lastPawTime = now;
    }

    // return to idle after pause
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { if (!puppyJumping) setPuppyState("idle"); }, 350);
  };

  window.addEventListener("scroll", onScroll, { passive: true });

  // keep the dog within the viewport when the window is resized
  window.addEventListener("resize", () => {
    if (puppyJumping) return;
    pos = progressToPos();
    wrap.style.left = pos + "%";
  }, { passive: true });
}

function setPuppyState(state) {
  if (puppyJumping && state !== "jumping") return;
  if (puppyState === state) return;
  puppyState = state;
  const wrap = document.getElementById("puppyWrap");
  wrap.classList.remove("state-idle", "state-running", "state-walking", "state-jumping");
  wrap.classList.add("state-" + state);
}

function setPuppyLine(line) {
  if (!line || line === lastSpeech) return;
  lastSpeech = line;
  const bubble = document.getElementById("speechBubble");
  bubble.classList.remove("show");
  setTimeout(() => {
    bubble.textContent = line;
    bubble.classList.add("show");
  }, 180);
  // auto-hide after a while
  clearTimeout(bubble._t);
  bubble._t = setTimeout(() => bubble.classList.remove("show"), 3200);
}

function puppyJump() {
  const wrap = document.getElementById("puppyWrap");
  puppyJumping = true;
  setPuppyState("jumping");
  setPuppyLine("Wheee! \u{1F436}");
  setTimeout(() => {
    puppyJumping = false;
    setPuppyState("idle");
  }, 620);
}

function dropPaw(trail, posPercent, dir) {
  const paw = document.createElement("span");
  paw.className = "paw";
  const xPx = (posPercent / 100) * window.innerWidth + (Math.random() * 30 - 15);
  paw.style.left = xPx + "px";
  paw.style.bottom = 10 + Math.random() * 14 + "px";
  paw.style.setProperty("--r", (dir < 0 ? -1 : 1) * (10 + Math.random() * 20) + "deg");
  trail.appendChild(paw);
  setTimeout(() => paw.remove(), 1600);
}

/* =========================================================
   WEBGL HERO — Three.js paw-particle field
   ========================================================= */
function initWebGL() {
  const canvas = document.getElementById("heroCanvas");
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0b2122, 0.05);

  const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 18;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // paw-print sprite texture (drawn on a canvas)
  const pawTex = makePawTexture();

  const COLORS = [0x12b5a6, 0xf5b942, 0x6fd6cc, 0xffffff];
  const group = new THREE.Group();
  const COUNT = 520;
  const sprites = [];

  for (let i = 0; i < COUNT; i++) {
    const mat = new THREE.SpriteMaterial({
      map: pawTex,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      transparent: true,
      opacity: 0.5 + Math.random() * 0.4,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set((Math.random() - 0.5) * 60, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 50);
    const s = 0.4 + Math.random() * 1.1;
    sp.scale.set(s, s, s);
    sp.userData = {
      drift: 0.002 + Math.random() * 0.01,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.3 + Math.random() * 0.7,
    };
    group.add(sp);
    sprites.push(sp);
  }
  scene.add(group);

  // mouse parallax
  let mx = 0, my = 0, tmx = 0, tmy = 0;
  window.addEventListener("mousemove", (e) => {
    tmx = (e.clientX / window.innerWidth - 0.5);
    tmy = (e.clientY / window.innerHeight - 0.5);
  });

  const clock = new THREE.Clock();
  function animate() {
    const t = clock.getElapsedTime();
    sprites.forEach((sp) => {
      sp.position.y += sp.userData.drift;
      sp.position.x += Math.sin(t * sp.userData.swaySpeed + sp.userData.sway) * 0.004;
      if (sp.position.y > 22) sp.position.y = -22;
    });
    group.rotation.y = t * 0.02;

    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;
    camera.position.x = mx * 6;
    camera.position.y = -my * 4;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

/* draw a paw print onto a canvas → THREE texture */
function makePawTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  const pad = (cx, cy, r) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); };
  // main pad
  ctx.beginPath();
  ctx.ellipse(64, 82, 26, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  // toes
  pad(40, 46, 12);
  pad(64, 38, 13);
  pad(88, 46, 12);
  pad(104, 70, 10);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}
