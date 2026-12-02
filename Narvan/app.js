// پالت رنگی: کدها را متناسب با هویت کافه تغییر دهید.
const PALETTE = {
  cream: "#f5f0e7", paper: "#fffcf6", ink: "#30271f", muted: "#8a7b6b",
  coffee: "#6f4a35", accent: "#b4825d", line: "#e7dfd3", sage: "#e7ebe1"
};
Object.entries(PALETTE).forEach(function (entry) {
  document.documentElement.style.setProperty("--" + entry[0], entry[1]);
});

const COPY = {
  fa: {
    menu: "منوی کافه", menuIntro: "با خیال راحت انتخاب کن.", search: "جست‌وجو در منو",
    noResult: "چیزی با این نام پیدا نشد.", add: "افزودن", address: "منتظرت هستیم",
    addressIntro: "برای یک فنجان خوب، مسیر کوتاهی بیا.", mapLabel: "برای انتخاب مسیریاب بزن",
    chooseMap: "مسیریاب را انتخاب کنید", contact: "یک قرار خوب با قهوه",
    contactIntro: "روزت را با یک فنجان تازه خوش‌عطرتر کن.", call: "تماس با کافه",
    hours: "ساعت کاری", socials: "همراه ما باش", order: "سفارش تو",
    orderIntro: "هر چیزی که برای میزت انتخاب کرده‌ای.", empty: "هنوز چیزی انتخاب نکرده‌ای.",
    emptyHint: "از منو یک نوشیدنی یا خوراکی اضافه کن.", clear: "پاک کردن همه",
    saveImage: "ذخیره تصویر سفارش", total: "مبلغ کل", added: "به سفارشت اضافه شد",
    removed: "از سفارش کم شد", cleared: "سفارش پاک شد", imageSaved: "تصویر سفارش آماده شد",
    toman: "تومان", items: "آیتم", maps: ["گوگل مپ", "بلد", "نشان", "ویز"],
    sample: "نشانی نمونه است؛ آن را در content.js با نشانی کافه عوض کنید.",
    note: "این فهرست فقط برای یادآوری انتخاب‌هاست.", imageTitle: "سفارش کافه نارون",
    navMenu: "منو", navAddress: "آدرس", navContact: "تماس", navOrder: "سفارش",
    navLabel: "راهبری اصلی", decrease: "کم کردن", increase: "اضافه کردن",
    addressFallback: "نشانی را در content.js وارد کنید", hoursFallback: "ساعات کاری را وارد کنید",
    mapTitle: "نقشه موقعیت کافه", categoriesLabel: "دسته‌بندی منو"
  },
  en: {
    menu: "The menu", menuIntro: "Take your time. Find your favourite.", search: "Search the menu",
    noResult: "No items found.", add: "Add", address: "Come on in",
    addressIntro: "A good cup is just around the corner.", mapLabel: "Tap to choose a map app",
    chooseMap: "Choose a map app", contact: "Coffee makes a good meeting",
    contactIntro: "Make the day a little brighter, one cup at a time.", call: "Call the café",
    hours: "Opening hours", socials: "Find us online", order: "Your order",
    orderIntro: "Everything you have picked for your table.", empty: "Nothing here just yet.",
    emptyHint: "Add a drink or something to eat from the menu.", clear: "Clear all",
    saveImage: "Save order image", total: "Total", added: "Added to your order",
    removed: "Removed from your order", cleared: "Order cleared", imageSaved: "Your order image is ready",
    toman: "Toman", items: "items", maps: ["Google Maps", "Balad", "Neshan", "Waze"],
    sample: "Sample address — replace it in content.js with your café’s location.",
    note: "This list is a handy reminder of your choices.", imageTitle: "Narvan Café order",
    navMenu: "Menu", navAddress: "Address", navContact: "Contact", navOrder: "Order",
    navLabel: "Main navigation", decrease: "Decrease quantity", increase: "Increase quantity",
    addressFallback: "Add the address in content.js", hoursFallback: "Add opening hours",
    mapTitle: "Café location map", categoriesLabel: "Menu categories"
  }
};

const ICON = {
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  coffee: '<svg viewBox="0 0 24 24"><path d="M5 9h12v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z"/><path d="M17 11h1a2.5 2.5 0 1 1 0 5h-2M8 5c0-1 1-1 1-2M12 5c0-1 1-1 1-2"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M19 10.1c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.25"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg>',
  instagram: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r=".8"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24"><path d="M20 11.6a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4.1A8 8 0 1 1 20 11.6Z"/><path d="M9 8.5c.3-.5.6-.4.8-.4l.5 1.2c.1.2 0 .4-.2.6l-.4.4c.5 1 1.3 1.8 2.4 2.3l.4-.5c.2-.2.4-.3.6-.2l1.2.6c.2.1.3.2.2.5-.2.8-.8 1.2-1.6 1.2-2.1-.1-4.8-2.5-5.2-4.5-.1-.6.3-1 .7-1.2Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></svg>'
};
const $ = function (selector, parent) { return (parent || document).querySelector(selector); };
const $$ = function (selector, parent) { return Array.from((parent || document).querySelectorAll(selector)); };
const CART_KEY = "narvan-cafe-order-v1";
let content = window.CAFE_CONTENT || {};
let view = "menu";
let language = "fa";
try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (_) {}
window.scrollTo(0, 0);
let query = "";
let cart = {};
let activeCategoryId = "";
let categoryScrollFrame = 0;
let categoryCenterTimer;
let categoryJumpTimer;
let isProgrammaticCategoryJump = false;
let toastTimer;

function saveCart() {
  updateBadge();
}
function t(value) {
  if (typeof value === "string") return value;
  return value && (value[language] || value.fa || value.en) || "";
}
function c(key) { return COPY[language][key] || COPY.fa[key] || ""; }
function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
  });
}
function allItems() {
  return (content.categories || []).reduce(function (all, cat) {
    return all.concat((cat.items || []).map(function (item) { return Object.assign({ category: cat }, item); }));
  }, []);
}
function findItem(id) { return allItems().find(function (item) { return item.id === id; }); }
function qty(id) { return Math.max(0, Number(cart[id]) || 0); }
function countAll() { return Object.values(cart).reduce(function (sum, n) { return sum + Math.max(0, Number(n) || 0); }, 0); }
function totalPrice() {
  return allItems().reduce(function (sum, item) { return sum + Number(item.priceToman || 0) * qty(item.id); }, 0);
}
function money(value) {
  return Number(value || 0).toLocaleString(language === "fa" ? "fa-IR" : "en-US") +
    '<span class="currency">' + esc(c("toman")) + "</span>";
}
function hasEnglish() {
  const fields = [content.brand && content.brand.name, content.brand && content.brand.tagline,
    content.brand && content.brand.hours, content.address && content.address.line];
  (content.categories || []).forEach(function (cat) {
    fields.push(cat.name, cat.description);
    (cat.items || []).forEach(function (item) { fields.push(item.name, item.description); });
  });
  return fields.some(function (field) { return field && typeof field === "object" && field.en; });
}
function render() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  $("#brand-name").textContent = t(content.brand && content.brand.name) || "نام کافه";
  $("#brand-kicker").textContent = t(content.brand && content.brand.tagline);
  $("#brand-logo").src = content.brand && content.brand.logo || "assets/logo.svg";
  $("#brand-logo").alt = t(content.brand && content.brand.name) || "نشان کافه";
  document.title = ($("#brand-name").textContent || "کافه") + " · " + c("menu");
  $("#header-mark").textContent = language === "fa" ? "از سال ۲۰۲۴" : "Since 2024";
  $("#header-mark").dir = language === "fa" ? "rtl" : "ltr";
  const designer = $("#designer-credit");
  designer.innerHTML = '<a href="' + esc(content.brand && content.brand.telegramUrl || "https://t.me/milad_tahajody") +
    '" target="_blank" rel="noopener noreferrer">' +
    (language === "fa" ? "طراحی توسط میلاد تهجدی" : "Designed by Milad Tahajody") + "</a>";
  $$(".nav-item").forEach(function (button) {
    const active = button.dataset.view === view;
    const navKey = { menu: "navMenu", address: "navAddress", contact: "navContact", order: "navOrder" }[button.dataset.view];
    const navText = c(navKey);
    const label = $(".nav-label", button);
    if (label) label.textContent = navText;
    button.setAttribute("aria-label", navText);
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page"); else button.removeAttribute("aria-current");
  });
  const nav = $(".bottom-nav");
  if (nav) nav.setAttribute("aria-label", c("navLabel"));
  $$("[data-close-dialog]").forEach(function (button) {
    button.setAttribute("aria-label", language === "fa" ? "بستن" : "Close");
  });
  if (view === "menu") renderMenu();
  if (view === "address") renderAddress();
  if (view === "contact") renderContact();
  if (view === "order") renderOrder();
  updateBadge();
}

function renderMenu() {
  const cats = content.categories || [];
  if (!cats.some(function (cat) { return cat.id === activeCategoryId; })) {
    activeCategoryId = cats.length ? cats[0].id : "";
  }
  const chips = cats.map(function (cat) {
    return '<a class="category-chip' + (cat.id === activeCategoryId ? " is-selected" : "") +
      '" href="#category-' + esc(cat.id) + '" data-category-link data-category-id="' + esc(cat.id) +
      '" aria-current="' + (cat.id === activeCategoryId ? "true" : "false") + '">' + esc(t(cat.name)) + "</a>";
  }).join("");
  const switcher = hasEnglish()
    ? '<button class="language-switch" type="button" data-language-switch aria-label="' +
      (language === "fa" ? "Change language to English" : "تغییر زبان به فارسی") + '">' +
      (language === "fa" ? "English" : "فارسی") + "</button>" : "";
  $("#view-root").innerHTML = '<section class="page-section menu-page" aria-labelledby="page-title">' +
    '<div class="page-heading menu-heading"><div><p class="eyebrow">' + esc(t(content.brand && content.brand.tagline)) +
    '</p><h2 id="page-title">' + esc(c("menu")) + '<span class="heading-dot">.</span></h2><p class="section-lead">' +
    esc(c("menuIntro")) + "</p></div>" + switcher + '</div><div class="menu-sticky-tools"><div class="search-box">' +
    '<span class="search-icon"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.4"/><path d="m16 16 4 4"/></svg></span>' +
    '<input id="menu-search" type="search" value="' + esc(query) + '" placeholder="' + esc(c("search")) +
    '" autocomplete="off" aria-label="' + esc(c("search")) + '"><button id="search-clear" class="search-clear" type="button" data-clear-search aria-label="' +
    (language === "fa" ? "پاک کردن جست‌وجو" : "Clear search") + '"' + (query ? "" : " hidden") + '>×</button></div>' +
    '<div class="category-scroll" aria-label="' + esc(c("categoriesLabel")) + '">' + chips + '</div></div><div id="menu-results" class="menu-results"></div>' +
    "</section>";
  renderResults();
}
function renderResults() {
  const target = $("#menu-results");
  if (!target) return;
  const needle = query.trim().toLocaleLowerCase();
  const cats = (content.categories || []).map(function (cat) {
    const visible = (cat.items || []).filter(function (item) {
      return !needle || [t(item.name), t(item.description), t(cat.name)].join(" ").toLocaleLowerCase().includes(needle);
    });
    return { category: cat, visible: visible };
  }).filter(function (cat) { return cat.visible.length; });
  if (!cats.length) {
    target.innerHTML = '<div class="empty-search"><span>⌕</span><p>' + esc(c("noResult")) + "</p></div>";
    return;
  }
  if (!cats.some(function (group) { return group.category.id === activeCategoryId; })) {
    activeCategoryId = cats[0].category.id;
  }
  target.innerHTML = cats.map(function (group) {
    const cat = group.category;
    return '<section class="category-section" id="category-' + esc(cat.id) + '" aria-labelledby="heading-' + esc(cat.id) +
      '"><div class="category-heading"><div><h3 id="heading-' + esc(cat.id) + '">' + esc(t(cat.name)) + "</h3>" +
      (t(cat.description) ? "<p>" + esc(t(cat.description)) + "</p>" : "") +
      '</div><span class="category-count">' + String(group.visible.length).padStart(2, "0") + "</span></div>" +
      '<div class="item-list">' + group.visible.map(menuItem).join("") + "</div></section>";
  }).join("");
  syncCategoryChips(false);
  scheduleCategoryScrollSync();
}
function syncCategoryChips(center) {
  const chips = $$(".category-chip");
  chips.forEach(function (chip) {
    const active = chip.dataset.categoryId === activeCategoryId;
    chip.classList.toggle("is-selected", active);
    chip.setAttribute("aria-current", active ? "true" : "false");
    if (active && center) {
      const strip = chip.closest(".category-scroll");
      if (strip) {
        const allChips = $$(".category-chip", strip);
        const edge = allChips.indexOf(chip) === 0 || allChips.indexOf(chip) === allChips.length - 1;
        chip.scrollIntoView({ behavior: "smooth", block: "nearest", inline: edge ? "nearest" : "center" });
      }
    }
  });
}
function scrollToCategory(id) {
  const section = document.getElementById("category-" + id);
  const chip = $$(".category-chip").find(function (node) { return node.dataset.categoryId === id; });
  if (!section) return;
  activeCategoryId = id;
  syncCategoryChips(true);
  isProgrammaticCategoryJump = true;
  clearTimeout(categoryJumpTimer);
  const sticky = $(".menu-sticky-tools");
  const offset = (sticky ? sticky.getBoundingClientRect().height : 0) + 10;
  const targetTop = window.scrollY + section.getBoundingClientRect().top - offset;
  window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
  categoryJumpTimer = setTimeout(finishProgrammaticCategoryJump, 900);
}
function scheduleCategoryScrollSync() {
  if (isProgrammaticCategoryJump) {
    clearTimeout(categoryJumpTimer);
    categoryJumpTimer = setTimeout(finishProgrammaticCategoryJump, 180);
    return;
  }
  if (categoryScrollFrame) cancelAnimationFrame(categoryScrollFrame);
  categoryScrollFrame = requestAnimationFrame(syncActiveCategoryFromScroll);
  clearTimeout(categoryCenterTimer);
  categoryCenterTimer = setTimeout(function () {
    syncActiveCategoryFromScroll();
    syncCategoryChips(true);
  }, 180);
}
function finishProgrammaticCategoryJump() {
  if (!isProgrammaticCategoryJump) return;
  isProgrammaticCategoryJump = false;
  clearTimeout(categoryJumpTimer);
  syncActiveCategoryFromScroll();
  syncCategoryChips(true);
}
function syncActiveCategoryFromScroll() {
  categoryScrollFrame = 0;
  if (view !== "menu") return;
  const root = $("#menu-results");
  const sections = root ? $$(".category-section", root) : [];
  if (!sections.length) return;
  const sticky = $(".menu-sticky-tools");
  const threshold = (sticky ? sticky.getBoundingClientRect().bottom : 0) + 18;
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= threshold) current = section;
    else break;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = sections[sections.length - 1];
  }
  const id = current.id.replace("category-", "");
  if (id !== activeCategoryId) {
    activeCategoryId = id;
    syncCategoryChips(false);
    clearTimeout(categoryCenterTimer);
    categoryCenterTimer = setTimeout(function () { syncCategoryChips(true); }, 160);
  }
}
function menuItem(item) {
  const control = qty(item.id)
    ? '<div class="quantity-control"><button type="button" data-step="-1" data-id="' + esc(item.id) +
      '" aria-label="' + esc(c("decrease")) + '">' + (language === "fa" ? "−" : "−") + '</button><span>' + qty(item.id).toLocaleString(language === "fa" ? "fa-IR" : "en-US") +
      '</span><button type="button" data-step="1" data-id="' + esc(item.id) + '" aria-label="' + esc(c("increase")) + '">+</button></div>'
    : '<button class="add-button" type="button" data-add="' + esc(item.id) + '" aria-label="' + esc(c("add")) +
      ": " + esc(t(item.name)) + '">' + ICON.plus + "<span>" + esc(c("add")) + "</span></button>";
  return '<article class="menu-item"><div class="item-copy"><h4>' + esc(t(item.name)) + "</h4><p>" +
    esc(t(item.description)) + '</p><strong class="item-price">' + money(item.priceToman) +
    '</strong></div><div class="item-action">' + control + "</div></article>";
}

function renderAddress() {
  const address = content.address || {}, coords = address.coordinates || {};
  const hasCoords = Number.isFinite(Number(coords.lat)) && Number.isFinite(Number(coords.lng));
  const place = hasCoords ? encodeURIComponent(String(coords.lat) + "," + String(coords.lng)) : encodeURIComponent(t(address.line));
  const map = "https://www.google.com/maps?q=" + place + "&z=" + (Number(address.mapZoom) || 16) + "&output=embed";
  $("#view-root").innerHTML = '<section class="page-section address-page" aria-labelledby="page-title"><div class="page-heading"><div>' +
    '<p class="eyebrow">' + (language === "fa" ? "اینجا یک گوشه دنج داریم" : "A little corner to call yours") +
    '</p><h2 id="page-title">' + esc(c("address")) + '<span class="heading-dot">.</span></h2><p class="section-lead">' +
    esc(c("addressIntro")) + '</p></div></div><button class="map-card" type="button" data-open-route aria-label="' +
    esc(c("chooseMap")) + '"><iframe src="' + esc(map) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="' + esc(c("mapTitle")) + '" tabindex="-1"></iframe>' +
    '<span class="map-overlay"><span class="map-pin">' + ICON.pin + '</span><span>' + esc(c("mapLabel")) +
    '</span><span class="map-open">' + ICON.arrow + '</span></span><span class="map-coordinates">' +
    (hasCoords ? Number(coords.lat).toFixed(4) + "° N · " + Number(coords.lng).toFixed(4) + "° E" : "CAFÉ LOCATION") +
    '</span></button><button class="address-card" type="button" data-open-route><span class="address-icon">' + ICON.pin +
    '</span><span class="address-copy"><small>' + (language === "fa" ? "نشانی کافه" : "Café address") +
    '</small><strong>' + esc(t(address.line) || c("addressFallback")) + '</strong></span><span class="address-arrow">' +
    ICON.arrow + '</span></button><p class="sample-note">' + esc(c("sample")) +
    '</p><button class="primary-button directions-button" type="button" data-open-route">' + ICON.pin +
    "<span>" + esc(c("chooseMap")) + "</span></button></section>";
}

function renderContact() {
  const brand = content.brand || {}, phone = String(brand.phone || "");
  const socials = (content.socials || []).filter(function (social) { return social.url; });
  const socialHtml = socials.map(function (social) {
    return '<a class="social-link" href="' + esc(social.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
      esc(t(social.label) || social.platform) + '"><span class="social-icon">' +
      (ICON[social.platform] || ICON.arrow) + "</span><span>" + esc(t(social.label) || social.platform) + "</span>" + ICON.arrow + "</a>";
  }).join("");
  $("#view-root").innerHTML = '<section class="page-section contact-page" aria-labelledby="page-title"><div class="contact-brand">' +
    '<span class="contact-logo-wrap"><img src="' + esc(brand.logo || "assets/logo.svg") + '" alt="' + esc(t(brand.name)) +
    '"></span><p class="eyebrow">' + (language === "fa" ? "از دیدنت خوشحال می‌شویم" : "We’d love to see you") +
    '</p><h2 id="page-title">' + esc(t(brand.name) || "نام کافه") + '</h2><p class="contact-tagline">' + esc(t(brand.tagline)) +
    '</p><span class="contact-divider"><i></i><span>✳</span><i></i></span><p class="section-lead contact-intro">' +
    esc(c("contactIntro")) + '</p></div><div class="contact-details"><div class="detail-row"><span class="detail-icon">' +
    ICON.clock + '</span><span><small>' + esc(c("hours")) + '</small><strong>' + esc(t(brand.hours) || c("hoursFallback")) +
    '</strong></span></div><div class="detail-row"><span class="detail-icon">' + ICON.pin + '</span><span><small>' +
    (language === "fa" ? "آدرس" : "Address") + '</small><strong>' + esc(t(content.address && content.address.line)) +
    '</strong></span></div></div><a class="primary-button call-button" href="tel:' + esc(phone) + '">' +
    ICON.coffee + "<span>" + esc(c("call")) + '</span><strong dir="ltr">' + esc(phone) + "</strong></a>" +
    (socialHtml ? '<div class="social-block"><p class="eyebrow">' + esc(c("socials")) +
      '</p><div class="social-links">' + socialHtml + "</div></div>" : "") + "</section>";
}

function renderOrder() {
  const chosen = allItems().filter(function (item) { return qty(item.id) > 0; });
  const rows = chosen.map(function (item) {
    return '<article class="order-item"><div class="order-item-icon">' + ICON.coffee +
      '</div><div class="order-item-copy"><h3>' + esc(t(item.name)) + "</h3><p>" + money(item.priceToman) +
      ' <span class="multiply">× ' + qty(item.id).toLocaleString(language === "fa" ? "fa-IR" : "en-US") + '</span></p></div><strong class="order-item-sum">' +
      money(item.priceToman * qty(item.id)) + '</strong><div class="quantity-control order-quantity">' +
      '<button type="button" data-step="-1" data-id="' + esc(item.id) + '" aria-label="' + esc(c("decrease")) + '">−</button><span>' +
      qty(item.id).toLocaleString(language === "fa" ? "fa-IR" : "en-US") + '</span><button type="button" data-step="1" data-id="' +
      esc(item.id) + '" aria-label="' + esc(c("increase")) + '">+</button></div></article>';
  }).join("");
  const filled = '<div class="order-list">' + rows + '</div><div class="order-summary"><div class="summary-label"><span>' +
    esc(c("total")) + '</span><small>' + countAll().toLocaleString(language === "fa" ? "fa-IR" : "en-US") + " " + esc(c("items")) +
    '</small></div><strong class="summary-total">' + money(totalPrice()) + '</strong></div><button class="primary-button screenshot-button" type="button" data-save>' +
    ICON.arrow + "<span>" + esc(c("saveImage")) + '</span></button><p class="order-note">' + esc(c("note")) + "</p>";
  const empty = '<div class="empty-order"><span class="empty-cup">' + ICON.coffee + '</span><h3>' +
    esc(c("empty")) + '</h3><p>' + esc(c("emptyHint")) +
    '</p><button class="text-button" type="button" data-menu>' + (language === "fa" ? "رفتن به منو ←" : "Back to menu →") + "</button></div>";
  $("#view-root").innerHTML = '<section class="page-section order-page" aria-labelledby="page-title"><div class="page-heading"><div>' +
    '<p class="eyebrow">' + (language === "fa" ? "یک نگاه آخر" : "One last look") + '</p><h2 id="page-title">' +
    esc(c("order")) + '<span class="heading-dot">.</span></h2><p class="section-lead">' + esc(c("orderIntro")) +
    '</p></div>' + (chosen.length ? '<button class="text-button clear-button" type="button" data-clear>' + esc(c("clear")) + "</button>" : "") +
    "</div>" + (chosen.length ? filled : empty) + "</section>";
}

function updateBadge() {
  const badge = $("#cart-badge"), count = countAll();
  badge.textContent = count.toLocaleString(language === "fa" ? "fa-IR" : "en-US");
  badge.hidden = count === 0;
  badge.classList.remove("badge-pop");
  if (count) requestAnimationFrame(function () { badge.classList.add("badge-pop"); });
}
function showToast(message) {
  const target = $("#toast");
  target.textContent = message;
  target.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { target.classList.remove("is-visible"); }, 1800);
}
function animateOrderFlight(source, itemId) {
  const destination = $(".order-nav-icon");
  const item = findItem(itemId);
  if (!source || !destination || !item || !Element.prototype.animate) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const from = source.getBoundingClientRect();
  const to = destination.getBoundingClientRect();
  const startX = from.left + from.width / 2;
  const startY = from.top + from.height / 2;
  const endX = to.left + to.width / 2;
  const endY = to.top + to.height / 2;
  const flight = document.createElement("span");
  flight.className = "flight-order-pill";
  flight.setAttribute("aria-hidden", "true");
  flight.dir = language === "fa" ? "rtl" : "ltr";
  flight.innerHTML = ICON.coffee + "<span>" + esc(t(item.name)) + "</span>";
  flight.style.left = startX + "px";
  flight.style.top = startY + "px";
  document.body.appendChild(flight);

  const midpointX = startX + (endX - startX) * 0.52;
  const midpointY = startY + (endY - startY) * 0.52 - 24;
  const animation = flight.animate([
    { left: startX + "px", top: startY + "px", transform: "translate(-50%, -50%) scale(1)", opacity: 1, offset: 0 },
    { left: midpointX + "px", top: midpointY + "px", transform: "translate(-50%, -50%) scale(.82)", opacity: 1, offset: .55 },
    { left: endX + "px", top: endY + "px", transform: "translate(-50%, -50%) scale(.22)", opacity: 0, offset: 1 }
  ], { duration: 680, easing: "cubic-bezier(.22,.72,.26,1)", fill: "forwards" });
  animation.onfinish = function () {
    flight.remove();
    const badge = $("#cart-badge");
    badge.classList.remove("badge-pop");
    void badge.offsetWidth;
    badge.classList.add("badge-pop");
  };
}
function setQty(id, next) {
  if (!findItem(id)) return;
  const old = qty(id);
  if (next <= 0) delete cart[id]; else cart[id] = Math.min(99, next);
  saveCart();
  if (view === "menu") renderResults();
  if (view === "order") renderOrder();
  if (next > old) showToast(c("added"));
  else if (next < old) showToast(c("removed"));
}

function openRoute() {
  const address = content.address || {}, coords = address.coordinates || {};
  const ok = Number.isFinite(Number(coords.lat)) && Number.isFinite(Number(coords.lng));
  const destination = ok ? String(coords.lat) + "," + String(coords.lng) : t(address.line);
  const enc = encodeURIComponent(destination), lat = encodeURIComponent(coords.lat == null ? "" : coords.lat);
  const lng = encodeURIComponent(coords.lng == null ? "" : coords.lng), zoom = Number(address.mapZoom) || 16;
  const urls = [
    "https://www.google.com/maps/dir/?api=1&destination=" + enc,
    ok ? "https://balad.ir/p?latitude=" + lat + "&longitude=" + lng : "https://balad.ir/search?query=" + enc,
    ok ? "https://neshan.org/maps/@" + lat + "," + lng + "," + zoom + "z" : "https://neshan.org/maps/search/" + enc,
    ok ? "https://waze.com/ul?ll=" + lat + "%2C" + lng + "&navigate=yes" : "https://waze.com/ul?q=" + enc + "&navigate=yes"
  ];
  $("#route-title").textContent = c("chooseMap");
  $("#dialog-address").textContent = t(address.line);
  $("#route-options").innerHTML = c("maps").map(function (label, i) {
    const key = ["google", "balad", "neshan", "waze"][i], mark = ["G", "ب", "ن", "W"][i];
    return '<a class="route-option route-' + key + '" href="' + urls[i] +
      '" target="_blank" rel="noopener noreferrer"><span class="route-logo">' + mark +
      "</span><span>" + esc(label) + "</span>" + ICON.arrow + "</a>";
  }).join("");
  const dialog = $("#route-dialog");
  if (!dialog.open) dialog.showModal();
}

function saveImage() {
  const chosen = allItems().filter(function (item) { return qty(item.id) > 0; });
  if (!chosen.length) return;
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { drawImage(chosen); });
  else drawImage(chosen);
}
function drawImage(chosen) {
  const canvas = document.createElement("canvas"), width = 900, row = 82;
  canvas.width = width; canvas.height = 270 + chosen.length * row + 150;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = PALETTE.cream; ctx.fillRect(0, 0, width, canvas.height);
  ctx.fillStyle = PALETTE.paper; ctx.beginPath(); ctx.roundRect(32, 32, width - 64, canvas.height - 64, 32); ctx.fill();
  ctx.direction = language === "fa" ? "rtl" : "ltr";
  ctx.textAlign = "right"; ctx.fillStyle = PALETTE.muted; ctx.font = "500 24px Outfit, Vazirmatn, sans-serif";
  ctx.fillText(t(content.brand && content.brand.name) || "کافه", width - 76, 96);
  const imageTitle = (language === "fa" ? "سفارش " : "Order · ") + (t(content.brand && content.brand.name) || "کافه");
  ctx.fillStyle = PALETTE.ink; ctx.font = "700 42px Outfit, Vazirmatn, sans-serif"; ctx.fillText(imageTitle, width - 76, 154);
  ctx.strokeStyle = PALETTE.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(76, 190); ctx.lineTo(width - 76, 190); ctx.stroke();
  let y = 248;
  chosen.forEach(function (item) {
    ctx.textAlign = "right"; ctx.fillStyle = PALETTE.ink; ctx.font = "600 27px Outfit, Vazirmatn, sans-serif"; ctx.fillText(t(item.name), width - 76, y);
    ctx.textAlign = "left"; ctx.fillStyle = PALETTE.muted; ctx.font = "400 20px Outfit, Vazirmatn, sans-serif";
    ctx.fillText(qty(item.id).toLocaleString(language === "fa" ? "fa-IR" : "en-US") + " × " + Number(item.priceToman).toLocaleString(language === "fa" ? "fa-IR" : "en-US") + " " + c("toman"), 76, y);
    ctx.textAlign = "right"; ctx.fillStyle = PALETTE.ink; ctx.font = "600 22px Outfit, Vazirmatn, sans-serif";
    ctx.fillText((item.priceToman * qty(item.id)).toLocaleString(language === "fa" ? "fa-IR" : "en-US") + " " + c("toman"), width - 76, y + 34);
    y += row;
  });
  const totalY = canvas.height - 126;
  ctx.strokeStyle = PALETTE.line; ctx.beginPath(); ctx.moveTo(76, totalY - 38); ctx.lineTo(width - 76, totalY - 38); ctx.stroke();
  ctx.fillStyle = PALETTE.coffee; ctx.textAlign = "right"; ctx.font = "700 25px Outfit, Vazirmatn, sans-serif"; ctx.fillText(c("total"), width - 76, totalY);
  ctx.textAlign = "left"; ctx.fillText(totalPrice().toLocaleString(language === "fa" ? "fa-IR" : "en-US") + " " + c("toman"), 76, totalY);
  const link = document.createElement("a"); link.download = "cafe-order.png"; link.href = canvas.toDataURL("image/png"); link.click();
  showToast(c("imageSaved"));
}

function loadSheet(endpoint) {
  return new Promise(function (resolve, reject) {
    const callback = "__cafeSheetResponse", script = document.createElement("script");
    let timer;
    function clean() { script.remove(); delete window[callback]; clearTimeout(timer); }
    window[callback] = function (data) { clean(); resolve(data); };
    script.onerror = function () { clean(); reject(new Error("Google Sheets endpoint unavailable")); };
    timer = setTimeout(function () { clean(); reject(new Error("Google Sheets request timed out")); }, 9000);
    script.src = endpoint + (endpoint.includes("?") ? "&" : "?") + "callback=" + callback + "&_=" + Date.now();
    document.head.appendChild(script);
  });
}

$$(".nav-item").forEach(function (button) {
  button.addEventListener("click", function () { view = button.dataset.view; render(); window.scrollTo({ top: 0, behavior: "smooth" }); });
});
$("#view-root").addEventListener("input", function (event) {
  if (event.target.id === "menu-search") {
    query = event.target.value;
    const clearButton = $("#search-clear");
    if (clearButton) clearButton.hidden = !query;
    renderResults();
  }
});
$("#view-root").addEventListener("click", function (event) {
  if (event.target.closest("[data-language-switch]")) {
    language = language === "fa" ? "en" : "fa";
    render(); return;
  }
  const add = event.target.closest("[data-add]");
  if (add) {
    animateOrderFlight(add, add.dataset.add);
    return setQty(add.dataset.add, qty(add.dataset.add) + 1);
  }
  const step = event.target.closest("[data-step]");
  if (step) {
    if (Number(step.dataset.step) > 0) animateOrderFlight(step, step.dataset.id);
    return setQty(step.dataset.id, qty(step.dataset.id) + Number(step.dataset.step));
  }
  const categoryLink = event.target.closest("[data-category-link]");
  if (categoryLink) {
    event.preventDefault();
    scrollToCategory(categoryLink.dataset.categoryId);
  }
  if (event.target.closest("[data-clear-search]")) {
    query = "";
    const input = $("#menu-search");
    if (input) { input.value = ""; input.focus(); }
    const clearButton = $("#search-clear");
    if (clearButton) clearButton.hidden = true;
    renderResults();
  }
  if (event.target.closest("[data-clear]")) { cart = {}; saveCart(); renderOrder(); return showToast(c("cleared")); }
  if (event.target.closest("[data-save]")) return saveImage();
  if (event.target.closest("[data-menu]")) { view = "menu"; render(); return window.scrollTo({ top: 0, behavior: "smooth" }); }
  if (event.target.closest("[data-open-route]")) openRoute();
});
$$("[data-close-dialog]").forEach(function (button) { button.addEventListener("click", function () { $("#route-dialog").close(); }); });
$("#route-dialog").addEventListener("click", function (event) {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
window.addEventListener("scroll", scheduleCategoryScrollSync, { passive: true });
window.addEventListener("scrollend", finishProgrammaticCategoryJump, { passive: true });

(async function start() {
  language = "fa";
  if (content.sheetEndpoint) {
    try {
      const remote = await loadSheet(content.sheetEndpoint);
      if (remote && Array.isArray(remote.categories)) content = remote;
    } catch (error) { console.warn("Using content.js because Sheets could not be loaded.", error); }
  }
  render();
  window.scrollTo(0, 0);
})();
