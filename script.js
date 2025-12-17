// ================= DATA =================
const spots = [
    {
      name_en: "Falafel Corner",
      name_ar: "فلافل كورنر",
      city_en: "London",
      city_ar: "لندن",
      area_en: "Whitechapel",
      area_ar: "وايت تشابل",
      notes_en: "Crispy falafel, good tahini.",
      notes_ar: "فلافل مقرمش وطحينة ممتازة.",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Falafel%20Corner%20Whitechapel%20London",
    },
    {
      name_en: "Levant Bites",
      name_ar: "لقمات الشام",
      city_en: "Manchester",
      city_ar: "مانشستر",
      area_en: "Northern Quarter",
      area_ar: "الحي الشمالي",
      notes_en: "Fresh salads, strong chili sauce.",
      notes_ar: "سلطات طازجة وصلصة حارة قوية.",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Levant%20Bites%20Northern%20Quarter%20Manchester",
    },
    {
      name_en: "Green Bowl Falafel",
      name_ar: "جرين بول فلافل",
      city_en: "Birmingham",
      city_ar: "برمنغهام",
      area_en: "City Centre",
      area_ar: "وسط المدينة",
      notes_en: "Vegan-friendly, wraps and bowls.",
      notes_ar: "مناسب للنباتيين — لفائف وأطباق.",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Green%20Bowl%20Falafel%20City%20Centre%20Birmingham",
    },
    {
      name_en: "Beirut Wrap House",
      name_ar: "بيت لفائف بيروت",
      city_en: "Leeds",
      city_ar: "ليدز",
      area_en: "Headingley",
      area_ar: "هيدينغلي",
      notes_en: "Big portions, great pickles.",
      notes_ar: "حصص كبيرة ومخللات ممتازة.",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Beirut%20Wrap%20House%20Headingley%20Leeds",
    },
  ];
  
  // ================= UI TEXT =================
  const ui = {
    en: {
      title: "UK Falafel Directory",
      subtitle: "Search and filter falafel spots across the UK.",
      guideTitle: "Guide",
      guideSubtitle: "Reference image (falafel.jpeg)",
      allCities: "All cities",
      placeholder: "Search by name, city, area, notes...",
      maps: "Open in Google Maps",
      noResults: "No results found.",
      dark: "Dark mode",
      light: "Light mode",
      langBtn: "العربية",
    },
    ar: {
      title: "دليل الفلافل في المملكة المتحدة",
      subtitle: "ابحث وفلتر أماكن الفلافل في أنحاء بريطانيا.",
      guideTitle: "دليل",
      guideSubtitle: "صورة مرجعية (falafel.jpeg)",
      allCities: "كل المدن",
      placeholder: "ابحث بالاسم أو المدينة أو المنطقة أو الملاحظات...",
      maps: "افتح على خرائط Google",
      noResults: "لا توجد نتائج.",
      dark: "الوضع الداكن",
      light: "الوضع الفاتح",
      langBtn: "English",
    },
  };
  
  let lang = "en"; // en | ar
  
  // ================= ELEMENTS =================
  const resultsEl = document.getElementById("results");
  const cityFilterEl = document.getElementById("cityFilter");
  const searchInputEl = document.getElementById("searchInput");
  const themeToggleBtn = document.getElementById("themeToggle");
  const langToggleBtn = document.getElementById("langToggle");
  
  const pageTitleEl = document.getElementById("pageTitle");
  const pageSubtitleEl = document.getElementById("pageSubtitle");
  const guideTitleEl = document.getElementById("guideTitle");
  const guideSubtitleEl = document.getElementById("guideSubtitle");
  const allCitiesOptionEl = document.getElementById("allCitiesOption");
  
  // ================= HELPERS =================
  function t(key) {
    return ui[lang][key];
  }
  
  function normalize(text) {
    return (text || "").toLowerCase().trim();
  }
  
  function display(spot, field) {
    return lang === "ar" ? spot[`${field}_ar`] : spot[`${field}_en`];
  }
  
  // Search should match BOTH languages regardless of current language
  function matchesSearch(spot, query) {
    if (query === "") return true;
  
    const values = [
      spot.name_en, spot.name_ar,
      spot.city_en, spot.city_ar,
      spot.area_en, spot.area_ar,
      spot.notes_en, spot.notes_ar
    ].map(normalize);
  
    return values.some(v => v.includes(query));
  }
  
  // ================= CITY DROPDOWN =================
  function populateCities(preserveValue) {
    // Remove all options except the first ("all")
    while (cityFilterEl.options.length > 1) {
      cityFilterEl.remove(1);
    }
  
    // Canonical city keys in English
    const cityKeys = Array.from(new Set(spots.map(s => s.city_en))).sort();
  
    cityKeys.forEach(cityEn => {
      const spotForCity = spots.find(s => s.city_en === cityEn);
      const label = (lang === "ar") ? spotForCity.city_ar : spotForCity.city_en;
  
      const opt = document.createElement("option");
      opt.value = cityEn;       // ✅ stable value (never changes)
      opt.textContent = label;  // ✅ label changes with language
      cityFilterEl.appendChild(opt);
    });
  
    // Restore previous selection if possible
    if (preserveValue && preserveValue !== "all") {
      cityFilterEl.value = preserveValue;
    }
  }
  
  // ================= RENDER =================
  function render() {
    const query = normalize(searchInputEl.value);
    const cityFilter = cityFilterEl.value;
  
    const filtered = spots.filter(s => {
      const matchesCity = cityFilter === "all" || s.city_en === cityFilter;
      const matchesQ = matchesSearch(s, query);
      return matchesCity && matchesQ;
    });
  
    resultsEl.innerHTML = "";
  
    if (filtered.length === 0) {
      const li = document.createElement("li");
      li.className = "card";
      li.textContent = t("noResults");
      resultsEl.appendChild(li);
      return;
    }
  
    filtered.forEach(s => {
      const li = document.createElement("li");
      li.className = "card";
  
      const title = document.createElement("p");
      title.className = "card-title";
      title.textContent = display(s, "name");
  
      const meta = document.createElement("div");
      meta.className = "meta";
  
      const cityBadge = document.createElement("span");
      cityBadge.className = "badge";
      cityBadge.textContent = display(s, "city");
  
      const areaBadge = document.createElement("span");
      areaBadge.className = "badge";
      areaBadge.textContent = display(s, "area");
  
      meta.appendChild(cityBadge);
      meta.appendChild(areaBadge);
  
      const notes = document.createElement("p");
      notes.className = "small";
      notes.textContent = display(s, "notes");
  
      const actions = document.createElement("div");
      actions.className = "card-actions";
  
      const mapsLink = document.createElement("a");
      mapsLink.className = "link-btn";
      mapsLink.href = s.mapsUrl;
      mapsLink.target = "_blank";
      mapsLink.rel = "noopener noreferrer";
      mapsLink.textContent = t("maps");
  
      actions.appendChild(mapsLink);
  
      li.appendChild(title);
      li.appendChild(meta);
      li.appendChild(notes);
      li.appendChild(actions);
  
      resultsEl.appendChild(li);
    });
  }
  
  // ================= THEME TOGGLE =================
  function updateThemeButtonText() {
    const isDark = document.body.classList.contains("theme-dark");
    themeToggleBtn.textContent = isDark ? t("light") : t("dark");
  }
  
  function toggleTheme() {
    document.body.classList.toggle("theme-dark");
    document.body.classList.toggle("theme-light");
    updateThemeButtonText();
  }
  
  // ================= LANGUAGE TOGGLE =================
  function applyLanguageToPage() {
    // ✅ Preserve current state
    const currentSearch = searchInputEl.value;
    const currentCity = cityFilterEl.value;
  
    // Update html lang + direction
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
  
    // Arabic font helper class
    if (lang === "ar") document.body.classList.add("lang-ar");
    else document.body.classList.remove("lang-ar");
  
    // Update visible UI text
    pageTitleEl.textContent = t("title");
    pageSubtitleEl.textContent = t("subtitle");
    guideTitleEl.textContent = t("guideTitle");
    guideSubtitleEl.textContent = t("guideSubtitle");
    searchInputEl.placeholder = t("placeholder");
    allCitiesOptionEl.textContent = t("allCities");
  
    // Buttons
    langToggleBtn.textContent = t("langBtn");
    updateThemeButtonText();
  
    // ✅ Rebuild dropdown labels but preserve selection
    populateCities(currentCity);
  
    // ✅ Restore search text and rerender results in new language
    searchInputEl.value = currentSearch;
    render();
  }
  
  function toggleLanguage() {
    lang = (lang === "en") ? "ar" : "en";
    applyLanguageToPage();
  }
  
  // ================= EVENTS =================
  searchInputEl.addEventListener("input", render);
  cityFilterEl.addEventListener("change", render);
  themeToggleBtn.addEventListener("click", toggleTheme);
  langToggleBtn.addEventListener("click", toggleLanguage);
  
  // ================= INIT =================
  populateCities("all");
  applyLanguageToPage();

  