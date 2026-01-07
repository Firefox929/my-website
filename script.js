(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));

  // --- Translations (add more keys if you want) ---
  const i18n = {
    en: {
      nav_about: "About",
      nav_rooms: "Rooms",
      nav_book: "Book direct",
      nav_location: "Location",
      nav_contact: "Contact",

      hero_title: "Riverside hotel in Vilnius",
      hero_subtitle: "Calm stay in Antakalnis next to Valakampių paplūdimys.",
      perk_parking: "Free parking",
      perk_wifi: "Wi-Fi",
      perk_spa: "SPA zone",
      perk_restaurant: "Restaurant",

      book_title: "Book direct",
      book_hint: "Send a request and we’ll confirm availability and final price.",
      checkin: "Check-in",
      checkout: "Check-out",
      guests: "Guests",
      room_type: "Room type",
      notes: "Your contact details",
      notes_ph: "Name + phone/email (so the hotel can confirm your booking)",
      send_request: "Send request",
      open_booking: "Booking.com",

      price_title: "Price comparison",
      direct_price: "Direct price",
      booking_price: "Booking",
      you_save: "You save",

      about_title: "About the hotel",
      contact_title: "Contact",
      location_title: "Location"
    },

    lt: {
      nav_about: "Apie",
      nav_rooms: "Kambariai",
      nav_book: "Tiesioginė rezervacija",
      nav_location: "Vieta",
      nav_contact: "Kontaktai",

      hero_title: "Viešbutis prie upės Vilniuje",
      hero_subtitle: "Rami vieta Antakalnyje, šalia Valakampių paplūdimio.",
      perk_parking: "Nemokama vieta automobiliui",
      perk_wifi: "Wi-Fi",
      perk_spa: "SPA zona",
      perk_restaurant: "Restoranas",

      book_title: "Tiesioginė rezervacija",
      book_hint: "Siųskite užklausą — patvirtinsime užimtumą ir galutinę kainą.",
      checkin: "Atvykimas",
      checkout: "Išvykimas",
      guests: "Svečiai",
      room_type: "Kambario tipas",
      notes: "Jūsų kontaktai",
      notes_ph: "Vardas + telefonas/el. paštas (kad galėtume patvirtinti užsakymą)",
      send_request: "Siųsti užklausą",
      open_booking: "Booking.com",

      price_title: "Kainų palyginimas",
      direct_price: "Tiesioginė kaina",
      booking_price: "Booking",
      you_save: "Sutaupote",

      about_title: "Apie viešbutį",
      contact_title: "Kontaktai",
      location_title: "Vieta"
    }
  };

  function applyLang(lang) {
    const dict = i18n[lang] || i18n.en;

    // Translate all elements that have data-i18n="key"
    $$("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;

      const value = dict[key];
      if (value == null) return;

      // If element supports placeholder translation:
      // use data-i18n-attr="placeholder" (or title, aria-label, etc.)
      const attr = el.getAttribute("data-i18n-attr");
      if (attr) {
        el.setAttribute(attr, value);
      } else {
        el.textContent = value;
      }
    });

    // Update pill text
    const pill = $("#langPill");
    if (pill) pill.textContent = (lang === "lt") ? "LT" : "EN";

    // Save preference
    try { localStorage.setItem("pv_lang", lang); } catch (e) {}
    document.documentElement.lang = lang;
  }

  function getSavedLang() {
    try {
      const v = localStorage.getItem("pv_lang");
      if (v === "lt" || v === "en") return v;
    } catch (e) {}
    return "en";
  }

  function init() {
    // Apply initial language
    applyLang(getSavedLang());

    // Toggle button
    const btn = $("#langToggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const current = document.documentElement.lang === "lt" ? "lt" : "en";
      const next = current === "en" ? "lt" : "en";
      applyLang(next);
    });
  }

  // Run after DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
