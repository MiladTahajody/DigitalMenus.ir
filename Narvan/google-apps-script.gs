/*
 * Narvan Cafe menu -> Google Sheets
 * Spreadsheet tabs: Categories, Items
 * Public read-only JSONP endpoint for the static menu website.
 * Do not put private information in these two sheets.
 */
const SPREADSHEET_ID = "PASTE_YOUR_SPREADSHEET_ID_HERE";

function doGet(e) {
  const callback = e && e.parameter ? String(e.parameter.callback || "") : "";
  try {
    return output_(buildCafeContent_(), callback);
  } catch (error) {
    return output_({ error: String(error && error.message || error) }, callback);
  }
}

function buildCafeContent_() {
  if (!SPREADSHEET_ID || SPREADSHEET_ID.indexOf("PASTE_") === 0) {
    throw new Error("Set SPREADSHEET_ID in the script before deploying.");
  }

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const categoryById = Object.create(null);
  const categoryOrder = [];

  readRows_(spreadsheet, "Categories").forEach(function (row) {
    const id = String(row.id == null ? "" : row.id).trim();
    if (!id) return;
    if (Object.prototype.hasOwnProperty.call(categoryById, id)) {
      throw new Error('Duplicate category id: "' + id + '".');
    }

    const name = localized_(row.name_fa, row.name_en);
    if (!name.fa.trim() && !name.en.trim()) return;
    categoryById[id] = { id: id, name: name, items: [] };
    categoryOrder.push(id);
  });

  readRows_(spreadsheet, "Items").forEach(function (row) {
    const categoryId = String(row.category_id == null ? "" : row.category_id).trim();
    const category = categoryById[categoryId];
    if (!category || !isAvailable_(row.available)) return;

    const name = localized_(row.name_fa, row.name_en);
    if (!name.fa.trim() && !name.en.trim()) return;

    const price = number_(row.price_toman, null);
    if (price === null) return;

    category.items.push({
      id: "sheet-item-" + row.__rowNumber,
      name: name,
      description: localized_(row.description_fa, row.description_en),
      priceToman: price,
      sortOrder: number_(row.sort_order, row.__rowNumber),
      sourceRow: row.__rowNumber
    });
  });

  const categories = categoryOrder.map(function (id) {
    const category = categoryById[id];
    category.items.sort(function (a, b) {
      return a.sortOrder - b.sortOrder || a.sourceRow - b.sourceRow;
    });
    category.items.forEach(function (item) {
      delete item.sortOrder;
      delete item.sourceRow;
    });
    return category;
  }).filter(function (category) {
    return category.items.length > 0;
  });

  // Brand, contact, address and social links stay in the local content.js file.
  // Icons are intentionally not read from Sheets.
  return { categories: categories };
}

function readRows_(spreadsheet, tabName) {
  const sheet = spreadsheet.getSheetByName(tabName);
  if (!sheet) throw new Error('Missing sheet tab: "' + tabName + '".');

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values[0].map(function (value) { return String(value || "").trim(); });

  return values.slice(1).map(function (row, index) {
    return { row: row, rowNumber: index + 2 };
  }).filter(function (entry) {
    return entry.row.some(function (value) { return value !== "" && value !== null; });
  }).map(function (entry) {
    const result = { __rowNumber: entry.rowNumber };
    headers.forEach(function (header, index) {
      if (header) result[header] = entry.row[index];
    });
    return result;
  });
}

function localized_(fa, en) {
  return { fa: fa == null ? "" : String(fa), en: en == null ? "" : String(en) };
}

function number_(value, fallback) {
  if (typeof value === "number") return Number.isFinite(value) ? value : fallback;
  const raw = String(value == null ? "" : value).trim();
  if (!raw) return fallback;
  const normalized = raw
    .replace(/[۰-۹]/g, function (digit) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(digit); })
    .replace(/[٠-٩]/g, function (digit) { return "٠١٢٣٤٥٦٧٨٩".indexOf(digit); })
    .replace(/[٬,،\s]/g, "");
  const result = Number(normalized);
  return Number.isFinite(result) ? result : fallback;
}

function isAvailable_(value) {
  if (value === false || value === 0) return false;
  const normalized = String(value == null ? "" : value).trim().toLowerCase().replace(/\s+/g, " ");
  return !["false", "0", "no", "ناموجود", "نا موجود", "unavailable", "out of stock", "sold out"].includes(normalized);
}

function output_(data, callback) {
  const body = JSON.stringify(data);
  if (callback && /^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput(callback + "(" + body + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}
