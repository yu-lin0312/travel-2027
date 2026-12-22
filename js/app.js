/* 旅遊手冊前端邏輯（拼貼手帳 & 實體票券風；純原生 JS、不使用 ES module 或 fetch） */
(function () {
  var DATA = window.TRIP_DATA;
  var ICONS = window.ICONS;
  var STORAGE = window.TRIP_STORAGE;

  var TABS = [
    { id: 'flights', label: '航班住宿', icon: 'plane' },
    { id: 'days', label: '每日行程', icon: 'calendar' },
    { id: 'meals', label: '三餐總表', icon: 'food' },
    { id: 'packing', label: '行李準備', icon: 'checklist' },
    { id: 'shopping', label: '購物清單', icon: 'bag' },
    { id: 'budget', label: '費用總覽', icon: 'coin' },
    { id: 'spots', label: '打卡地點', icon: 'pin' },
    { id: 'info', label: '實用資訊', icon: 'info' }
  ];

  var CITY_EN_MAP = {
    '札幌': 'SAPPORO',
    '小樽': 'OTARU',
    '洞爺湖': 'LAKE TOYA',
    '福岡': 'FUKUOKA',
    '太宰府': 'DAZAIFU'
  };

  var state = {
    activeTab: 'flights',
    selectedDay: getInitialDay(),
    editingPackingId: null,
    editingShoppingId: null
  };

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatNumber(num) {
    return Number(num || 0).toLocaleString('zh-TW', { maximumFractionDigits: 0 });
  }

  function formatMoney(num, currency) {
    if (currency === 'JPY') {
      return formatNumber(Math.round(num)) + ' 日圓';
    }
    return 'NT$ ' + formatNumber(Math.round(num));
  }

  function getTodayIso() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function getInitialDay() {
    var today = getTodayIso();
    for (var i = 0; i < DATA.days.length; i++) {
      if (DATA.days[i].date === today) {
        return DATA.days[i].day;
      }
    }
    return 1;
  }

  function calcDuration(timeStr) {
    var match = /^(\d{1,2}):(\d{2})\s*[-–~]\s*(\d{1,2}):(\d{2})$/.exec(String(timeStr || '').trim());
    if (!match) return '';
    var startMin = Number(match[1]) * 60 + Number(match[2]);
    var endMin = Number(match[3]) * 60 + Number(match[4]);
    var diff = endMin - startMin;
    if (diff <= 0) return '';
    var h = Math.floor(diff / 60);
    var m = diff % 60;
    if (h > 0 && m > 0) return h + ' 小時 ' + m + ' 分';
    if (h > 0) return h + ' 小時';
    return m + ' 分鐘';
  }

  function mapUrl(query) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }

  function getHotelById(id) {
    for (var i = 0; i < DATA.hotels.length; i++) {
      if (DATA.hotels[i].id === id) return DATA.hotels[i];
    }
    return null;
  }

  function shortDate(iso) {
    var parts = iso.split('-');
    return Number(parts[1]) + '/' + Number(parts[2]);
  }

  function padDay(dayNum) {
    return dayNum < 10 ? '0' + dayNum : String(dayNum);
  }

  function renderMultiline(text) {
    if (!text) return '';
    return text.split('\n').map(function (line) {
      return '<p>' + escapeHtml(line) + '</p>';
    }).join('');
  }

  function renderBackupCardHtml(prefix) {
    var storageWarn = STORAGE.isAvailable
      ? ''
      : '<div class="sticky-note is-warn">' + ICONS.alert + '<span>瀏覽器目前無法使用 localStorage（可能為無痕或限制模式），資料重新整理後可能遺失。</span></div>';
    return (
      '<div class="card card-kraft card-washi">' +
        '<span class="washi-strip" aria-hidden="true">' + ICONS.washiKraft + '</span>' +
        storageWarn +
        '<div class="backup-bar">' +
          '<p class="backup-desc">資料僅儲存在這台裝置的瀏覽器中，不會自動跨裝置同步。可透過 JSON 檔備份或傳給旅伴匯入。</p>' +
          '<div class="backup-actions">' +
            '<button type="button" class="btn btn-sm" data-action="export-json">' + ICONS.download + '<span>匯出 JSON</span></button>' +
            '<label class="btn btn-sm" for="' + prefix + '-import-file">' + ICONS.upload + '<span>匯入 JSON</span></label>' +
            '<input class="hidden-file-input" id="' + prefix + '-import-file" type="file" accept=".json,application/json" data-action="import-json">' +
          '</div>' +
        '</div>' +
        '<div class="inline-feedback" data-role="backup-feedback" aria-live="polite"></div>' +
      '</div>'
    );
  }

  function bindBackupEvents(container) {
    var exportBtn = container.querySelector('[data-action="export-json"]');
    var importInput = container.querySelector('[data-action="import-json"]');
    var feedback = container.querySelector('[data-role="backup-feedback"]');

    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        var payload = STORAGE.buildExportPayload();
        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'travel-backup-' + getTodayIso() + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        if (feedback) {
          feedback.className = 'inline-feedback';
          feedback.textContent = '已匯出 JSON 備份檔。';
        }
      });
    }

    if (importInput) {
      importInput.addEventListener('change', function () {
        var file = importInput.files && importInput.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          var parsed;
          try {
            parsed = JSON.parse(String(reader.result || ''));
          } catch (e) {
            if (feedback) {
              feedback.className = 'inline-feedback is-error';
              feedback.textContent = '匯入失敗：不是有效的 JSON 檔案。';
            }
            importInput.value = '';
            return;
          }
          var check = STORAGE.validateImportPayload(parsed);
          if (!check.ok) {
            if (feedback) {
              feedback.className = 'inline-feedback is-error';
              feedback.textContent = '匯入失敗：' + check.error;
            }
            importInput.value = '';
            return;
          }
          var ok = window.confirm('確定要以這份檔案覆蓋目前裝置的行李、購物清單與匯率設定嗎？');
          if (!ok) {
            importInput.value = '';
            return;
          }
          STORAGE.applyImportPayload(check.data);
          renderChecklistTab('packing');
          renderChecklistTab('shopping');
          renderBudgetTab();
          renderInfoTab();
          var refreshedFeedback = container.querySelector('[data-role="backup-feedback"]');
          if (refreshedFeedback) {
            refreshedFeedback.className = 'inline-feedback';
            refreshedFeedback.textContent = '匯入成功，已更新資料。';
          }
        };
        reader.onerror = function () {
          if (feedback) {
            feedback.className = 'inline-feedback is-error';
            feedback.textContent = '讀取檔案時發生錯誤。';
          }
        };
        reader.readAsText(file, 'utf-8');
      });
    }
  }

  /* ---------- 扉頁、導覽列與 Hash 路由 ---------- */
  function initNav() {
    document.getElementById('brand-icon').innerHTML = ICONS.book;
    var washiEl = document.getElementById('header-washi');
    if (washiEl) washiEl.innerHTML = ICONS.washiBlue;
    var postmarkEl = document.getElementById('header-postmark');
    if (postmarkEl) postmarkEl.innerHTML = ICONS.postmark;

    var nav = document.getElementById('tab-nav-list');
    nav.innerHTML = TABS.map(function (tab) {
      return (
        '<button type="button" class="tab-btn" role="tab" ' +
        'id="nav-' + tab.id + '" data-tab="' + tab.id + '" aria-controls="tab-' + tab.id + '" aria-selected="false">' +
        ICONS[tab.icon] + '<span>' + escapeHtml(tab.label) + '</span>' +
        '</button>'
      );
    }).join('');

    nav.addEventListener('click', function (e) {
      var btn = e.target.closest('.tab-btn');
      if (!btn) return;
      var targetId = btn.getAttribute('data-tab');
      if (window.location.hash !== '#' + targetId) {
        window.location.hash = targetId;
      } else {
        setActiveTab(targetId);
      }
    });

    window.addEventListener('hashchange', function () {
      setActiveTab(getTabFromHash());
    });
  }

  function getTabFromHash() {
    var hash = window.location.hash.replace(/^#/, '').trim();
    for (var i = 0; i < TABS.length; i++) {
      if (TABS[i].id === hash) return hash;
    }
    return 'flights';
  }

  function setActiveTab(tabId) {
    state.activeTab = tabId;
    var buttons = document.querySelectorAll('.tab-btn');
    for (var i = 0; i < buttons.length; i++) {
      var isActive = buttons[i].getAttribute('data-tab') === tabId;
      buttons[i].setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive && buttons[i].scrollIntoView) {
        buttons[i].scrollIntoView({ behavior: 'auto', inline: 'nearest', block: 'nearest' });
      }
    }
    var panels = document.querySelectorAll('.tab-panel');
    for (var j = 0; j < panels.length; j++) {
      var match = panels[j].id === 'tab-' + tabId;
      panels[j].hidden = !match;
    }
  }

  /* ---------- 第一頁：航班住宿（實體登機證 ＋ 和紙膠帶訂房單） ---------- */
  function renderFlightsTab() {
    var el = document.getElementById('tab-flights');
    var flightsHtml = DATA.flights.map(function (f) {
      var isFk = f.region === 'fukuoka';
      return (
        '<article class="boarding-pass">' +
          '<div class="bp-top">' +
            '<div class="bp-band ' + (isFk ? 'is-fukuoka' : '') + '">' +
              '<span>' + escapeHtml(f.label) + ' ・ ' + escapeHtml(f.airline) + '</span>' +
              '<span class="bp-flight-no">' + escapeHtml(f.flightNo) + '</span>' +
            '</div>' +
            '<div class="bp-body">' +
              '<div class="bp-route">' +
                '<div class="bp-point">' +
                  '<div class="airport-code">' + escapeHtml(f.fromCode) + '</div>' +
                  '<div class="flight-time ' + (isFk ? 'is-fukuoka' : '') + '">' + escapeHtml(f.departTime) + '</div>' +
                  '<div class="airport-name">' + escapeHtml(f.fromName) + '</div>' +
                '</div>' +
                '<div class="bp-path ' + (isFk ? 'is-fukuoka' : '') + '">' + ICONS.flightPath + '</div>' +
                '<div class="bp-point is-end">' +
                  '<div class="airport-code">' + escapeHtml(f.toCode) + '</div>' +
                  '<div class="flight-time ' + (isFk ? 'is-fukuoka' : '') + '">' + escapeHtml(f.arriveTime) + '</div>' +
                  '<div class="airport-name">' + escapeHtml(f.toName) + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="bp-date-line">' + escapeHtml(f.date) + ' (' + escapeHtml(f.weekday) + ')</div>' +
            '</div>' +
          '</div>' +
          '<div class="bp-tear" aria-hidden="true">' +
            ICONS.ticketNotchLeft +
            '<div class="bp-tear-line"></div>' +
            ICONS.ticketNotchRight +
          '</div>' +
          '<div class="bp-stub">' +
            '<div class="bp-stub-left">' +
              '<span class="bp-airline">' + escapeHtml(f.costNote) + '</span>' +
              ICONS.ticketBarcode +
            '</div>' +
            '<div class="bp-stub-right">' +
              '<div class="bp-price-label">票價</div>' +
              '<div class="bp-price">' + formatMoney(f.costTwd, 'TWD') + '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var hotelsHtml = DATA.hotels.map(function (h, idx) {
      var isFk = h.region === 'fukuoka';
      var washiSvg = isFk ? ICONS.washiOrange : ICONS.washiBlue;
      var tiltClass = idx % 2 === 1 ? ' is-tilt-pos' : '';
      var onsiteParts = [];
      if (h.onsiteUpgradeJpy > 0) {
        onsiteParts.push('升等差額 ' + formatMoney(h.onsiteUpgradeJpy, 'JPY') + (h.onsiteUpgradeNote ? '（' + h.onsiteUpgradeNote + '）' : ''));
      }
      if (h.onsiteExtraJpy > 0) {
        onsiteParts.push(h.onsiteExtraLabel + ' ' + formatMoney(h.onsiteExtraJpy, 'JPY'));
      }
      if (h.onsiteTaxNote) {
        onsiteParts.push(h.onsiteTaxNote);
      }
      var onsiteText = onsiteParts.length > 0 ? onsiteParts.join('；') : '無額外現場費用記錄';

      return (
        '<article class="voucher-card">' +
          '<span class="washi-strip' + tiltClass + '" aria-hidden="true">' + washiSvg + '</span>' +
          '<div class="hotel-header">' +
            '<div>' +
              '<h3 class="hotel-name">' + escapeHtml(h.name) + '</h3>' +
              '<div class="expense-meta">' +
                '<span class="badge ' + (isFk ? 'badge-fukuoka' : 'badge-hokkaido') + '">' + escapeHtml(h.city) + '</span>' +
                '<span>' + escapeHtml(h.checkInDate) + ' – ' + escapeHtml(h.checkOutDate) + '</span>' +
              '</div>' +
            '</div>' +
            '<span class="nights-stamp ' + (isFk ? 'is-fukuoka' : '') + '">' + h.nights + ' 泊</span>' +
          '</div>' +
          '<dl class="kv-list">' +
            '<div class="kv-row"><dt>入住／退房</dt><dd>Check-in ' + escapeHtml(h.checkInTime) + ' ／ Check-out ' + escapeHtml(h.checkOutTime) + '</dd></div>' +
            '<div class="kv-row"><dt>房型與餐食</dt><dd>' + escapeHtml(h.roomInfo) + '</dd></div>' +
            '<div class="kv-row"><dt>線上已付</dt><dd class="money-strong">' + formatMoney(h.paidOnlineTwd, 'TWD') + '（2 人）</dd></div>' +
            '<div class="kv-row"><dt>現場支付</dt><dd>' + escapeHtml(onsiteText) + '</dd></div>' +
            '<div class="kv-row"><dt>早餐資訊</dt><dd>' + escapeHtml(h.breakfast) + '</dd></div>' +
            '<div class="kv-row"><dt>備註</dt><dd>' + escapeHtml(h.notes) + '</dd></div>' +
          '</dl>' +
          '<div class="card-actions">' +
            '<a class="map-link ' + (isFk ? 'is-fukuoka' : '') + '" href="' + mapUrl(h.mapQuery) + '" target="_blank" rel="noopener noreferrer">' +
              ICONS.pin + '<span>Google Maps</span>' + ICONS.external +
            '</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    el.innerHTML =
      '<div class="section-block">' +
        '<h2 class="section-heading">' + ICONS.plane + '<span>航班登機證</span><span class="section-heading-en">BOARDING PASS</span></h2>' +
        '<div class="card-grid cols-3">' + flightsHtml + '</div>' +
      '</div>' +
      '<div class="section-block">' +
        '<h2 class="section-heading">' + ICONS.hotel + '<span>住宿明細（共 4 間飯店、9 晚）</span><span class="section-heading-en">HOTEL VOUCHER</span></h2>' +
        '<div class="card-grid cols-2">' + hotelsHtml + '</div>' +
      '</div>';
  }

  /* ---------- 第二頁：每日行程（打孔吊牌 ＋ 垂直虛線時間軸） ---------- */
  function renderDaysTab() {
    var el = document.getElementById('tab-days');
    var currentDay = DATA.days[0];
    for (var i = 0; i < DATA.days.length; i++) {
      if (DATA.days[i].day === state.selectedDay) {
        currentDay = DATA.days[i];
        break;
      }
    }
    var isFk = currentDay.region === 'fukuoka';

    var stripHtml = DATA.days.map(function (d) {
      var pressed = d.day === currentDay.day ? 'true' : 'false';
      var regionClass = d.region === 'fukuoka' ? 'is-fukuoka' : '';
      return (
        '<button type="button" class="day-chip ' + regionClass + '" data-day="' + d.day + '" aria-pressed="' + pressed + '">' +
          '<span class="chip-day">DAY ' + padDay(d.day) + '</span>' +
          '<span class="chip-date">' + shortDate(d.date) + '</span>' +
          '<span class="chip-week">(' + escapeHtml(d.weekday) + ')</span>' +
        '</button>'
      );
    }).join('');

    var itemsHtml = currentDay.items.map(function (item) {
      var duration = calcDuration(item.time);
      var iconSvg = ICONS[item.icon] || ICONS.pin;
      return (
        '<div class="tl-row">' +
          '<div class="tl-rail ' + (isFk ? 'is-fukuoka' : '') + '">' +
            '<div class="tl-node ' + (isFk ? 'is-fukuoka' : '') + '">' + iconSvg + '</div>' +
          '</div>' +
          '<article class="tl-card">' +
            '<div class="timeline-meta">' +
              '<span class="time-sticker ' + (isFk ? 'is-fukuoka' : '') + '">' + escapeHtml(item.time) + '</span>' +
              (duration ? '<span class="badge">' + ICONS.clock + '<span>約 ' + escapeHtml(duration) + '</span></span>' : '') +
              (item.transport ? '<span class="transit-ticket ' + (isFk ? 'is-fukuoka' : '') + '">' + escapeHtml(item.transport) + '</span>' : '') +
              (item.check ? '<span class="badge badge-stamp">' + ICONS.alert + '<span>' + escapeHtml(item.check) + '</span></span>' : '') +
            '</div>' +
            '<h3 class="item-title">' + escapeHtml(item.title) + '</h3>' +
            (item.notes ? '<div class="item-note">' + renderMultiline(item.notes) + '</div>' : '') +
            (item.mapQuery
              ? '<div class="card-actions"><a class="map-link ' + (isFk ? 'is-fukuoka' : '') + '" href="' + mapUrl(item.mapQuery) + '" target="_blank" rel="noopener noreferrer">' + ICONS.pin + '<span>查看地圖</span>' + ICONS.external + '</a></div>'
              : '') +
          '</article>' +
        '</div>'
      );
    }).join('');

    var stayHtml = '';
    if (currentDay.stayHotelId) {
      var hotel = getHotelById(currentDay.stayHotelId);
      if (hotel) {
        stayHtml =
          '<div class="stay-pocket">' +
            '<div class="hotel-header" style="margin-bottom:0;">' +
              '<div>' +
                '<span class="badge ' + (isFk ? 'badge-fukuoka' : 'badge-hokkaido') + '">當晚住宿</span>' +
                '<h3 class="hotel-name" style="margin-top:6px;">' + escapeHtml(hotel.name) + '</h3>' +
                '<p class="day-subtitle">Check-in ' + escapeHtml(hotel.checkInTime) + ' ／ Check-out ' + escapeHtml(hotel.checkOutTime) + '</p>' +
              '</div>' +
              '<a class="map-link ' + (isFk ? 'is-fukuoka' : '') + '" href="' + mapUrl(hotel.mapQuery) + '" target="_blank" rel="noopener noreferrer">' + ICONS.pin + '<span>飯店地圖</span>' + ICONS.external + '</a>' +
            '</div>' +
          '</div>';
      }
    } else {
      stayHtml =
        '<div class="stay-pocket">' +
          '<span class="badge">當晚住宿</span>' +
          '<p class="day-subtitle" style="margin-top:6px;">當日無住宿（回程班機 IT271 19:55 – 21:55 返抵高雄）。</p>' +
        '</div>';
    }

    el.innerHTML =
      '<div class="day-strip" role="group" aria-label="選擇日期">' + stripHtml + '</div>' +
      '<div class="day-header-card">' +
        '<span class="washi-strip" aria-hidden="true">' + (isFk ? ICONS.washiOrange : ICONS.washiBlue) + '</span>' +
        '<div>' +
          '<h2 class="day-title">Day ' + currentDay.day + '：' + escapeHtml(currentDay.title) + '</h2>' +
          '<p class="day-subtitle">' + escapeHtml(currentDay.date) + ' (' + escapeHtml(currentDay.weekday) + ')</p>' +
        '</div>' +
        '<span class="badge ' + (isFk ? 'badge-fukuoka' : 'badge-hokkaido') + '">' + (isFk ? '福岡段' : '北海道段') + '</span>' +
      '</div>' +
      '<div class="scrapbook-timeline">' + itemsHtml + '</div>' +
      stayHtml;

    var chips = el.querySelectorAll('.day-chip');
    for (var k = 0; k < chips.length; k++) {
      chips[k].addEventListener('click', function () {
        state.selectedDay = Number(this.getAttribute('data-day'));
        renderDaysTab();
      });
    }
  }

  /* ---------- 第三頁：三餐總表（手機線圈菜單卡、桌機手帳表） ---------- */
  function renderMealsTab() {
    var el = document.getElementById('tab-meals');
    var rowsHtml = DATA.meals.map(function (m) {
      var isFk = m.region === 'fukuoka';
      return (
        '<tr>' +
          '<td><span class="badge ' + (isFk ? 'badge-fukuoka' : 'badge-hokkaido') + '">' + escapeHtml(m.date) + '</span></td>' +
          '<td>' + escapeHtml(m.breakfast) + '</td>' +
          '<td>' + escapeHtml(m.lunch) + '</td>' +
          '<td>' + escapeHtml(m.dinner) + '</td>' +
          '<td>' + escapeHtml(m.marketNote) + '</td>' +
        '</tr>'
      );
    }).join('');

    var cardsHtml = DATA.meals.map(function (m) {
      var isFk = m.region === 'fukuoka';
      return (
        '<article class="spiral-card">' +
          '<div class="spiral-top" aria-hidden="true">' + ICONS.spiralHoles + '</div>' +
          '<div class="spiral-body">' +
            '<div style="margin-bottom:8px;">' +
              '<span class="badge ' + (isFk ? 'badge-fukuoka' : 'badge-hokkaido') + '">' + escapeHtml(m.date) + '</span>' +
            '</div>' +
            '<dl class="kv-list">' +
              '<div class="kv-row"><dt>早餐</dt><dd>' + escapeHtml(m.breakfast) + '</dd></div>' +
              '<div class="kv-row"><dt>午餐</dt><dd>' + escapeHtml(m.lunch) + '</dd></div>' +
              '<div class="kv-row"><dt>晚餐</dt><dd>' + escapeHtml(m.dinner) + '</dd></div>' +
              '<div class="kv-row"><dt>超市／水果</dt><dd>' + escapeHtml(m.marketNote) + '</dd></div>' +
            '</dl>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    el.innerHTML =
      '<h2 class="section-heading">' + ICONS.food + '<span>三餐總表</span><span class="section-heading-en">MEAL NOTE</span></h2>' +
      '<div class="meals-desktop data-table-wrap">' +
        '<table class="data-table">' +
          '<thead><tr><th>日期</th><th>早餐</th><th>午餐</th><th>晚餐</th><th>晚間超市／水果備註</th></tr></thead>' +
          '<tbody>' + rowsHtml + '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="meals-mobile">' + cardsHtml + '</div>';
  }

  /* ---------- 第四、五頁共用：活頁打孔橫線筆記紙（行李準備／購物清單） ---------- */
  function getChecklistConfig(kind) {
    if (kind === 'packing') {
      return {
        panelId: 'tab-packing',
        title: '行李準備',
        enTitle: 'PACKING LIST',
        icon: 'checklist',
        washi: ICONS.washiBlue,
        categories: ['文件', '金錢', '交通', '通關', '電子', '衣物', '其他'],
        placeholder: '例如：保暖手套、口罩',
        editKey: 'editingPackingId',
        load: STORAGE.loadPacking,
        save: STORAGE.savePacking,
        defaults: STORAGE.getDefaultPacking
      };
    }
    return {
      panelId: 'tab-shopping',
      title: '購物清單',
      enTitle: 'SHOPPING LIST',
      icon: 'bag',
      washi: ICONS.washiOrange,
      categories: ['服飾鞋包', '伴手禮', '日常保健', '配件', '藥妝', '其他'],
      placeholder: '例如：六花亭奶油夾心餅',
      editKey: 'editingShoppingId',
      load: STORAGE.loadShopping,
      save: STORAGE.saveShopping,
      defaults: STORAGE.getDefaultShopping
    };
  }

  function renderChecklistTab(kind) {
    var cfg = getChecklistConfig(kind);
    var el = document.getElementById(cfg.panelId);
    var items = cfg.load();
    var doneCount = items.filter(function (it) { return it.done; }).length;
    var editingId = state[cfg.editKey];

    var catOptions = cfg.categories.map(function (c) {
      return '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>';
    }).join('');

    var itemsHtml = items.length === 0
      ? '<div class="card empty-state">目前清單是空的，可以新增項目或點選「恢復預設」。</div>'
      : '<div class="looseleaf-sheet">' + items.map(function (it) {
          if (editingId === it.id) {
            var editCatOpts = cfg.categories.map(function (c) {
              return '<option value="' + escapeHtml(c) + '"' + (it.category === c ? ' selected' : '') + '>' + escapeHtml(c) + '</option>';
            }).join('');
            if (cfg.categories.indexOf(it.category) === -1) {
              editCatOpts = '<option value="' + escapeHtml(it.category) + '" selected>' + escapeHtml(it.category) + '</option>' + editCatOpts;
            }
            return (
              '<div class="looseleaf-row">' +
                '<div class="looseleaf-margin" aria-hidden="true"><span class="punch-hole"></span></div>' +
                '<div class="looseleaf-content">' +
                  '<form data-role="edit-item-form" data-id="' + escapeHtml(it.id) + '" novalidate>' +
                    '<div class="form-grid cols-3">' +
                      '<div class="field">' +
                        '<label>分類</label>' +
                        '<select class="select" name="category">' + editCatOpts + '</select>' +
                      '</div>' +
                      '<div class="field">' +
                        '<label>項目名稱（必填）</label>' +
                        '<input class="input" type="text" name="text" value="' + escapeHtml(it.text) + '">' +
                        '<div class="field-error" data-role="edit-text-err"></div>' +
                      '</div>' +
                      '<div class="field">' +
                        '<label>備註</label>' +
                        '<input class="input" type="text" name="note" value="' + escapeHtml(it.note) + '">' +
                      '</div>' +
                    '</div>' +
                    '<div class="form-actions">' +
                      '<button type="submit" class="btn btn-primary btn-sm">' + ICONS.check + '<span>儲存</span></button>' +
                      '<button type="button" class="btn btn-sm" data-action="cancel-edit">取消</button>' +
                    '</div>' +
                  '</form>' +
                '</div>' +
              '</div>'
            );
          }

          return (
            '<div class="looseleaf-row">' +
              '<div class="looseleaf-margin" aria-hidden="true"><span class="punch-hole"></span></div>' +
              '<div class="looseleaf-content">' +
                '<div class="checklist-item">' +
                  '<label class="check-label">' +
                    '<input type="checkbox" class="check-input" data-action="toggle-item" data-id="' + escapeHtml(it.id) + '"' + (it.done ? ' checked' : '') + '>' +
                    '<span>' +
                      '<span class="check-text' + (it.done ? ' is-done' : '') + '">' + escapeHtml(it.text) + '</span> ' +
                      '<span class="badge">' + escapeHtml(it.category) + '</span>' +
                      (it.note ? '<div class="check-note">' + escapeHtml(it.note) + '</div>' : '') +
                    '</span>' +
                  '</label>' +
                  '<div class="check-actions">' +
                    (it.done ? '<span class="stamp-sumi" aria-label="已完成">' + ICONS.stampSumi + '</span>' : '') +
                    '<button type="button" class="btn btn-sm" data-action="edit-item" data-id="' + escapeHtml(it.id) + '" aria-label="編輯 ' + escapeHtml(it.text) + '">' + ICONS.edit + '<span>編輯</span></button>' +
                    '<button type="button" class="btn btn-sm btn-danger" data-action="delete-item" data-id="' + escapeHtml(it.id) + '" aria-label="刪除 ' + escapeHtml(it.text) + '">' + ICONS.trash + '<span>刪除</span></button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('') + '</div>';

    el.innerHTML =
      '<div class="section-block">' +
        '<div class="checklist-toolbar">' +
          '<h2 class="section-heading" style="margin:0;">' + ICONS[cfg.icon] + '<span>' + escapeHtml(cfg.title) + '</span><span class="section-heading-en">' + escapeHtml(cfg.enTitle) + '</span></h2>' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
            '<span class="progress-text">已完成 ' + doneCount + ' / ' + items.length + '</span>' +
            '<button type="button" class="btn btn-sm" data-action="reset-default">' + ICONS.reset + '<span>恢復預設</span></button>' +
          '</div>' +
        '</div>' +
        '<form class="card card-washi" data-role="add-item-form" novalidate>' +
          '<span class="washi-strip" aria-hidden="true">' + cfg.washi + '</span>' +
          '<div class="form-grid cols-3">' +
            '<div class="field">' +
              '<label for="' + kind + '-cat">分類</label>' +
              '<select class="select" id="' + kind + '-cat">' + catOptions + '</select>' +
            '</div>' +
            '<div class="field">' +
              '<label for="' + kind + '-text">新增項目（必填）</label>' +
              '<input class="input" type="text" id="' + kind + '-text" placeholder="' + escapeHtml(cfg.placeholder) + '">' +
              '<div class="field-error" id="' + kind + '-text-err"></div>' +
            '</div>' +
            '<div class="field">' +
              '<label for="' + kind + '-note">備註（選填）</label>' +
              '<input class="input" type="text" id="' + kind + '-note" placeholder="補充說明">' +
            '</div>' +
          '</div>' +
          '<div class="form-actions">' +
            '<button type="submit" class="btn btn-primary">' + ICONS.plus + '<span>加入清單</span></button>' +
          '</div>' +
        '</form>' +
      '</div>' +
      '<div class="section-block">' + itemsHtml + '</div>' +
      '<div class="section-block">' + renderBackupCardHtml(kind) + '</div>';

    el.querySelector('[data-role="add-item-form"]').addEventListener('submit', function (e) {
      e.preventDefault();
      var textInput = el.querySelector('#' + kind + '-text');
      var errEl = el.querySelector('#' + kind + '-text-err');
      var textVal = textInput.value.trim();
      if (!textVal) {
        errEl.textContent = '請輸入項目名稱。';
        return;
      }
      errEl.textContent = '';
      var list = cfg.load();
      list.push({
        id: STORAGE.makeId(kind),
        category: el.querySelector('#' + kind + '-cat').value,
        text: textVal,
        note: el.querySelector('#' + kind + '-note').value.trim(),
        done: false
      });
      cfg.save(list);
      renderChecklistTab(kind);
    });

    el.querySelector('[data-action="reset-default"]').addEventListener('click', function () {
      if (!window.confirm('確定要恢復「' + cfg.title + '」的預設項目嗎？目前自行新增或勾選的狀態將會重置。')) return;
      cfg.save(cfg.defaults());
      state[cfg.editKey] = null;
      renderChecklistTab(kind);
    });

    var checkboxes = el.querySelectorAll('[data-action="toggle-item"]');
    for (var i = 0; i < checkboxes.length; i++) {
      checkboxes[i].addEventListener('change', function () {
        var id = this.getAttribute('data-id');
        var checked = this.checked;
        var list = cfg.load().map(function (it) {
          if (it.id === id) {
            return { id: it.id, category: it.category, text: it.text, note: it.note, done: checked };
          }
          return it;
        });
        cfg.save(list);
        renderChecklistTab(kind);
      });
    }

    var editBtns = el.querySelectorAll('[data-action="edit-item"]');
    for (var j = 0; j < editBtns.length; j++) {
      editBtns[j].addEventListener('click', function () {
        state[cfg.editKey] = this.getAttribute('data-id');
        renderChecklistTab(kind);
      });
    }

    var cancelBtn = el.querySelector('[data-action="cancel-edit"]');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', function () {
        state[cfg.editKey] = null;
        renderChecklistTab(kind);
      });
    }

    var editForm = el.querySelector('[data-role="edit-item-form"]');
    if (editForm) {
      editForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var id = editForm.getAttribute('data-id');
        var textVal = editForm.querySelector('[name="text"]').value.trim();
        var errEl = editForm.querySelector('[data-role="edit-text-err"]');
        if (!textVal) {
          errEl.textContent = '項目名稱不可為空。';
          return;
        }
        var catVal = editForm.querySelector('[name="category"]').value;
        var noteVal = editForm.querySelector('[name="note"]').value.trim();
        var list = cfg.load().map(function (it) {
          if (it.id === id) {
            return { id: it.id, category: catVal, text: textVal, note: noteVal, done: it.done };
          }
          return it;
        });
        cfg.save(list);
        state[cfg.editKey] = null;
        renderChecklistTab(kind);
      });
    }

    var delBtns = el.querySelectorAll('[data-action="delete-item"]');
    for (var k = 0; k < delBtns.length; k++) {
      delBtns[k].addEventListener('click', function () {
        var id = this.getAttribute('data-id');
        if (!window.confirm('確定要刪除這個項目嗎？')) return;
        var next = cfg.load().filter(function (it) { return it.id !== id; });
        cfg.save(next);
        if (state[cfg.editKey] === id) state[cfg.editKey] = null;
        renderChecklistTab(kind);
      });
    }

    bindBackupEvents(el);
  }

  /* ---------- 第七頁：費用總覽（全部由明細動態計算） ---------- */
  function renderBudgetTab() {
    var el = document.getElementById('tab-budget');
    var flightsTotal = DATA.flights.reduce(function (sum, f) { return sum + f.costTwd; }, 0);
    var hotelsPaidTotal = DATA.hotels.reduce(function (sum, h) { return sum + h.paidOnlineTwd; }, 0);
    var upgradeJpyTotal = DATA.hotels.reduce(function (sum, h) { return sum + h.onsiteUpgradeJpy; }, 0);
    var extraJpyTotal = DATA.hotels.reduce(function (sum, h) { return sum + h.onsiteExtraJpy; }, 0);
    var onsiteJpyTotal = upgradeJpyTotal + extraJpyTotal;

    var rateStr = STORAGE.loadRate();
    var rateNum = Number(rateStr);
    var hasRate = rateStr !== '' && isFinite(rateNum) && rateNum > 0;
    var onsiteEstimateHtml = hasRate
      ? '<div class="summary-sub">依自訂匯率 ' + escapeHtml(rateStr) + ' 估算：約 ' + formatMoney(onsiteJpyTotal * rateNum, 'TWD') + '</div>'
      : '<div class="summary-sub">如需估算台幣，請至「實用資訊」輸入匯率。</div>';

    var flightRows = DATA.flights.map(function (f) {
      return (
        '<tr>' +
          '<td>' + escapeHtml(f.label) + '（' + escapeHtml(f.flightNo) + '）</td>' +
          '<td>' + escapeHtml(f.date) + ' ' + escapeHtml(f.fromCode) + ' → ' + escapeHtml(f.toCode) + '</td>' +
          '<td class="is-num">' + formatMoney(f.costTwd, 'TWD') + '</td>' +
        '</tr>'
      );
    }).join('');

    var hotelOnlineRows = DATA.hotels.map(function (h) {
      return (
        '<tr>' +
          '<td>' + escapeHtml(h.name) + '</td>' +
          '<td>' + escapeHtml(h.checkInDate) + ' – ' + escapeHtml(h.checkOutDate) + '（' + h.nights + ' 晚）</td>' +
          '<td class="is-num">' + formatMoney(h.paidOnlineTwd, 'TWD') + '</td>' +
        '</tr>'
      );
    }).join('');

    var hotelOnsiteRows = [];
    DATA.hotels.forEach(function (h) {
      if (h.onsiteUpgradeJpy > 0) {
        hotelOnsiteRows.push(
          '<tr>' +
            '<td>' + escapeHtml(h.name) + '</td>' +
            '<td>房型升等差額' + (h.onsiteUpgradeNote ? '（' + escapeHtml(h.onsiteUpgradeNote) + '）' : '') + '</td>' +
            '<td class="is-num">' + formatMoney(h.onsiteUpgradeJpy, 'JPY') + '</td>' +
          '</tr>'
        );
      }
      if (h.onsiteExtraJpy > 0) {
        hotelOnsiteRows.push(
          '<tr>' +
            '<td>' + escapeHtml(h.name) + '</td>' +
            '<td>' + escapeHtml(h.onsiteExtraLabel) + '</td>' +
            '<td class="is-num">' + formatMoney(h.onsiteExtraJpy, 'JPY') + '</td>' +
          '</tr>'
        );
      }
      if (h.onsiteTaxNote) {
        hotelOnsiteRows.push(
          '<tr>' +
            '<td>' + escapeHtml(h.name) + '</td>' +
            '<td>' + escapeHtml(h.onsiteTaxNote) + '</td>' +
            '<td class="is-num">資料未提供</td>' +
          '</tr>'
        );
      }
    });

    el.innerHTML =
      '<h2 class="section-heading">' + ICONS.coin + '<span>機票與住宿費用總覽</span><span class="section-heading-en">BUDGET SUMMARY</span></h2>' +
      '<div class="sticky-note">' +
        ICONS.info +
        '<span>原行程總覽處曾寫住宿總價為 $' + formatNumber(DATA.meta.reportedHotelTotalTwd) + '，與下方各飯店明細加總不一致；本頁一律以明細重新計算結果為準（線上已付 <strong>' + formatMoney(hotelsPaidTotal, 'TWD') + '</strong>，另現場支付 <strong>' + formatMoney(onsiteJpyTotal, 'JPY') + '</strong>）。</span>' +
      '</div>' +

      '<div class="section-block">' +
        '<div class="summary-grid cols-3">' +
          '<div class="summary-box is-stub">' +
            '<div class="summary-label">機票總價（2 人）</div>' +
            '<div class="summary-value">' + formatMoney(flightsTotal, 'TWD') + '</div>' +
            '<div class="summary-sub">每人 ' + formatMoney(flightsTotal / DATA.meta.travelers.length, 'TWD') + '</div>' +
          '</div>' +
          '<div class="summary-box is-stub">' +
            '<div class="summary-label">住宿線上已付（2 人）</div>' +
            '<div class="summary-value">' + formatMoney(hotelsPaidTotal, 'TWD') + '</div>' +
            '<div class="summary-sub">每人 ' + formatMoney(hotelsPaidTotal / DATA.meta.travelers.length, 'TWD') + '</div>' +
          '</div>' +
          '<div class="summary-box">' +
            '<div class="summary-label">日本現場待付日圓</div>' +
            '<div class="summary-value">' + formatMoney(onsiteJpyTotal, 'JPY') + '</div>' +
            '<div class="summary-sub">升等 ' + formatNumber(upgradeJpyTotal) + ' ＋ 貸切風呂 ' + formatNumber(extraJpyTotal) + ' 日圓（不含福岡住宿稅）</div>' +
            onsiteEstimateHtml +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="section-block">' +
        '<h3 class="section-heading">' + ICONS.plane + '<span>機票明細（小計 ' + formatMoney(flightsTotal, 'TWD') + '）</span></h3>' +
        '<div class="data-table-wrap">' +
          '<table class="data-table">' +
            '<thead><tr><th>航段</th><th>日期與航線</th><th class="is-num">2 人費用</th></tr></thead>' +
            '<tbody>' + flightRows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>' +

      '<div class="section-block">' +
        '<h3 class="section-heading">' + ICONS.hotel + '<span>住宿線上已付（小計 ' + formatMoney(hotelsPaidTotal, 'TWD') + '）</span></h3>' +
        '<div class="data-table-wrap">' +
          '<table class="data-table">' +
            '<thead><tr><th>飯店</th><th>入住期間</th><th class="is-num">已付台幣</th></tr></thead>' +
            '<tbody>' + hotelOnlineRows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>' +

      '<div class="section-block">' +
        '<h3 class="section-heading">' + ICONS.wallet + '<span>日本現場待付項目（已知合計 ' + formatMoney(onsiteJpyTotal, 'JPY') + '）</span></h3>' +
        '<div class="data-table-wrap">' +
          '<table class="data-table">' +
            '<thead><tr><th>飯店</th><th>項目</th><th class="is-num">金額</th></tr></thead>' +
            '<tbody>' + hotelOnsiteRows.join('') + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';
  }

  /* ---------- 第八頁：打卡地點（明信片小籤 ＋ 城市英文郵戳） ---------- */
  function renderSpotsTab() {
    var el = document.getElementById('tab-spots');
    var html = DATA.spotsByCity.map(function (group) {
      var isFk = group.region === 'fukuoka';
      var enName = CITY_EN_MAP[group.city] || '';
      var cards = group.spots.map(function (spot) {
        return (
          '<article class="postcard-card">' +
            '<div>' +
              '<div class="postcard-top">' +
                '<span class="stamp-tag ' + (isFk ? 'is-fukuoka' : '') + '">' + escapeHtml(spot.type) + '</span>' +
              '</div>' +
              '<h3 class="spot-name">' + escapeHtml(spot.name) + '</h3>' +
              '<p class="spot-note">' + escapeHtml(spot.note) + '</p>' +
            '</div>' +
            '<div>' +
              '<a class="map-link ' + (isFk ? 'is-fukuoka' : '') + '" href="' + mapUrl(spot.query) + '" target="_blank" rel="noopener noreferrer">' +
                ICONS.pin + '<span>開啟 Google Maps</span>' + ICONS.external +
              '</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');
      return (
        '<div class="section-block">' +
          '<h2 class="section-heading ' + (isFk ? 'is-fukuoka' : '') + '">' +
            ICONS.pin + '<span>' + escapeHtml(group.city) + '（' + group.spots.length + ' 處）</span>' +
            (enName ? '<span class="section-heading-en">' + escapeHtml(enName) + '</span>' : '') +
          '</h2>' +
          '<div class="card-grid cols-3">' + cards + '</div>' +
        '</div>'
      );
    }).join('');

    el.innerHTML = html;
  }

  /* ---------- 第九頁：實用資訊（和紙膠帶便利貼 ＋ 朱紅緊急電話卡） ---------- */
  function renderInfoTab() {
    var el = document.getElementById('tab-info');
    var rateStr = STORAGE.loadRate();

    el.innerHTML =
      '<div class="section-block">' +
        '<h2 class="section-heading">' + ICONS.coin + '<span>匯率換算小工具</span><span class="section-heading-en">JPY / TWD</span></h2>' +
        '<div class="card card-washi">' +
          '<span class="washi-strip" aria-hidden="true">' + ICONS.washiBlue + '</span>' +
          '<div class="converter-grid">' +
            '<div class="field">' +
              '<label for="info-rate">1 日圓 = ? 台幣</label>' +
              '<input class="input" type="number" step="0.0001" min="0" inputmode="decimal" id="info-rate" placeholder="自行輸入，例如：0.215" value="' + escapeHtml(rateStr) + '">' +
              '<div class="field-error" id="err-info-rate"></div>' +
            '</div>' +
            '<div class="field">' +
              '<label for="info-jpy">日圓（JPY）</label>' +
              '<input class="input" type="number" step="any" min="0" inputmode="decimal" id="info-jpy" placeholder="輸入日圓金額">' +
            '</div>' +
            '<div class="field">' +
              '<label for="info-twd">台幣（TWD）</label>' +
              '<input class="input" type="number" step="any" min="0" inputmode="decimal" id="info-twd" placeholder="輸入台幣金額">' +
            '</div>' +
          '</div>' +
          '<p class="backup-desc" style="margin-top:10px;">匯率預設留空，請依實際換匯或當日牌告匯率輸入；更新後會同步反映於「費用總覽」。</p>' +
        '</div>' +
      '</div>' +

      '<div class="section-block">' +
        '<h2 class="section-heading">' + ICONS.phone + '<span>日本緊急電話</span><span class="section-heading-en">EMERGENCY</span></h2>' +
        '<div class="card-grid cols-2">' +
          '<div class="emergency-card">' +
            '<div>' +
              '<span class="badge badge-stamp">警察</span>' +
              '<div class="emergency-num" style="margin-top:6px;">110</div>' +
            '</div>' +
            '<a class="btn btn-sm" href="tel:110">' + ICONS.phone + '<span>撥打 110</span></a>' +
          '</div>' +
          '<div class="emergency-card">' +
            '<div>' +
              '<span class="badge badge-stamp">消防／救護車</span>' +
              '<div class="emergency-num" style="margin-top:6px;">119</div>' +
            '</div>' +
            '<a class="btn btn-sm" href="tel:119">' + ICONS.phone + '<span>撥打 119</span></a>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="section-block">' +
        '<h2 class="section-heading">' + ICONS.info + '<span>行前與旅遊提醒</span><span class="section-heading-en">NOTES</span></h2>' +
        '<div class="card-grid cols-2">' +
          '<article class="sticky-card is-hokkaido">' +
            '<span class="washi-strip" aria-hidden="true">' + ICONS.washiBlue + '</span>' +
            '<h3 class="hotel-name">' + ICONS.bolt + '<span>電壓與充電</span></h3>' +
            '<p class="item-note">日本電壓為 100V，一般 3C 不需變壓器。請備妥轉接頭與快充線，行動電源請務必手提上機。</p>' +
          '</article>' +
          '<article class="sticky-card">' +
            '<span class="washi-strip is-tilt-pos" aria-hidden="true">' + ICONS.washiKraft + '</span>' +
            '<h3 class="hotel-name">' + ICONS.passport + '<span>Visit Japan Web</span></h3>' +
            '<p class="item-note">建議入境前完成線上申報並截圖 QR Code，以利通關作業。</p>' +
          '</article>' +
          '<article class="sticky-card is-fukuoka">' +
            '<span class="washi-strip is-tilt-pos" aria-hidden="true">' + ICONS.washiOrange + '</span>' +
            '<h3 class="hotel-name">' + ICONS.ticket + '<span>交通卡</span></h3>' +
            '<p class="item-note">實體或數位交通卡（如 Suica／ICOCA），福岡跟北海道皆通用。</p>' +
          '</article>' +
          '<article class="sticky-card">' +
            '<span class="washi-strip" aria-hidden="true">' + ICONS.washiKraft + '</span>' +
            '<h3 class="hotel-name">' + ICONS.alert + '<span>跨年營業提醒</span></h3>' +
            '<p class="item-note">跨年期間（12/29 – 1/3）部分餐廳與店家營業時間可能變動或公休，行前建議先確認（如小樽 Cafe BaaL 電話：0134-22-2282）。</p>' +
          '</article>' +
        '</div>' +
      '</div>' +

      '<div class="section-block">' +
        '<h2 class="section-heading">' + ICONS.download + '<span>資料備份與還原</span></h2>' +
        renderBackupCardHtml('info') +
      '</div>';

    var rateInput = el.querySelector('#info-rate');
    var jpyInput = el.querySelector('#info-jpy');
    var twdInput = el.querySelector('#info-twd');
    var errRate = el.querySelector('#err-info-rate');

    function getValidRate() {
      var raw = rateInput.value.trim();
      if (!raw) return null;
      var num = Number(raw);
      return isFinite(num) && num > 0 ? num : null;
    }

    rateInput.addEventListener('input', function () {
      var raw = rateInput.value.trim();
      if (raw === '') {
        errRate.textContent = '';
        STORAGE.saveRate('');
        return;
      }
      var r = Number(raw);
      if (!isFinite(r) || r <= 0) {
        errRate.textContent = '請輸入大於 0 的匯率。';
        return;
      }
      errRate.textContent = '';
      STORAGE.saveRate(raw);
      if (jpyInput.value.trim() !== '' && isFinite(Number(jpyInput.value))) {
        twdInput.value = String(Math.round(Number(jpyInput.value) * r));
      }
    });

    rateInput.addEventListener('change', function () {
      renderBudgetTab();
    });

    jpyInput.addEventListener('input', function () {
      var r = getValidRate();
      if (!r) {
        errRate.textContent = '請先輸入大於 0 的匯率。';
        return;
      }
      var jpy = Number(jpyInput.value);
      if (jpyInput.value.trim() === '' || !isFinite(jpy)) {
        twdInput.value = '';
        return;
      }
      twdInput.value = String(Math.round(jpy * r));
    });

    twdInput.addEventListener('input', function () {
      var r = getValidRate();
      if (!r) {
        errRate.textContent = '請先輸入大於 0 的匯率。';
        return;
      }
      var twd = Number(twdInput.value);
      if (twdInput.value.trim() === '' || !isFinite(twd)) {
        jpyInput.value = '';
        return;
      }
      jpyInput.value = String(Math.round(twd / r));
    });

    bindBackupEvents(el);
  }

  /* ---------- 啟動 ---------- */
  function init() {
    initNav();
    renderFlightsTab();
    renderDaysTab();
    renderMealsTab();
    renderChecklistTab('packing');
    renderChecklistTab('shopping');
    renderBudgetTab();
    renderSpotsTab();
    renderInfoTab();
    var verEl = document.getElementById('site-version');
    if (verEl && DATA.meta.version) {
      verEl.textContent = '版次 ' + DATA.meta.version + (DATA.meta.updatedAt ? '（更新日期：' + DATA.meta.updatedAt + '）' : '');
    }
    setActiveTab(getTabFromHash());
  }

  document.addEventListener('DOMContentLoaded', init);
})();
