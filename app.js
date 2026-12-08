const languageSelect = document.getElementById("languageSelect");
const itemsList = document.getElementById("itemsList");
const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");
const pageIntro = document.getElementById("pageIntro");
const langLabel = document.getElementById("langLabel");
const brandText = document.getElementById("brandText");

const uiText = {
  bn: {
    title: "আশীর্বাদের তত্ত্বসূচি",
    subtitle: "আশীর্বাদ, সৌভাগ্য ও আনন্দের তালিকা",
    intro: "আশীর্বাদ উপলক্ষে কনের জন্য স্নেহভরে সাজানো তত্ত্বের তালিকা।",
    language: "ভাষা",
    imagePlaceholder: "ছবি শীঘ্রই আসছে",
    brand: "আশীর্বাদের তত্ত্বসূচি"
  },
  hi: {
    title: "आशीर्वाद के शगुन की सूची",
    subtitle: "आशीर्वाद, सौभाग्य और आनंद की सूची",
    intro: "आशीर्वाद के शुभ अवसर पर, दुल्हन के लिए स्नेह से सजाई गई भेंटों की सूची।",
    language: "भाषा",
    imagePlaceholder: "तस्वीर जल्द आ रही है",
    brand: "आशीर्वाद के शगुन की सूची"
  },
  en: {
    title: "Ashirbaad er Totto Suchi",
    subtitle: "A graceful list of blessings and joy",
    intro: "A thoughtful collection of engagement gifts for the bride, shared with love and blessings.",
    language: "Language",
    imagePlaceholder: "Photo coming soon",
    brand: "Ashirbaad er Totto Suchi"
  }
};

let items = [];
let revealObserver;

function observeReveals() {
  const elements = document.querySelectorAll(".reveal");

  if (revealObserver) {
    revealObserver.disconnect();
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  elements.forEach((element) => revealObserver.observe(element));
}

function renderItems(language) {
  const placeholder = uiText[language]?.imagePlaceholder || uiText.bn.imagePlaceholder;
  itemsList.innerHTML = items
    .map((item, index) => {
      const text = item[language] || item.bn;
      return `
        <article class="item-card reveal" style="transition-delay:${index * 120}ms">
          <div class="item-image-frame">
            <div class="item-image-placeholder" aria-hidden="true">${placeholder}</div>
            <img class="item-image" src="${item.image}" alt="${text}" />
          </div>
          <div class="item-icon">✧</div>
          <h3>${text}</h3>
        </article>
      `;
    })
    .join("");

  itemsList.querySelectorAll(".item-image").forEach((image) => {
    image.addEventListener("error", () => image.remove(), { once: true });
  });

  observeReveals();
}

function renderUi(language) {
  const text = uiText[language] || uiText.bn;
  pageTitle.textContent = text.title;
  pageSubtitle.textContent = text.subtitle;
  pageIntro.textContent = text.intro;
  langLabel.textContent = text.language;
  brandText.textContent = text.brand;
}

function setLanguage(language) {
  languageSelect.value = language;
  localStorage.setItem("preferredLanguage", language);
  renderUi(language);
  renderItems(language);
}

async function loadItems() {
  const response = await fetch("data/items.json");
  items = await response.json();

  const savedLanguage = localStorage.getItem("preferredLanguage") || "bn";
  setLanguage(savedLanguage);
}

languageSelect.addEventListener("change", (event) => {
  setLanguage(event.target.value);
});

loadItems();
