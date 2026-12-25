// --- mobile menu ---
const burger = document.getElementById("burger");
const links = document.getElementById("nav-links");
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    links.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
});

// --- skills ---
// [name, simpleicons slug or null, fallback line icon key]
// line icons are simple 24x24 strokes, drawn to match the logo size
const icons = {
  braces: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
  swap: '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  broadcast: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>',
  queue: '<rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="16" width="12" height="4" rx="1"/>',
  network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
  schema: '<rect x="2" y="3" width="8" height="7" rx="1"/><rect x="14" y="14" width="8" height="7" rx="1"/><path d="M10 6.5h3a2 2 0 0 1 2 2V14"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  split: '<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.17-2.87L3 3"/><path d="m15 9 6-6"/>',
  server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  terminal: '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',
  plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8"/><path d="M8 11h6"/>',
  puzzle: '<path d="M19.44 7.85c-.49.49-1.06.75-1.71.75a2.4 2.4 0 0 1-2.4-2.4c0-.65.26-1.22.75-1.71L14.5 2.9a1 1 0 0 0-1.41 0L11 5H8a1 1 0 0 0-1 1v3l-2.1 2.1a1 1 0 0 0 0 1.4l1.6 1.6c.5-.5 1.1-.8 1.7-.8a2.4 2.4 0 0 1 2.4 2.4c0 .6-.3 1.2-.8 1.7l1.6 1.6a1 1 0 0 0 1.4 0L16 17v-3h3a1 1 0 0 0 1-1v-3l1.1-1.1a1 1 0 0 0 0-1.4z"/>',
  review: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="m9 10 2 2 4-4"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  outbox: '<path d="M22 13v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5"/><path d="M2 13h5l2 3h6l2-3h5"/><path d="M12 3v9"/><path d="m8 7 4-4 4 4"/>',
};

const skills = {
  Backend: {
    note: "Where I spend most of my time.",
    items: [["Node.js", "nodedotjs"], ["NestJS", "nestjs"], ["Express", "express"], ["GraphQL", "graphql"],
      ["REST APIs", null, "braces"], ["WebSockets", null, "swap"], ["Server-Sent Events", null, "broadcast"]],
  },
  "Data & Messaging": {
    note: "Transactional stores, analytics and the streams in between.",
    items: [["PostgreSQL", "postgresql"], ["ClickHouse", "clickhouse"], ["Redis", "redis"], ["MongoDB", "mongodb"],
      ["Apache Kafka", "apachekafka"], ["BullMQ", null, "queue"], ["BigQuery", "googlebigquery", "schema"], ["Firebase", "firebase"], ["MQTT", "mqtt", "broadcast"]],
  },
  Architecture: {
    note: "The decisions that are expensive to change later.",
    items: [["System design", null, "network"], ["Multi-tenancy", null, "building"], ["Event-driven design", null, "bolt"],
      ["Queue-based processing", null, "queue"], ["Outbox pattern", null, "outbox"], ["Data modeling", null, "schema"], ["API design", null, "route"]],
  },
  Languages: {
    note: "TypeScript day to day, Go when throughput matters.",
    items: [["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Go", "go"], ["Python", "python"]],
  },
  "Frontend & Mobile": {
    note: "Enough to ship the whole feature end to end.",
    items: [["React", "react"], ["Next.js", "nextdotjs"], ["Angular", "angular"], ["React Native", "react"], ["Ionic", "ionic"]],
  },
  "Cloud, DevOps & Tooling": {
    note: "Getting it built, shipped and kept running.",
    items: [["Docker", "docker"], ["Kubernetes", "kubernetes"], ["AWS", null, "cloud"], ["Google Cloud", "googlecloud", "cloud"],
      ["Nginx", "nginx"], ["Jenkins", "jenkins"], ["Nx", "nx"], ["Turborepo", "turborepo"], ["SonarCloud", "sonarqubecloud", "review"], ["Sentry", "sentry", "gauge"]],
  },
  "DNS & Networking": {
    note: "From the Atrios years.",
    items: [["PowerDNS", null, "server"], ["Knot DNS", null, "globe"]],
  },
  "AI-assisted dev": {
    note: "Agents do the typing, and rules, tests and checks keep them honest.",
    items: [["Claude Code", "claude", "terminal"], ["OpenCode", "opencode", "terminal"], ["Cursor", "cursor", "code"], ["MCP", null, "plug"], ["AGENTS.md", null, "book"], ["Agent skills", null, "puzzle"], ["OpenCodeReview", null, "review"], ["Evals", null, "gauge"]],
  },
};

const tabsEl = document.getElementById("skill-tabs");
const panelEl = document.getElementById("skill-panel");

// every icon sits in the same fixed box, logo or line icon
function lineIcon(key) {
  const g = document.createElement("span");
  g.className = "ico";
  g.innerHTML = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key] || icons.code}</svg>`;
  return g;
}

function showSkills(cat) {
  [...tabsEl.children].forEach((b) => b.setAttribute("aria-selected", b.dataset.cat === cat));
  const { note, items } = skills[cat];
  panelEl.innerHTML = "";
  const h = document.createElement("h3");
  h.textContent = cat;
  const p = document.createElement("p");
  p.textContent = note;
  const grid = document.createElement("div");
  grid.className = "tiles";
  items.forEach(([name, slug, iconKey]) => {
    const t = document.createElement("div");
    t.className = "tile";
    if (slug) {
      const box = document.createElement("span");
      box.className = "ico";
      const img = document.createElement("img");
      img.src = `https://cdn.simpleicons.org/${slug}/74c4a8`;
      img.alt = "";
      img.loading = "lazy";
      img.onerror = () => box.replaceWith(lineIcon(iconKey));
      box.appendChild(img);
      t.appendChild(box);
    } else {
      t.appendChild(lineIcon(iconKey));
    }
    t.appendChild(document.createTextNode(name));
    grid.appendChild(t);
  });
  panelEl.append(h, p, grid);
}

Object.entries(skills).forEach(([cat, { items }], i) => {
  const b = document.createElement("button");
  b.className = "skill-tab";
  b.setAttribute("role", "tab");
  b.dataset.cat = cat;
  b.innerHTML = `<span>${cat}</span><small>${items.length}</small>`;
  b.addEventListener("click", () => showSkills(cat));
  tabsEl.appendChild(b);
  if (i === 0) showSkills(cat);
});

// --- contact form (emailjs) ---
// same EmailJS service and contact template as eclipticlink.com
// template variables: {{from_name}}, {{from_email}}, {{message}}
const EMAILJS_PUBLIC_KEY = "XVtXQiGCa0KNZDRZ-";
const EMAILJS_SERVICE_ID = "service_wha4ysx";
const EMAILJS_TEMPLATE_ID = "template_v1yj75d";

emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = form.querySelector("button");
  btn.disabled = true;
  status.textContent = "Sending...";
  const params = {
    from_name: form.full_name.value.trim(),
    from_email: form.email.value.trim(),
    message: "[Sent from zunnurainbadar.github.io]\n\n" + form.message.value.trim(),
  };
  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params).then(
    () => {
      form.reset();
      status.textContent = "Thanks, I'll get back to you soon.";
      btn.disabled = false;
    },
    (err) => {
      console.error(err);
      status.textContent = "That didn't go through. Please email me directly.";
      btn.disabled = false;
    }
  );
});
