/* localStorage 儲存包裝與匯出／匯入工具（前綴統一為 trip2027_） */
(function () {
  var PREFIX = 'trip2027_';

  var KEYS = {
    packing: PREFIX + 'packing',
    shopping: PREFIX + 'shopping',
    rate: PREFIX + 'jpy_to_twd'
  };

  var STORAGE_AVAILABLE = (function () {
    try {
      var testKey = PREFIX + '__test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  })();

  function safeGet(key, fallback) {
    if (!STORAGE_AVAILABLE) return fallback;
    try {
      var raw = window.localStorage.getItem(key);
      if (raw === null) return fallback;
      var parsed = JSON.parse(raw);
      return parsed;
    } catch (e) {
      // 資料損毀時退回預設值，避免整個頁面卡死
      return fallback;
    }
  }

  function safeSet(key, value) {
    if (!STORAGE_AVAILABLE) return false;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function makeId(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function normalizeChecklist(items, prefix) {
    if (!Array.isArray(items)) return null;
    var out = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (!item || typeof item !== 'object') return null;
      if (typeof item.text !== 'string' || !item.text.trim()) return null;
      out.push({
        id: typeof item.id === 'string' && item.id ? item.id : makeId(prefix),
        category: typeof item.category === 'string' && item.category.trim() ? item.category.trim() : '其他',
        text: item.text.trim(),
        note: typeof item.note === 'string' ? item.note.trim() : '',
        done: Boolean(item.done)
      });
    }
    return out;
  }

  function getDefaultPacking() {
    var list = (window.TRIP_DATA && window.TRIP_DATA.defaultPacking) || [];
    return list.map(function (item, idx) {
      return {
        id: 'pack_default_' + idx,
        category: item.category || '其他',
        text: item.text,
        note: item.note || '',
        done: false
      };
    });
  }

  function getDefaultShopping() {
    var list = (window.TRIP_DATA && window.TRIP_DATA.defaultShopping) || [];
    return list.map(function (item, idx) {
      return {
        id: 'shop_default_' + idx,
        category: item.category || '購物',
        text: item.text,
        note: item.note || '',
        done: false
      };
    });
  }

  function loadPacking() {
    var raw = safeGet(KEYS.packing, null);
    var normalized = normalizeChecklist(raw, 'pack');
    return normalized !== null ? normalized : getDefaultPacking();
  }

  function savePacking(list) {
    return safeSet(KEYS.packing, list);
  }

  function loadShopping() {
    var raw = safeGet(KEYS.shopping, null);
    var normalized = normalizeChecklist(raw, 'shop');
    return normalized !== null ? normalized : getDefaultShopping();
  }

  function saveShopping(list) {
    return safeSet(KEYS.shopping, list);
  }

  function loadRate() {
    var raw = safeGet(KEYS.rate, '');
    if (raw === '' || raw === null || raw === undefined) return '';
    var num = Number(raw);
    if (!isFinite(num) || num <= 0) return '';
    return String(raw);
  }

  function saveRate(rateStr) {
    var trimmed = String(rateStr || '').trim();
    if (trimmed === '') return safeSet(KEYS.rate, '');
    var num = Number(trimmed);
    if (!isFinite(num) || num <= 0) return false;
    return safeSet(KEYS.rate, trimmed);
  }

  function buildExportPayload() {
    return {
      schema: 'trip2027-backup-v1',
      exportedAt: new Date().toISOString(),
      packing: loadPacking(),
      shopping: loadShopping(),
      jpyToTwdRate: loadRate()
    };
  }

  function validateImportPayload(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return { ok: false, error: '檔案格式錯誤：最外層必須是 JSON 物件。' };
    }
    var hasKnownKey = (
      'packing' in data ||
      'shopping' in data ||
      'jpyToTwdRate' in data
    );
    if (!hasKnownKey) {
      return { ok: false, error: '找不到本手冊的資料欄位（packing / shopping / jpyToTwdRate）。' };
    }
    var result = {};
    if ('packing' in data) {
      var pk = normalizeChecklist(data.packing, 'pack');
      if (pk === null) return { ok: false, error: '行李清單格式不正確。' };
      result.packing = pk;
    }
    if ('shopping' in data) {
      var sh = normalizeChecklist(data.shopping, 'shop');
      if (sh === null) return { ok: false, error: '購物清單格式不正確。' };
      result.shopping = sh;
    }
    if ('jpyToTwdRate' in data) {
      var rateVal = data.jpyToTwdRate;
      if (rateVal === '' || rateVal === null) {
        result.jpyToTwdRate = '';
      } else {
        var r = Number(rateVal);
        if (!isFinite(r) || r <= 0) return { ok: false, error: '匯率數值不正確。' };
        result.jpyToTwdRate = String(rateVal);
      }
    }
    return { ok: true, data: result };
  }

  function applyImportPayload(validData) {
    if ('packing' in validData) savePacking(validData.packing);
    if ('shopping' in validData) saveShopping(validData.shopping);
    if ('jpyToTwdRate' in validData) saveRate(validData.jpyToTwdRate);
  }

  window.TRIP_STORAGE = {
    KEYS: KEYS,
    isAvailable: STORAGE_AVAILABLE,
    makeId: makeId,
    getDefaultPacking: getDefaultPacking,
    getDefaultShopping: getDefaultShopping,
    loadPacking: loadPacking,
    savePacking: savePacking,
    loadShopping: loadShopping,
    saveShopping: saveShopping,
    loadRate: loadRate,
    saveRate: saveRate,
    buildExportPayload: buildExportPayload,
    validateImportPayload: validateImportPayload,
    applyImportPayload: applyImportPayload
  };
})();
