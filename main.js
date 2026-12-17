import { TOKEN_CONFIG } from "./token-config.js";

/* ---------- Validation ---------- */

const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

/** Decode a base58 string to bytes. Returns null if it contains invalid chars. */
function base58Decode(str) {
  const bytes = [];
  for (const ch of str) {
    const val = B58.indexOf(ch);
    if (val < 0) return null;
    let carry = val;
    for (let i = 0; i < bytes.length; i++) {
      carry += bytes[i] * 58;
      bytes[i] = carry & 0xff;
      carry >>= 8;
    }
    while (carry > 0) {
      bytes.push(carry & 0xff);
      carry >>= 8;
    }
  }
  for (const ch of str) {
    if (ch !== "1") break;
    bytes.push(0);
  }
  return bytes.reverse();
}

/** A Solana address is base58 and decodes to exactly 32 bytes. */
export function isValidSolanaAddress(value) {
  if (typeof value !== "string") return false;
  const v = value.trim();
  if (v.length < 32 || v.length > 44) return false;
  if (!/^[1-9A-HJ-NP-Za-km-z]+$/.test(v)) return false;
  const decoded = base58Decode(v);
  return decoded !== null && decoded.length === 32;
}

function safeHttpsUrl(value) {
  if (!value || typeof value !== "string") return null;
  try {
    const u = new URL(value.trim());
    return u.protocol === "https:" ? u.href : null;
  } catch {
    return null;
  }
}

/* ---------- Config resolution ---------- */

const cfg = { ...TOKEN_CONFIG };
const rawCA = (cfg.contractAddress || "").trim();
const caValid = isValidSolanaAddress(rawCA);
const CA = caValid ? rawCA : "";

if (rawCA && !caValid) {
  console.error(`[FATMAS] contractAddress "${rawCA}" is not a valid Solana address. Buy & copy stay disabled.`);
}

/**
 * Resolve a buy link. A custom URL is only used if it is https AND contains
 * the contract address (so it can't point to another token). Otherwise the
 * official Jupiter / Raydium URL is generated from the CA.
 */
function resolveBuyUrl(custom, fallback) {
  if (!CA) return null;
  const url = safeHttpsUrl(custom);
  if (custom && !url) console.warn(`[FATMAS] Ignored buy URL (must start with https://): ${custom}`);
  if (url && url.includes(CA)) return url;
  if (url) console.warn(`[FATMAS] Buy URL does not contain the contract address, using official link instead: ${url}`);
  return fallback;
}

const buyLinks = {
  jupiter: resolveBuyUrl(cfg.jupiterUrl, `https://jup.ag/swap/SOL-${CA}`),
  raydium: resolveBuyUrl(cfg.raydiumUrl, `https://raydium.io/swap/?inputMint=sol&outputMint=${CA}`)
};

/* ---------- Render ---------- */

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

function setLink(el, url) {
  if (url) {
    el.href = url;
    el.classList.remove("is-disabled");
    el.removeAttribute("aria-disabled");
    el.removeAttribute("tabindex");
  } else {
    el.removeAttribute("href");
    el.classList.add("is-disabled");
    el.setAttribute("aria-disabled", "true");
    el.setAttribute("tabindex", "-1");
  }
}

function render() {
  // Simple text values
  const fallbacks = { totalSupply: "Coming soon" };
  $$("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    const val = (cfg[key] ?? "").toString().trim();
    el.textContent = val || fallbacks[key] || el.textContent;
  });

  // Contract address
  $$("[data-ca-text]").forEach((el) => {
    el.textContent = CA || "CA COMING SOON";
    el.classList.toggle("is-live", !!CA);
  });

  // Copy button
  const copyBtn = $("[data-copy-ca]");
  copyBtn.disabled = !CA;
  copyBtn.addEventListener("click", copyCA);
  const pill = $("[data-ca-display]");
  if (CA) {
    pill.classList.add("is-live");
    pill.setAttribute("role", "button");
    pill.setAttribute("tabindex", "0");
    pill.title = "Click to copy";
    pill.addEventListener("click", copyCA);
    pill.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), copyCA()));
  }

  // Buy buttons
  $$("[data-buy]").forEach((el) => setLink(el, buyLinks[el.dataset.buy]));
  if (CA) $("[data-buy-hint]").textContent = "Pick your sleigh. Official contract address below.";

  // Socials
  $$("[data-social]").forEach((el) => {
    const url = safeHttpsUrl(cfg[el.dataset.social]);
    setLink(el, url);
    if (!url) el.textContent += " · Soon";
  });

  // Join the community: Telegram first, then X, else scroll to footer
  const community = safeHttpsUrl(cfg.telegramUrl) || safeHttpsUrl(cfg.twitterUrl);
  const joinBtn = $("[data-community]");
  if (community) {
    joinBtn.href = community;
    joinBtn.target = "_blank";
    joinBtn.rel = "noopener noreferrer";
  }

  // Canonical / og:url when websiteUrl is set
  const site = safeHttpsUrl(cfg.websiteUrl);
  if (site) {
    const link = document.createElement("link");
    link.rel = "canonical";
    link.href = site;
    document.head.appendChild(link);
  }

  $("[data-year]").textContent = new Date().getFullYear();
}

/* ---------- Copy ---------- */

let toastTimer;
function toast(msg) {
  const t = $("[data-toast]");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2000);
}

async function copyCA() {
  if (!CA) return;
  try {
    await navigator.clipboard.writeText(CA);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = CA;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  toast("Contract address copied 🎅");
}

/* ---------- Mobile menu ---------- */

function initMenu() {
  const btn = $(".menu-toggle");
  const nav = $("#nav");
  const close = () => {
    nav.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  };
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", close));
}

/* ---------- Snow (light) ---------- */

function initSnow() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = $("#snow");
  const ctx = canvas.getContext("2d");
  let w, h, flakes, raf;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, (w * h) / 16000));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.8,
      s: Math.random() * 0.6 + 0.3,
      d: Math.random() * Math.PI * 2
    }));
  };

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    for (const f of flakes) {
      f.y += f.s;
      f.d += 0.01;
      f.x += Math.sin(f.d) * 0.3;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    }
    ctx.fill();
    raf = requestAnimationFrame(tick);
  };

  resize();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(tick);
  });
  tick();
}

render();
initMenu();
initSnow();
