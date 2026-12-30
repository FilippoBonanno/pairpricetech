// Configurazione centrale PairPriceTech.
// 1) Aggiorna TELEGRAM_URL con il link definitivo del tuo canale.
// 2) Dopo l'iscrizione ad Amazon Affiliazione IT, inserisci il tuo tag (es. "pairpricetech-21").
const SITE_CONFIG = {
  telegramUrl: "https://t.me/PairPriceTech",
  amazonTag: "pairpricetech-21"
};

document.addEventListener("DOMContentLoaded", () => {
  // Collega tutti i pulsanti Telegram
  document.querySelectorAll("[data-telegram-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.telegramUrl);
  });

  // Aggiunge automaticamente ?tag=... ai link Amazon quando configurato
  if (SITE_CONFIG.amazonTag) {
    document.querySelectorAll('a[href*="amazon.it"]').forEach((link) => {
      try {
        const url = new URL(link.href);
        url.searchParams.set("tag", SITE_CONFIG.amazonTag);
        link.href = url.toString();
      } catch (_) {}
    });
  }

  // Filtro categorie in home
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("[data-category]");
  if (filterButtons.length && cards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.filter;
        filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        cards.forEach((card) => {
          const match = selected === "all" || card.dataset.category === selected;
          card.classList.toggle("hidden", !match);
        });
      });
    });
  }
});
