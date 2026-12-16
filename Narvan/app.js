const LIGHT_PALETTE = {
  cream: "#f5f0e7", paper: "#fffcf6", ink: "#30271f", muted: "#8a7b6b",
  coffee: "#6f4a35", accent: "#b4825d", line: "#e7dfd3", sage: "#e7ebe1"
};
const DARK_PALETTE = {
  cream: "#151412", paper: "#211f1c", ink: "#f4eee6", muted: "#bcb1a3",
  coffee: "#e3b27e", accent: "#e5b982", line: "#453d34", sage: "#2c302b"
};
let PALETTE = LIGHT_PALETTE;
const COPY = {
  fa: {
    menu: "منوی دیجیتال", menuIntro: "با خیال راحت انتخاب کن.", search: "جست‌وجو در منو",
    noResult: "چیزی با این نام پیدا نشد.", add: "افزودن", address: "منتظرت هستیم",
    addressIntro: "برای یک فنجان خوب، مسیر کوتاهی بیا.", mapLabel: "برای مسیریابی بزن",
    openDirections: "مسیریابی با نقشه", contact: "یک قرار خوب با قهوه",
    contactIntro: "روزت را با یک فنجان قهوه خوش‌ عطرتر کن.", call: "تماس با کافه",
    hours: "ساعت کاری", socials: "همراه ما باش", order: "سفارش تو",
    orderIntro: "هر چیزی که برای میزت انتخاب کرده‌ای.", empty: "هنوز چیزی انتخاب نکرده‌ای.",
    emptyHint: "از منو یک نوشیدنی یا خوراکی اضافه کن.", clear: "پاک کردن همه",
    saveImage: "ذخیره تصویر سفارش", total: "مبلغ کل", added: "به سفارشت اضافه شد",
    removed: "از سفارش کم شد", cleared: "سفارش پاک شد", imageSaved: "تصویر سفارش آماده شد",
    toman: "تومان", items: "آیتم",
    note: "این فهرست فقط برای یادآوری انتخاب‌هاست.", imageTitle: "سفارش کافه نارون",
    navMenu: "منو", navAddress: "آدرس", navContact: "تماس", navOrder: "سفارش",
    navLabel: "راهبری اصلی", decrease: "کم کردن", increase: "اضافه کردن", switchToDark: "فعال کردن تم تیره", switchToLight: "فعال کردن تم روشن",
    addressFallback: "نشانی را در content.js وارد کنید", hoursFallback: "ساعات کاری را وارد کنید",
    mapTitle: "نقشه موقعیت کافه", categoriesLabel: "دسته‌بندی منو"
  },
  en: {
    menu: "Digital Menu", menuIntro: "Take your time. Find your favourite.", search: "Search the menu",
    noResult: "No items found.", add: "Add", address: "Come on in",
    addressIntro: "A good cup is just around the corner.", mapLabel: "Tap to open directions",
    openDirections: "Open directions", contact: "Coffee makes a good meeting",
    contactIntro: "Make the day brighter, one cup at a time.", call: "Call the café",
    hours: "Opening hours", socials: "Find us online", order: "Your order",
    orderIntro: "Everything you have picked for your table.", empty: "Nothing here just yet.",
    emptyHint: "Add a drink or something to eat from the menu.", clear: "Clear all",
    saveImage: "Save order image", total: "Total", added: "Added to your order",
    removed: "Removed from your order", cleared: "Order cleared", imageSaved: "Your order image is ready",
    toman: "Toman", items: "items",
    note: "This list is a handy reminder of your choices.", imageTitle: "Narvan Café order",
    navMenu: "Menu", navAddress: "Address", navContact: "Contact", navOrder: "Order",
    navLabel: "Main navigation", decrease: "Decrease quantity", increase: "Increase quantity", switchToDark: "Switch to dark theme", switchToLight: "Switch to light theme",
    addressFallback: "Add the address in content.js", hoursFallback: "Add opening hours",
    mapTitle: "Café location map", categoriesLabel: "Menu categories"
  }
};

const ICON = {
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  coffee: '<svg viewBox="0 0 24 24"><path d="M5 9h12v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z"/><path d="M17 11h1a2.5 2.5 0 1 1 0 5h-2M8 5c0-1 1-1 1-2M12 5c0-1 1-1 1-2"/></svg>',
  call: '<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.25 1.02l-2.2 2.21Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M19 10.1c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.25"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></svg>'
};
const SOCIAL_ICONS = {
  instagram: '<svg class="social-inline-svg" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 0C5.829 0 5.556 0.01 4.703 0.048C3.85 0.088 3.269 0.222 2.76 0.42C2.22584 0.620326 1.74214 0.935398 1.343 1.343C0.935398 1.74214 0.620326 2.22584 0.42 2.76C0.222 3.268 0.087 3.85 0.048 4.7C0.01 5.555 0 5.827 0 8.001C0 10.173 0.01 10.445 0.048 11.298C0.088 12.15 0.222 12.731 0.42 13.24C0.625 13.766 0.898 14.212 1.343 14.657C1.787 15.102 2.233 15.376 2.759 15.58C3.269 15.778 3.849 15.913 4.701 15.952C5.555 15.99 5.827 16 8 16C10.173 16 10.444 15.99 11.298 15.952C12.149 15.912 12.732 15.778 13.241 15.58C13.7748 15.3795 14.2581 15.0645 14.657 14.657C15.102 14.212 15.375 13.766 15.58 13.24C15.777 12.731 15.912 12.15 15.952 11.298C15.99 10.445 16 10.173 16 8C16 5.827 15.99 5.555 15.952 4.701C15.912 3.85 15.777 3.268 15.58 2.76C15.3797 2.22584 15.0646 1.74214 14.657 1.343C14.2579 0.935398 13.7742 0.620326 13.24 0.42C12.73 0.222 12.148 0.087 11.297 0.048C10.443 0.01 10.172 0 7.998 0H8ZM7.283 1.442H8.001C10.137 1.442 10.39 1.449 11.233 1.488C12.013 1.523 12.437 1.654 12.719 1.763C13.092 1.908 13.359 2.082 13.639 2.362C13.919 2.642 14.092 2.908 14.237 3.282C14.347 3.563 14.477 3.987 14.512 4.767C14.551 5.61 14.559 5.863 14.559 7.998C14.559 10.133 14.551 10.387 14.512 11.23C14.477 12.01 14.346 12.433 14.237 12.715C14.1078 13.0619 13.9032 13.3758 13.638 13.634C13.358 13.914 13.092 14.087 12.718 14.232C12.438 14.342 12.014 14.472 11.233 14.508C10.39 14.546 10.137 14.555 8.001 14.555C5.865 14.555 5.611 14.546 4.768 14.508C3.988 14.472 3.565 14.342 3.283 14.232C2.93583 14.1033 2.6216 13.899 2.363 13.634C2.09727 13.3756 1.89233 13.0614 1.763 12.714C1.654 12.433 1.523 12.009 1.488 11.229C1.45 10.386 1.442 10.133 1.442 7.996C1.442 5.859 1.45 5.608 1.488 4.765C1.524 3.985 1.654 3.561 1.764 3.279C1.909 2.906 2.083 2.639 2.363 2.359C2.643 2.079 2.909 1.906 3.283 1.761C3.565 1.651 3.988 1.521 4.768 1.485C5.506 1.451 5.792 1.441 7.283 1.44V1.442ZM12.271 2.77C12.1449 2.77 12.0201 2.79483 11.9036 2.84308C11.7872 2.89132 11.6813 2.96203 11.5922 3.05118C11.503 3.14032 11.4323 3.24615 11.3841 3.36262C11.3358 3.4791 11.311 3.60393 11.311 3.73C11.311 3.85607 11.3358 3.9809 11.3841 4.09738C11.4323 4.21385 11.503 4.31968 11.5922 4.40882C11.6813 4.49797 11.7872 4.56868 11.9036 4.61692C12.0201 4.66517 12.1449 4.69 12.271 4.69C12.5256 4.69 12.7698 4.58886 12.9498 4.40882C13.1299 4.22879 13.231 3.98461 13.231 3.73C13.231 3.47539 13.1299 3.23121 12.9498 3.05118C12.7698 2.87114 12.5256 2.77 12.271 2.77ZM8.001 3.892C7.45607 3.8835 6.91489 3.98349 6.40898 4.18614C5.90306 4.3888 5.44251 4.69007 5.05415 5.07242C4.66579 5.45478 4.35736 5.91057 4.14684 6.41326C3.93632 6.91595 3.8279 7.4555 3.8279 8.0005C3.8279 8.5455 3.93632 9.08505 4.14684 9.58774C4.35736 10.0904 4.66579 10.5462 5.05415 10.9286C5.44251 11.3109 5.90306 11.6122 6.40898 11.8149C6.91489 12.0175 7.45607 12.1175 8.001 12.109C9.07954 12.0922 10.1082 11.6519 10.865 10.8833C11.6217 10.1146 12.0459 9.07917 12.0459 8.0005C12.0459 6.92183 11.6217 5.88641 10.865 5.11775C10.1082 4.34909 9.07954 3.90883 8.001 3.892ZM8.001 5.333C8.35124 5.333 8.69804 5.40198 9.02162 5.53601C9.34519 5.67004 9.6392 5.86649 9.88685 6.11415C10.1345 6.3618 10.331 6.65581 10.465 6.97938C10.599 7.30296 10.668 7.64976 10.668 8C10.668 8.35023 10.599 8.69704 10.465 9.02062C10.331 9.34419 10.1345 9.6382 9.88685 9.88585C9.6392 10.1335 9.34519 10.33 9.02162 10.464C8.69804 10.598 8.35124 10.667 8.001 10.667C7.29367 10.667 6.61531 10.386 6.11515 9.88585C5.61499 9.38569 5.334 8.70733 5.334 8C5.334 7.29267 5.61499 6.61431 6.11515 6.11415C6.61531 5.61399 7.29367 5.333 8.001 5.333Z" fill="currentColor"/></svg>',
  whatsapp: '<svg class="social-inline-svg" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M13.601 2.32606C12.8676 1.58555 11.9941 0.998501 11.0314 0.599149C10.0688 0.199797 9.03621 -0.00386082 7.994 5.54251e-05C3.627 5.54251e-05 0.068 3.55806 0.064 7.92606C0.064 9.32506 0.43 10.6861 1.121 11.8911L0 16.0001L4.204 14.8981C5.36649 15.5323 6.66975 15.8641 7.994 15.8631H7.998C12.366 15.8631 15.924 12.3051 15.928 7.93306C15.9289 6.89112 15.7237 5.85929 15.3241 4.897C14.9246 3.9347 14.3396 3.06095 13.601 2.32606ZM7.994 14.5211C6.81318 14.5201 5.65422 14.2024 4.638 13.6011L4.398 13.4571L1.904 14.1111L2.57 11.6781L2.414 11.4271C1.75381 10.3774 1.40465 9.16208 1.407 7.92206C1.407 4.29606 4.364 1.33806 7.998 1.33806C8.86374 1.3365 9.72123 1.50633 10.521 1.83775C11.3208 2.16916 12.0471 2.65562 12.658 3.26906C13.2709 3.8802 13.7568 4.6066 14.0877 5.40638C14.4186 6.20617 14.5879 7.06352 14.586 7.92906C14.582 11.5681 11.625 14.5211 7.994 14.5211ZM11.609 9.58706C11.412 9.48806 10.439 9.00906 10.256 8.94106C10.074 8.87606 9.941 8.84206 9.811 9.04006C9.678 9.23705 9.298 9.68606 9.184 9.81505C9.07 9.94806 8.952 9.96305 8.754 9.86506C8.557 9.76505 7.918 9.55706 7.162 8.88006C6.572 8.35506 6.177 7.70506 6.059 7.50806C5.945 7.31006 6.048 7.20406 6.147 7.10506C6.234 7.01706 6.344 6.87305 6.443 6.75906C6.543 6.64506 6.576 6.56106 6.641 6.42906C6.706 6.29506 6.675 6.18106 6.626 6.08206C6.576 5.98306 6.181 5.00606 6.014 4.61206C5.854 4.22306 5.691 4.27706 5.569 4.27206C5.455 4.26506 5.322 4.26506 5.189 4.26506C5.08857 4.26761 4.98976 4.29087 4.89873 4.33337C4.80771 4.37587 4.72643 4.4367 4.66 4.51206C4.478 4.71006 3.969 5.18906 3.969 6.16606C3.969 7.14305 4.679 8.08206 4.779 8.21506C4.877 8.34806 6.173 10.3471 8.162 11.2071C8.632 11.4121 9.002 11.5331 9.291 11.6251C9.766 11.7771 10.195 11.7541 10.537 11.7051C10.917 11.6471 11.708 11.2251 11.875 10.7621C12.039 10.2981 12.039 9.90206 11.989 9.81906C11.94 9.73506 11.807 9.68606 11.609 9.58706Z" fill="currentColor"/></svg>'
};
const CATEGORY_ICON_SVGS = {"assets/category-icons/breakfast.svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 20V10a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v10H5Z\"/><path d=\"M8 20v-6a4 4 0 0 1 8 0v6\"/><circle cx=\"12\" cy=\"14\" r=\"1\"/></svg>","assets/category-icons/brew.svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 5h12l-3 7H9L6 5Z\"/><path d=\"M8.2 9h7.6M9 12v3.5a3 3 0 0 0 6 0V12M8 20h8\"/></svg>","assets/category-icons/cold-drinks.svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 7h12l-1.5 13h-9L6 7Z\"/><path d=\"m11 3 5 4M9 10l2 2m3 1 2 2\"/></svg>","assets/category-icons/desserts.svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m4 13 10-7 6 7v6H4v-6Z\"/><path d=\"M4 13h16M8 19v-3m4 3v-3m4 3v-3\"/><circle cx=\"14.5\" cy=\"7.5\" r=\"1.2\"/></svg>","assets/category-icons/espresso.svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5Z\"/><path d=\"M16 11h1a2.5 2.5 0 1 1 0 5h-2\"/><path d=\"M8 7c1-.8 1-1.6 0-2.5M12 7c1-.8 1-1.6 0-2.5\"/></svg>","assets/category-icons/milk-coffee.svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 10h12v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-5Z\"/><path d=\"M16.5 11h1a2.5 2.5 0 1 1 0 5h-1.5\"/><path d=\"M10.5 12c-.8 1-1.4 1.7-1.4 2.4a1.4 1.4 0 0 0 2.8 0c0-.7-.6-1.4-1.4-2.4Z\"/></svg>","assets/category-icons/tea.svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 11h12v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-4Z\"/><path d=\"M16.5 12h1a2 2 0 1 1 0 4h-1\"/><path d=\"M10 3v5m0-1 2-2m-2 2L8 5\"/></svg>"};
const CATEGORY_ICON_BY_ID = {
  // Add a Google Sheets category id here to assign it a built-in icon.
  // Example: "new-category": "assets/category-icons/brew.svg"
};
const $ = function (selector, parent) { return (parent || document).querySelector(selector); };
const $$ = function (selector, parent) { return Array.from((parent || document).querySelectorAll(selector)); };
const CART_KEY = "narvan-cafe-order-v1";
let content = window.CAFE_CONTENT || {};
let view = "menu";
let language = "fa";
const THEME_KEY = "narvan-cafe-theme-v1";
let theme = "light";
try { theme = localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light"; } catch (_) {}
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
function applyTheme() {
  const root = document.documentElement;
  PALETTE = theme === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  Object.entries(PALETTE).forEach(function (entry) {
    root.style.setProperty("--" + entry[0], entry[1]);
  });
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = PALETTE.cream;
}
function updateThemeToggle() {
  const button = document.getElementById("theme-toggle");
  if (!button) return;
  const label = c(theme === "dark" ? "switchToLight" : "switchToDark");
  button.setAttribute("aria-label", label);
  button.title = label;
  button.innerHTML = theme === "dark"
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.6 8.6 0 0 1 8.9 3.8 8.7 8.7 0 1 0 20.2 15.1Z"/></svg>';
}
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
function categoryIconImage(category, className) {
  if (!category || !category.icon) return "";
  const inlineSvg = CATEGORY_ICON_SVGS[category.icon];
  if (inlineSvg) {
    return inlineSvg.replace("<svg ", '<svg class="' + className + '" aria-hidden="true" focusable="false" ');
  }
  return '<img class="' + className + '" src="' + esc(category.icon) + '" alt="" aria-hidden="true">';
}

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
  updateThemeToggle();
  $("#brand-name").textContent = t(content.brand && content.brand.name) || "نام کافه";
  $("#brand-kicker").textContent = t(content.brand && content.brand.tagline);
  $("#brand-logo").src = content.brand && content.brand.logo || "assets/logo.svg";
  $("#brand-logo").alt = t(content.brand && content.brand.name) || "نشان کافه";
  document.title = ($("#brand-name").textContent || "کافه") + " · " + c("menu");
  $("#header-mark").textContent = language === "fa" ? "از سال ۱۴۰۳" : "Since 2024";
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
      '" aria-current="' + (cat.id === activeCategoryId ? "true" : "false") + '">' + categoryIconImage(cat, "category-icon") + "<span>" + esc(t(cat.name)) + "</span></a>";
  }).join("");
  const switcher = hasEnglish()
    ? '<button class="language-switch" type="button" data-language-switch aria-label="' +
      (language === "fa" ? "Change language to English" : "تغییر زبان به فارسی") + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg><span>' +
      (language === "fa" ? "English" : "فارسی") + "</span></button>" : "";
  $("#view-root").innerHTML = '<section class="page-section menu-page" aria-labelledby="page-title">' +
    '<div class="page-heading menu-heading"><div><p class="eyebrow">' + esc(t(content.brand && content.brand.tagline)) +
    '</p><h2 id="page-title">' + esc(c("menu")) + '<span class="heading-dot">.</span></h2><p class="section-lead">' +
    esc(c("menuIntro")) + '</p></div>' + switcher + '</div><div class="menu-sticky-tools"><div class="search-box">' +
    '<span class="search-icon"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.4"/><path d="m16 16 4 4"/></svg></span>' +
    '<input id="menu-search" type="search" value="' + esc(query) + '" placeholder="' + esc(c("search")) +
    '" autocomplete="off" aria-label="' + esc(c("search")) + '"><button id="search-clear" class="search-clear" type="button" data-clear-search aria-label="' +
    (language === "fa" ? "پاک کردن جست‌وجو" : "Clear search") + '"' + (query ? "" : " hidden") +
    '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>' +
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
      '"><div class="category-heading"><div><h3 id="heading-' + esc(cat.id) + '">' + categoryIconImage(cat, "category-icon") + "<span>" + esc(t(cat.name)) + "</span></h3>" +
      (t(cat.description) ? "<p>" + esc(t(cat.description)) + "</p>" : "") +
      '</div><span class="category-count">' + group.visible.length.toLocaleString(language === "fa" ? "fa-IR" : "en-US", { minimumIntegerDigits: 2, useGrouping: false }) + "</span></div>" +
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

function directionsUrl(address) {
  const coords = address.coordinates || {};
  const hasCoords = Number.isFinite(Number(coords.lat)) && Number.isFinite(Number(coords.lng));
  const destination = hasCoords ? String(coords.lat) + "," + String(coords.lng) : t(address.line);
  const encoded = encodeURIComponent(destination);
  if (/android/i.test(navigator.userAgent || "")) return "geo:0,0?q=" + encoded;
  return "https://www.google.com/maps/dir/?api=1&destination=" + encoded;
}

function renderAddress() {
  const address = content.address || {}, coords = address.coordinates || {};
  const hasCoords = Number.isFinite(Number(coords.lat)) && Number.isFinite(Number(coords.lng));
  const place = hasCoords ? encodeURIComponent(String(coords.lat) + "," + String(coords.lng)) : encodeURIComponent(t(address.line));
  const map = "https://www.google.com/maps?q=" + place + "&z=" + (Number(address.mapZoom) || 16) + "&output=embed";
  const directions = directionsUrl(address);
  $("#view-root").innerHTML = '<section class="page-section address-page" aria-labelledby="page-title"><div class="page-heading"><div>' +
    '<p class="eyebrow">' + (language === "fa" ? "اینجا یک گوشه دنج داریم" : "A little corner to call yours") +
    '</p><h2 id="page-title">' + esc(c("address")) + '<span class="heading-dot">.</span></h2><p class="section-lead">' +
    esc(c("addressIntro")) + '</p></div></div><a class="map-card" href="' + esc(directions) + '" aria-label="' +
    esc(c("openDirections")) + '"><iframe src="' + esc(map) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="' + esc(c("mapTitle")) + '" tabindex="-1"></iframe>' +
    '<span class="map-coordinates">' +
    (hasCoords ? Number(coords.lat).toFixed(4) + "° N · " + Number(coords.lng).toFixed(4) + "° E" : "CAFÉ LOCATION") +
    '</span></a><a class="address-card" href="' + esc(directions) + '"><span class="address-icon">' + ICON.pin +
    '</span><span class="address-copy"><small>' + (language === "fa" ? "نشانی کافه" : "Café address") +
    '</small><strong>' + esc(t(address.line) || c("addressFallback")) + '</strong></span><span class="address-arrow">' +
    ICON.arrow + '</span></a><p class="sample-note">' + esc(c("sample")) +
    '</p><a class="primary-button directions-button" href="' + esc(directions) + '">' + ICON.pin +
    "<span>" + esc(c("openDirections")) + "</span></a></section>";
}

function renderContact() {
  const brand = content.brand || {}, phone = String(brand.phone || "");
  const socials = (content.socials || []).filter(function (social) { return social.url; });
  const socialHtml = socials.map(function (social) {
    return '<a class="social-link" href="' + esc(social.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
      esc(t(social.label) || social.platform) + '"><span class="social-icon">' +
      (social.platform === "instagram" || social.platform === "whatsapp"
        ? SOCIAL_ICONS[social.platform]
        : (ICON[social.platform] || ICON.arrow)) + "</span><span>" + esc(t(social.label) || social.platform) + "</span>" + ICON.arrow + "</a>";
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
    ICON.call + "<span>" + esc(c("call")) + "</span></a>" +
    (socialHtml ? '<div class="social-block"><p class="eyebrow">' + esc(c("socials")) +
      '</p><div class="social-links">' + socialHtml + "</div></div>" : "") + "</section>";
}

function renderOrder() {
  const chosen = allItems().filter(function (item) { return qty(item.id) > 0; });
  const rows = chosen.map(function (item) {
    return '<article class="order-item"><div class="order-item-icon">' + (categoryIconImage(item.category, "cart-category-icon") || ICON.coffee) +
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
    '</p><button class="text-button" type="button" data-menu>' + (language === "fa" ? "→ رفتن به منو" : "← Back to menu") + "</button></div>";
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

document.getElementById("theme-toggle").addEventListener("click", function () {
  theme = theme === "dark" ? "light" : "dark";
  try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  applyTheme();
  render();
});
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
});
window.addEventListener("scroll", scheduleCategoryScrollSync, { passive: true });
window.addEventListener("scrollend", finishProgrammaticCategoryJump, { passive: true });

(async function start() {
  language = "fa";
  applyTheme();
  if (content.sheetEndpoint) {
    try {
      const remote = await loadSheet(content.sheetEndpoint);
      if (remote && Array.isArray(remote.categories)) {
        const localCategories = Array.isArray(content.categories) ? content.categories : [];
        const localById = new Map(localCategories.map(function (category) {
          return [String(category.id), category];
        }));
        const categories = remote.categories.map(function (category) {
          const id = String(category && category.id || "");
          const local = localById.get(id);
          const icon = Object.prototype.hasOwnProperty.call(CATEGORY_ICON_BY_ID, id)
            ? CATEGORY_ICON_BY_ID[id]
            : (local && local.icon) || "";
          return Object.assign({}, local || {}, category || {}, { icon: icon });
        });
        content = Object.assign({}, content, { categories: categories });
      }
    } catch (error) { console.warn("Using content.js because Sheets could not be loaded.", error); }
  }
  render();
  window.scrollTo(0, 0);
})();
