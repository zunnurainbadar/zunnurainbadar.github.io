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
// [name, simpleicons slug (or null for a text glyph)]
const skills = {
  Backend: {
    note: "Where I spend most of my time.",
    items: [["Node.js", "nodedotjs"], ["NestJS", "nestjs"], ["Express", "express"], ["GraphQL", "graphql"],
      ["REST APIs", null, "{ }"], ["WebSockets", null, "⇄"], ["Server-Sent Events", null, "⇢"], ["BullMQ", null, "≡"]],
  },
  "Data & Messaging": {
    note: "Transactional stores, analytics and the streams in between.",
    items: [["PostgreSQL", "postgresql"], ["ClickHouse", "clickhouse"], ["Redis", "redis"], ["MongoDB", "mongodb"],
      ["Apache Kafka", "apachekafka"], ["BigQuery", "googlebigquery"], ["Firebase", "firebase"], ["MQTT", "mqtt"]],
  },
  Architecture: {
    note: "The decisions that are expensive to change later.",
    items: [["System design", null, "◇"], ["Multi-tenancy", null, "⊞"], ["Event-driven design", null, "↯"], ["Queue-based processing", null, "⇶"],
      ["Data modeling", null, "⊟"], ["API design", null, "/api"]],
  },
  Languages: {
    note: "TypeScript day to day, Go when throughput matters.",
    items: [["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Go", "go"], ["Python", "python"]],
  },
  "Frontend & Mobile": {
    note: "Enough to ship the whole feature end to end.",
    items: [["React", "react"], ["Next.js", "nextdotjs"], ["Angular", "angular"], ["React Native", "react"], ["Ionic", "ionic"]],
  },
  "Cloud & DevOps": {
    note: "Getting it running and keeping it running.",
    items: [["Docker", "docker"], ["Kubernetes", "kubernetes"], ["AWS", null, "aws"], ["Google Cloud", "googlecloud"],
      ["Nginx", "nginx"], ["Jenkins", "jenkins"], ["Nx", "nx"]],
  },
  "DNS & Networking": {
    note: "From the Atrios years.",
    items: [["dnsdist", null, "dist"], ["PowerDNS", null, "pdns"], ["Knot DNS", null, "knot"]],
  },
  "AI-assisted dev": {
    note: "Agents for code generation, review and debugging; I own the design.",
    items: [["Claude Code", "claude"], ["OpenAI Codex", null, ">_"], ["Cursor", "cursor"], ["MCP", null, "mcp"]],
  },
};

const tabsEl = document.getElementById("skill-tabs");
const panelEl = document.getElementById("skill-panel");

// every icon sits in the same fixed box, logo or text symbol
function glyph(name, sym) {
  const g = document.createElement("span");
  g.className = "ico";
  g.textContent = sym || name.replace(/[^A-Za-z ]/g, "").split(" ").map((w) => w[0]).join("").slice(0, 2);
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
  items.forEach(([name, slug, sym]) => {
    const t = document.createElement("div");
    t.className = "tile";
    if (slug) {
      const box = document.createElement("span");
      box.className = "ico";
      const img = document.createElement("img");
      img.src = `https://cdn.simpleicons.org/${slug}/74c4a8`;
      img.alt = "";
      img.loading = "lazy";
      img.onerror = () => box.replaceWith(glyph(name, sym));
      box.appendChild(img);
      t.appendChild(box);
    } else {
      t.appendChild(glyph(name, sym));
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
emailjs.init({ publicKey: "RnKgl-QWNJm7SIicv" });
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = form.querySelector("button");
  btn.disabled = true;
  status.textContent = "Sending...";
  emailjs.sendForm("service_2uxbbvq", "template_u2we6la", form).then(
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
