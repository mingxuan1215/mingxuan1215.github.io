const translations = {
  zh: {
    brand: "林予曦",
    navAbout: "關於",
    navWork: "事蹟",
    navContact: "聯絡",
    heroEyebrow: "互動敘事設計師 / AI 原型製作者",
    heroName: "林予曦",
    heroLine: "把資料、故事與介面變成有溫度的數位體驗。",
    ctaContact: "開始聊聊",
    ctaStory: "觀看事蹟",
    chipOne: "擅長把複雜概念視覺化",
    chipTwo: "快速做出可測試原型",
    tickerOne: "Creative Coding",
    tickerTwo: "Human-Centered Design",
    tickerThree: "Bilingual Storytelling",
    aboutEyebrow: "關於我",
    aboutTitle: "介面像舞台，資料像光。",
    aboutCardTitle: "虛擬人物設定",
    aboutBody: "林予曦是一位住在台北的互動敘事設計師，喜歡用 AI、聲音視覺化與前端動畫替品牌打造能被記住的數位名片。",
    tagOne: "光影實驗",
    tagTwo: "展覽互動",
    tagThree: "資料美學",
    tagFour: "深夜咖啡",
    statOne: "個互動原型",
    statTwo: "場跨域展演",
    statThree: "個城市研究",
    workEyebrow: "事蹟與作品",
    workTitle: "一些不存在但很有畫面的里程碑。",
    itemOneTitle: "Neon Memory Lab",
    itemOneBody: "策劃一座以訪談資料驅動的沉浸式光場，讓觀眾用手勢翻閱城市記憶。",
    itemTwoTitle: "Aurora Dashboard",
    itemTwoBody: "替新創團隊設計即時營運儀表板，把冷冰冰的數字轉譯成可行動的節奏。",
    itemThreeTitle: "Signal Garden",
    itemThreeBody: "開發聲音互動網頁，使用者的語音會長成一座會發光的資料花園。",
    interestEyebrow: "興趣雷達",
    interestTitle: "白天做設計，晚上追光。",
    interestOne: "攝影",
    interestTwo: "合成器",
    interestThree: "登山",
    interestFour: "科幻小說",
    interestFive: "字體設計",
    interestSix: "城市散步",
    contactEyebrow: "聯絡我",
    contactTitle: "有一個想發光的點子嗎？",
    contactBody: "歡迎寄信、私訊，或傳一段奇怪但真誠的靈感描述。",
    footer: "© 2026 林予曦 Evelyn Lin. Fictional profile for demo use."
  },
  en: {
    brand: "Evelyn Lin",
    navAbout: "About",
    navWork: "Stories",
    navContact: "Contact",
    heroEyebrow: "Interactive Story Designer / AI Prototyper",
    heroName: "Evelyn",
    heroLine: "Turning data, stories, and interfaces into warm digital experiences.",
    ctaContact: "Start a Chat",
    ctaStory: "View Stories",
    chipOne: "Visualizes complex ideas with clarity",
    chipTwo: "From spark to testable prototype",
    tickerOne: "Creative Coding",
    tickerTwo: "Human-Centered Design",
    tickerThree: "Bilingual Storytelling",
    aboutEyebrow: "About",
    aboutTitle: "Interfaces are stages. Data is light.",
    aboutCardTitle: "Fictional Profile",
    aboutBody: "Evelyn Lin is a Taipei-based interactive story designer who uses AI, audio visualization, and front-end motion to craft unforgettable digital cards for brands.",
    tagOne: "Light Studies",
    tagTwo: "Interactive Shows",
    tagThree: "Data Aesthetics",
    tagFour: "Midnight Coffee",
    statOne: "interactive prototypes",
    statTwo: "cross-field showcases",
    statThree: "city studies",
    workEyebrow: "Milestones",
    workTitle: "Fictional highlights with cinematic energy.",
    itemOneTitle: "Neon Memory Lab",
    itemOneBody: "Curated an interview-driven immersive light field where visitors browse city memories through gestures.",
    itemTwoTitle: "Aurora Dashboard",
    itemTwoBody: "Designed a real-time operations dashboard that translated cold numbers into actionable rhythm.",
    itemThreeTitle: "Signal Garden",
    itemThreeBody: "Built a voice-reactive website where each spoken line grows into a luminous data garden.",
    interestEyebrow: "Interest Radar",
    interestTitle: "Design by day. Chase light by night.",
    interestOne: "Photography",
    interestTwo: "Synths",
    interestThree: "Hiking",
    interestFour: "Sci-Fi",
    interestFive: "Typography",
    interestSix: "City Walks",
    contactEyebrow: "Contact",
    contactTitle: "Got an idea that wants to glow?",
    contactBody: "Send an email, a DM, or a strange but sincere spark of inspiration.",
    footer: "© 2026 Evelyn Lin. Fictional profile for demo use."
  }
};

let currentLang = "zh";
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const root = document.documentElement;

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const orbitText = node.querySelector(".orbit-text");
    if (orbitText) {
      orbitText.textContent = translations[lang][key];
    } else {
      node.textContent = translations[lang][key];
    }
  });
  langToggle.textContent = lang === "zh" ? "EN" : "中";
  localStorage.setItem("evelyn-lang", lang);
}

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  localStorage.setItem("evelyn-theme", theme);
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "zh" ? "en" : "zh");
  if (window.gsap) {
    gsap.from("[data-i18n]", {
      y: 10,
      opacity: 0,
      duration: 0.38,
      stagger: 0.01,
      ease: "power2.out"
    });
  }
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
});

document.querySelectorAll(".orbit span").forEach((label) => {
  const text = label.textContent;
  label.textContent = "";
  const textNode = document.createElement("span");
  textNode.className = "orbit-text";
  textNode.textContent = text;
  label.appendChild(textNode);
});

applyLanguage(localStorage.getItem("evelyn-lang") || "zh");
applyTheme(localStorage.getItem("evelyn-theme") || "dark");

const tickerTrack = document.querySelector(".ticker-track");
tickerTrack.innerHTML += tickerTrack.innerHTML;

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

const canvas = document.querySelector("#portraitCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let portraitTick = 0;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  particles = Array.from({ length: 130 }, () => ({
    x: Math.random() * rect.width,
    y: Math.random() * rect.height,
    r: Math.random() * 2.4 + 0.4,
    speed: Math.random() * 0.7 + 0.25,
    hue: Math.random() * 90 + 190
  }));
}

function drawPortrait() {
  const rect = canvas.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;
  portraitTick += 0.01;
  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, document.body.classList.contains("dark") ? "#050507" : "#f5f5f7");
  bg.addColorStop(0.48, "#1b6cff");
  bg.addColorStop(1, "#ff7a18");
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 1;

  particles.forEach((p) => {
    p.y -= p.speed;
    p.x += Math.sin(p.y * 0.015 + portraitTick) * 0.5;
    if (p.y < -10) p.y = h + 10;
    ctx.beginPath();
    ctx.fillStyle = `hsla(${p.hue}, 90%, 68%, 0.58)`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  const cx = w * 0.52;
  const cy = h * 0.52;
  const pulse = Math.sin(portraitTick * 2.8) * 8;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(portraitTick) * 0.04);

  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath();
    ctx.strokeStyle = `hsla(${205 + i * 18}, 92%, 68%, ${0.18 - i * 0.012})`;
    ctx.lineWidth = 2;
    ctx.ellipse(0, 0, 112 + i * 19 + pulse, 176 + i * 13, portraitTick + i * 0.28, 0, Math.PI * 2);
    ctx.stroke();
  }

  const skin = ctx.createLinearGradient(-120, -190, 130, 180);
  skin.addColorStop(0, "#fff4e8");
  skin.addColorStop(0.5, "#f3b188");
  skin.addColorStop(1, "#8f5fff");

  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(20, 176, 150, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, -38, 104, 135, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(9, 10, 18, 0.9)";
  ctx.beginPath();
  ctx.ellipse(-8, -76, 122, 92, -0.18, Math.PI * 0.95, Math.PI * 2.13);
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.78)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-42, -24);
  ctx.quadraticCurveTo(-18, -34, 8, -20);
  ctx.moveTo(36, -22);
  ctx.quadraticCurveTo(56, -34, 77, -20);
  ctx.stroke();

  ctx.strokeStyle = "#111114";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-26, 52);
  ctx.quadraticCurveTo(10, 76, 50, 44);
  ctx.stroke();

  const body = ctx.createLinearGradient(-160, 120, 170, 260);
  body.addColorStop(0, "#0071e3");
  body.addColorStop(0.52, "#64d2ff");
  body.addColorStop(1, "#ff9f0a");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.roundRect(-138, 108, 284, 210, 54);
  ctx.fill();

  ctx.restore();
  requestAnimationFrame(drawPortrait);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawPortrait();

function initGsap() {
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".site-header", { y: -40, opacity: 0, duration: 0.8, ease: "power3.out" });
  gsap.from(".hero-copy > *", {
    y: 34,
    opacity: 0,
    duration: 0.95,
    stagger: 0.12,
    ease: "power3.out"
  });
  gsap.from(".hero-stage", {
    scale: 0.88,
    rotate: -4,
    opacity: 0,
    duration: 1.1,
    ease: "expo.out"
  });
  gsap.to(".hero-name-en", {
    backgroundPosition: "220% center",
    duration: 5,
    repeat: -1,
    ease: "none"
  });
  gsap.to(".ticker-track", {
    xPercent: -50,
    duration: 18,
    repeat: -1,
    ease: "none"
  });
  gsap.to(".orbit", {
    rotate: 360,
    duration: 34,
    repeat: -1,
    ease: "none"
  });
  gsap.to(".orbit-text", {
    rotate: -360,
    duration: 34,
    repeat: -1,
    ease: "none"
  });

  gsap.utils.toArray(".glass-panel, .timeline-item, .contact-card").forEach((card) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 84%"
      },
      y: 50,
      opacity: 0,
      rotateX: 8,
      duration: 0.8,
      ease: "power3.out"
    });
  });

  gsap.utils.toArray(".stat-number").forEach((number) => {
    const target = Number(number.dataset.count);
    gsap.to(number, {
      scrollTrigger: {
        trigger: number,
        start: "top 85%",
        once: true
      },
      innerText: target,
      duration: 1.4,
      snap: { innerText: 1 },
      ease: "power2.out"
    });
  });

  gsap.to(".profile-chip", {
    y: -16,
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    stagger: 0.28,
    ease: "sine.inOut"
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGsap);
} else {
  initGsap();
}
