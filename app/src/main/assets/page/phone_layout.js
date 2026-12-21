(function () {
  var root = document.documentElement;
  if (root && root.dataset && root.dataset.whatswebConfig === "1") {
    window.__whatswebPhone = root.dataset.whatswebPhone === "true";
    window.__whatswebQuiet = root.dataset.whatswebQuiet === "true";
    window.__whatswebHideAi = root.dataset.whatswebHideAi === "true";
    window.__whatswebHideCalls = root.dataset.whatswebHideCalls === "true";
    if (root.dataset.whatswebTabChats) window.__whatswebTabChats = root.dataset.whatswebTabChats;
    if (root.dataset.whatswebTabUpdates) window.__whatswebTabUpdates = root.dataset.whatswebTabUpdates;
    if (root.dataset.whatswebTabCalls) window.__whatswebTabCalls = root.dataset.whatswebTabCalls;
  }
  if (window.__whatswebInstalled) {
    if (window.whatswebSetPhone) window.whatswebSetPhone(!!window.__whatswebPhone);
    if (window.whatswebSetQuiet) window.whatswebSetQuiet(!!window.__whatswebQuiet);
    if (window.whatswebSetHideAi) window.whatswebSetHideAi(!!window.__whatswebHideAi);
    return true;
  }
  window.__whatswebInstalled = true;

  function postHost(payload) {
    var host = window.WhatswebHost;
    if (!host || !host.postMessage) return;
    host.postMessage(JSON.stringify(payload));
  }

  // Moving WhatsApp's own buttons out of their React tree makes a later update throw,
  // and WhatsApp replaces the page with "Unexpected error occurred".
  if (!window.__whatswebDomGuard) {
    window.__whatswebDomGuard = true;
    var removeChild = Node.prototype.removeChild;
    Node.prototype.removeChild = function (child) {
      if (child && child.parentNode !== this) return child;
      return removeChild.call(this, child);
    };
    var insertBefore = Node.prototype.insertBefore;
    Node.prototype.insertBefore = function (node, before) {
      if (before && before.parentNode !== this) return node;
      return insertBefore.call(this, node, before);
    };
  }

  var style = document.createElement("style");
  style.id = "whatsweb-layout";
  style.textContent = [
    "html[data-whatsweb='phone'], html[data-whatsweb='phone'] body {",
    "  overflow-x: hidden !important;",
    "  min-width: 0 !important;",
    "  width: 100% !important;",
    "}",
    "[data-testid='conversation-header'] [data-whatsweb-hide-call],",
    "[data-testid='conversation-header'] [data-whatsweb-hide-list] {",
    "  display: none !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='chatlist-header'][data-whatsweb-nav] {",
    "  position: absolute !important;",
    "  width: 0 !important;",
    "  height: 0 !important;",
    "  min-width: 0 !important;",
    "  max-width: 0 !important;",
    "  flex: 0 0 0px !important;",
    "  overflow: hidden !important;",
    "  visibility: hidden !important;",
    "  pointer-events: none !important;",
    "  padding: 0 !important;",
    "}",
    "html[data-whatsweb='phone'] [data-whatsweb-navtip] {",
    "  display: none !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='list'] [data-whatsweb-role='list'] {",
    "  flex: 1 1 auto !important;",
    "  width: auto !important;",
    "  max-width: none !important;",
    "  min-width: 0 !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='list']:not([data-opening]) [data-whatsweb-chatcol] {",
    "  display: none !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-testid='intro-panel'] {",
    "  visibility: hidden !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='list'] [data-testid='drawer-left'] {",
    "  position: absolute !important;",
    "  left: 0 !important;",
    "  top: 0 !important;",
    "  width: 100% !important;",
    "  height: 100% !important;",
    "  max-width: none !important;",
    "  margin: 0 !important;",
    "  transform: none !important;",
    "  flex: 1 1 auto !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-testid='drawer-left'] {",
    "  display: none !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='drawer-middle'] {",
    "  display: none !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='drawer-middle'][data-whatsweb-drawer='1'] {",
    "  display: flex !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='profile-drawer'],",
    "html[data-whatsweb='phone'] [data-testid='profile-drawer-header'] {",
    "  box-sizing: border-box !important;",
    "  width: 100% !important;",
    "  min-width: 0 !important;",
    "  max-width: 100% !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='profile-drawer'] {",
    "  overflow-x: hidden !important;",
    "}",
    "html[data-whatsweb='phone'] [data-whatsweb-profile-fit] {",
    "  box-sizing: border-box !important;",
    "  min-width: 0 !important;",
    "  max-width: 100% !important;",
    "}",
    "html[data-whatsweb='phone'] [data-whatsweb-profile-fit] > * {",
    "  box-sizing: border-box !important;",
    "  width: 100% !important;",
    "  min-width: 0 !important;",
    "  max-width: 100% !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='drawer-fullscreen'] {",
    "  left: 0 !important;",
    "  right: 0 !important;",
    "  width: 100% !important;",
    "  max-width: none !important;",
    "}",
    "html[data-whatsweb='phone'] [data-whatsweb-status-lift] {",
    "  z-index: 1200 !important;",
    "}",
    "html[data-whatsweb='phone'][data-whatsweb-status-composer='1'] [data-testid='drawer-middle'],",
    "html[data-whatsweb='phone'][data-whatsweb-status-composer='1'] [data-testid='drawer-middle'][data-whatsweb-drawer='1'] {",
    "  display: none !important;",
    "}",
    "html[data-whatsweb-status-composer='1'] #whatsweb-tabbar {",
    "  display: none !important;",
    "}",
    "#whatsweb-status-back {",
    "  position: fixed;",
    "  left: 4px;",
    "  top: 8px;",
    "  z-index: 1250;",
    "  width: 40px;",
    "  height: 40px;",
    "  border: 0;",
    "  border-radius: 20px;",
    "  padding: 0;",
    "  display: none;",
    "  align-items: center;",
    "  justify-content: center;",
    "  background: rgba(255, 255, 255, 0.94);",
    "  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);",
    "  color: #111;",
    "}",
    "html[data-whatsweb='phone'][data-whatsweb-status-empty='1'] #whatsweb-status-back {",
    "  display: flex;",
    "}",
    "@media (prefers-color-scheme: dark) {",
    "  #whatsweb-status-back {",
    "    background: rgba(32, 32, 32, 0.94);",
    "    color: #f2f2f2;",
    "  }",
    "}",
    "html[data-whatsweb='phone'] [data-testid='status-header'] {",
    "  width: 68px !important;",
    "  height: 64px !important;",
    "  min-width: 68px !important;",
    "  overflow: visible !important;",
    "  border-radius: 0 !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='status-header'] [data-testid='my-status'],",
    "html[data-whatsweb='phone'] [data-testid='status-header'] [data-testid='status-no-updates'],",
    "html[data-whatsweb='phone'] [data-testid='status-header'] > div:has([data-testid='my-status']) {",
    "  display: none !important;",
    "}",
    "html[data-whatsweb='phone'][data-opening] [data-whatsweb-role='chat'],",
    "html[data-whatsweb='phone'][data-opening] [data-whatsweb-chatcol] {",
    "  display: block !important;",
    "  position: absolute !important;",
    "  left: 0 !important;",
    "  top: 0 !important;",
    "  width: 100% !important;",
    "  height: 100% !important;",
    "  visibility: hidden !important;",
    "  pointer-events: none !important;",
    "}",
    "html[data-whatsweb='phone'] [data-whatsweb-pad] {",
    "  box-sizing: border-box !important;",
    "  padding-bottom: 80px !important;",
    "}",
    "#whatsweb-tabbar {",
    "  position: fixed;",
    "  left: 0;",
    "  right: 0;",
    "  bottom: 0;",
    "  z-index: 1000;",
    "  height: 72px;",
    "  display: flex;",
    "  align-items: stretch;",
    "  justify-content: space-around;",
    "  box-shadow: 0 -1px 0 rgba(0, 0, 0, 0.12);",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot] {",
    "  position: relative;",
    "  width: auto;",
    "  height: auto;",
    "  flex: 1 1 0;",
    "  display: flex;",
    "  flex-direction: column;",
    "  align-items: center;",
    "  justify-content: flex-start;",
    "  padding-top: 8px;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot]:not([data-whatsweb-slot='fabs'])::before {",
    "  content: '';",
    "  position: absolute;",
    "  top: auto;",
    "  bottom: 20px;",
    "  left: 50%;",
    "  width: 64px;",
    "  height: 32px;",
    "  transform: translateX(-50%);",
    "  border-radius: 16px;",
    "  background: transparent;",
    "  z-index: 0;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot][data-whatsweb-selected='1']:not([data-whatsweb-slot='fabs'])::before {",
    "  background: #d8fdd2;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-tab-label] {",
    "  position: absolute;",
    "  left: 0;",
    "  right: 0;",
    "  bottom: 4px;",
    "  z-index: 2;",
    "  margin: 0;",
    "  font-size: 12px;",
    "  line-height: 1.15;",
    "  font-weight: 500;",
    "  text-align: center;",
    "  color: rgba(0, 0, 0, 0.6);",
    "  pointer-events: none;",
    "}",
    "@media (prefers-color-scheme: dark) {",
    "  #whatsweb-tabbar [data-whatsweb-slot][data-whatsweb-selected='1']:not([data-whatsweb-slot='fabs'])::before {",
    "    background: #0a3329;",
    "  }",
    "  #whatsweb-tabbar [data-whatsweb-tab-label] {",
    "    color: rgba(255, 255, 255, 0.6);",
    "  }",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot='fabs'] {",
    "  position: absolute;",
    "  left: 83.333%;",
    "  bottom: calc(100% + 16px);",
    "  width: 40px;",
    "  height: auto;",
    "  flex: none;",
    "  padding-top: 0;",
    "  transform: translateX(-50%);",
    "  display: flex;",
    "  flex-direction: column;",
    "  align-items: center;",
    "  gap: 16px;",
    "  z-index: 2;",
    "  pointer-events: none;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot='fabs']::before {",
    "  content: none;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot='fabs'] button:disabled,",
    "#whatsweb-tabbar [data-whatsweb-slot='fabs'] [aria-disabled='true'] {",
    "  display: none !important;",
    "}",
    "#whatsweb-tabbar button {",
    "  position: relative !important;",
    "  left: auto !important;",
    "  top: auto !important;",
    "  right: auto !important;",
    "  bottom: auto !important;",
    "  margin: 0 !important;",
    "  transform: none !important;",
    "  z-index: 1;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot]:not([data-whatsweb-slot='fabs']) button {",
    "  position: absolute !important;",
    "  left: 0 !important;",
    "  top: 0 !important;",
    "  right: 0 !important;",
    "  bottom: 0 !important;",
    "  width: auto !important;",
    "  height: auto !important;",
    "  display: flex !important;",
    "  flex-direction: column !important;",
    "  align-items: center !important;",
    "  justify-content: flex-end !important;",
    "  padding: 0 0 22px !important;",
    "  background: transparent !important;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot]:not([data-whatsweb-slot='fabs']) button * {",
    "  position: static !important;",
    "  left: auto !important;",
    "  right: auto !important;",
    "  top: auto !important;",
    "  bottom: auto !important;",
    "  transform: none !important;",
    "  margin-left: auto !important;",
    "  margin-right: auto !important;",
    "  align-self: center !important;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot]:not([data-whatsweb-slot='fabs']) button :not(svg):not(path):not(title):not(:has(svg)) {",
    "  display: none !important;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot='fabs'] button {",
    "  pointer-events: auto;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-slot]:not([data-whatsweb-slot='fabs']) button::after {",
    "  content: none !important;",
    "  display: none !important;",
    "}",
    "[data-whatsweb-quiet-room] {",
    "  box-sizing: border-box !important;",
    "  padding-right: 52px !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-testid='conversation-header'] {",
    "  padding-right: 56px !important;",
    "  column-gap: 0 !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-testid='conversation-info-header'] {",
    "  min-width: 0 !important;",
    "  padding-right: 6px !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-chat-actions],",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-chat-actions] > * {",
    "  display: flex !important;",
    "  justify-content: flex-end !important;",
    "  align-items: center !important;",
    "  gap: 0 !important;",
    "  margin-left: auto !important;",
    "  padding: 0 !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-chat-actions] > * > *,",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-chat-actions] button,",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-chat-actions] [role='button'] {",
    "  margin: 0 !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-chat-actions] button,",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-chat-actions] [role='button'] {",
    "  padding-left: 4px !important;",
    "  padding-right: 4px !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-chat-search-host] {",
    "  display: none !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-back-room] {",
    "  margin-left: 32px !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-chat-menu] {",
    "  transform: none !important;",
    "}",
    "html[data-whatsweb='phone'][data-pane='chat'] [data-whatsweb-chat-search] {",
    "  display: none !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='popover']:has([data-testid='dropdown']) {",
    "  left: auto !important;",
    "  right: 8px !important;",
    "  max-width: calc(100% - 16px) !important;",
    "}",
    "#whatsweb-tabbar [data-whatsweb-badge] {",
    "  position: absolute !important;",
    "  top: 4px !important;",
    "  left: calc(50% + 8px) !important;",
    "  right: auto !important;",
    "  bottom: auto !important;",
    "  z-index: 2 !important;",
    "  margin: 0 !important;",
    "}",
    "html[data-whatsweb='phone'] [data-whatsweb-drawer] {",
    "  position: fixed !important;",
    "  left: 0 !important;",
    "  top: 0 !important;",
    "  right: 0 !important;",
    "  width: 100% !important;",
    "  height: 100% !important;",
    "  max-width: none !important;",
    "  transform: none !important;",
    "  margin: 0 !important;",
    "  z-index: 1100 !important;",
    "}",
    "html[data-whatsweb='phone'][data-whatsweb-drawer='1'] #whatsweb-tabbar,",
    "html[data-whatsweb-call='1'] #whatsweb-tabbar,",
    "html[data-whatsweb-advertise='1'] #whatsweb-tabbar {",
    "  display: none !important;",
    "}",
    "html[data-whatsweb-call='1'] video {",
    "  pointer-events: none !important;",
    "}",
    "html[data-whatsweb-call='1'] video[data-whatsweb-stand='1'] {",
    "  width: 100% !important;",
    "  height: 78vh !important;",
    "  max-width: none !important;",
    "  max-height: none !important;",
    "  min-height: 78vh !important;",
    "  object-fit: cover !important;",
    "}",
    "html[data-whatsweb-call='1'] :not(video)[data-whatsweb-stand='1'] {",
    "  height: 78vh !important;",
    "  max-height: none !important;",
    "  min-height: 78vh !important;",
    "  overflow: hidden !important;",
    "}",
    "html[data-whatsweb='phone'] [role='dialog'] {",
    "  box-sizing: border-box !important;",
    "  min-width: 0 !important;",
    "  max-width: 100vw !important;",
    "}",
    "html[data-whatsweb='phone'] [data-whatsweb-dialog] {",
    "  position: fixed !important;",
    "  left: 16px !important;",
    "  right: 16px !important;",
    "  width: auto !important;",
    "  max-width: calc(100vw - 32px) !important;",
    "  min-width: 0 !important;",
    "  transform: none !important;",
    "  margin-left: 0 !important;",
    "  margin-right: 0 !important;",
    "  box-sizing: border-box !important;",
    "}",
    "html[data-whatsweb='phone'] [data-whatsweb-dialog] * {",
    "  min-width: 0 !important;",
    "  max-width: 100% !important;",
    "  box-sizing: border-box !important;",
    "}",
    "html[data-whatsweb='phone'] [data-whatsweb-dialog] div {",
    "  flex-wrap: wrap !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='confirm-popup'] {",
    "  box-sizing: border-box !important;",
    "  width: auto !important;",
    "  max-width: calc(100% - 32px) !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='export-chat-modal'] {",
    "  box-sizing: border-box !important;",
    "  width: calc(100% - 32px) !important;",
    "  max-width: calc(100% - 32px) !important;",
    "  min-width: 0 !important;",
    "  height: auto !important;",
    "  max-height: calc(100vh - 24px) !important;",
    "  overflow: auto !important;",
    "  margin-left: auto !important;",
    "  margin-right: auto !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='advertise-modal'] {",
    "  box-sizing: border-box !important;",
    "  width: calc(100% - 32px) !important;",
    "  max-width: calc(100% - 32px) !important;",
    "  min-width: 0 !important;",
    "  height: auto !important;",
    "  max-height: calc(100vh - 24px) !important;",
    "  overflow: auto !important;",
    "  margin-left: auto !important;",
    "  margin-right: auto !important;",
    "}",
    "html[data-whatsweb='phone'] [data-testid='confirm-popup']:has([data-testid='advertise-modal']) {",
    "  height: auto !important;",
    "  max-height: none !important;",
    "  overflow: visible !important;",
    "}",
    "html[data-whatsweb-login='1'] [data-testid='link_device_landing_get_started_link'],",
    "html[data-whatsweb-login='1'] [data-testid='link_device_landing_get_started_link'] *,",
    "html[data-whatsweb-login='1'] [data-testid='link_device_qr_phone_number_link'],",
    "html[data-whatsweb-login='1'] [data-testid='link_device_qr_phone_number_link'] * {",
    "  white-space: nowrap !important;",
    "}",
    "html[data-whatsweb-login='1'] [data-whatsweb-login-footer] {",
    "  display: flex !important;",
    "  flex-wrap: wrap !important;",
    "  justify-content: center !important;",
    "  align-items: center !important;",
    "  width: 100% !important;",
    "  max-width: 100% !important;",
    "  box-sizing: border-box !important;",
    "  column-gap: 16px !important;",
    "  row-gap: 6px !important;",
    "}"
  ].join("\n");
  document.documentElement.appendChild(style);

  function clearInline(el) {
    if (!el) return;
    el.style.display = "";
    el.style.width = "";
    el.style.maxWidth = "";
    el.style.minWidth = "";
    el.style.flex = "";
  }

  function clearMarks() {
    var nodes = document.querySelectorAll("[data-whatsweb-role], [data-whatsweb-fill]");
    for (var i = 0; i < nodes.length; i++) {
      delete nodes[i].dataset.whatswebRole;
      delete nodes[i].dataset.whatswebFill;
      clearInline(nodes[i]);
    }
  }

  function rowChild(start) {
    if (!start) return null;
    var column = start;
    while (column.parentElement && window.getComputedStyle(column.parentElement).flexDirection !== "row") {
      column = column.parentElement;
    }
    return column.parentElement ? column : null;
  }

  function introColumn() {
    return rowChild(document.querySelector("[data-testid='intro-panel']"));
  }

  function navRail() {
    var rails = document.querySelectorAll("[data-testid='chatlist-header']");
    for (var i = 0; i < rails.length; i++) {
      if (rails[i].querySelector("[data-testid='navbar-primary-section']")) return rails[i];
    }
    return rails.length ? rails[0] : null;
  }

  function shellColumns(rail) {
    var shell = rail && rail.parentElement;
    if (!shell || !document.getElementById("pane-side")) return null;
    var list = null;
    var chat = null;
    var kids = shell.children;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el === rail) continue;
      var style = window.getComputedStyle(el);
      if (style.position === "absolute" || style.position === "fixed") continue;
      if (el.querySelector("#pane-side, #side")) list = el;
      else if (!chat && el.getBoundingClientRect().width > 20) chat = el;
    }
    if (!list) return null;
    return {
      list: list,
      chat: chat || list,
      shell: shell,
      rail: rail,
      fill: [document.getElementById("side"), document.getElementById("pane-side")]
    };
  }

  function companionPanes() {
    var fromRail = shellColumns(navRail());
    if (fromRail) return fromRail;
    var listCol = rowChild(document.getElementById("pane-side") || document.getElementById("side"));
    var introCol = introColumn();
    if (listCol && introCol && listCol === introCol) introCol = null;
    var rail = navRail();
    var fill = [document.getElementById("side"), document.getElementById("pane-side")];
    if (listCol && introCol) {
      return { list: listCol, chat: introCol, shell: listCol.parentElement, rail: rail, fill: fill };
    }
    var openChat = document.getElementById("main");
    if (listCol && openChat) {
      return { list: listCol, chat: openChat, shell: listCol.parentElement, rail: rail, fill: fill };
    }
    var legacyList = document.getElementById("pane-side");
    var legacyChat = document.getElementById("main");
    if (legacyList && legacyChat) {
      return { list: legacyList, chat: legacyChat, shell: legacyList.parentElement, rail: null, fill: [] };
    }
    return null;
  }

  function loginWrap() {
    var wrap = document.querySelector("#app .app-wrapper-web");
    if (wrap) return wrap;
    var app = document.getElementById("app");
    if (!app) return null;
    var nodes = app.querySelectorAll("div");
    var limit = Math.min(nodes.length, 40);
    var available = window.innerWidth;
    for (var i = 0; i < limit; i++) {
      var min = parseFloat(window.getComputedStyle(nodes[i]).minWidth) || 0;
      if (min > available + 40 && nodes[i].parentElement) return nodes[i].parentElement;
    }
    return null;
  }

  function releaseLoginEl(el) {
    if (!el) return;
    el.style.zoom = "";
    el.style.transform = "";
    clearInline(el);
    el.style.maxWidth = "";
    el.style.paddingBottom = "";
    el.style.boxSizing = "";
  }

  function fitLogin() {
    var wrap = loginWrap();
    if (!wrap) return;
    wrap.style.zoom = "";
    var current = window.__whatswebLoginEl;
    if (!current || !document.body.contains(current)) {
      var target = null;
      var needed = 0;
      var kids = wrap.querySelectorAll("div");
      var limit = Math.min(kids.length, 40);
      var available = window.innerWidth;
      for (var i = 0; i < limit; i++) {
        var el = kids[i];
        var rect = el.getBoundingClientRect();
        if (rect.width < 80 || rect.height < 80) continue;
        var min = parseFloat(window.getComputedStyle(el).minWidth) || 0;
        if (min > available + 40 && min > needed) {
          needed = min;
          target = el;
        }
      }
      if (!target) return;
      if (current && current !== target) releaseLoginEl(current);
      current = target;
      window.__whatswebLoginEl = current;
    }
    current.style.zoom = "";
    current.style.transform = "";
    current.style.minWidth = "0px";
    current.style.width = "100%";
    current.style.maxWidth = "100%";
    current.style.boxSizing = "border-box";
    current.style.paddingBottom = "28px";
  }

  function fitLoginCard(login) {
    if (!login) return;
    var kids = login.children;
    for (var i = 0; i < kids.length; i++) {
      var kid = kids[i];
      kid.dataset.whatswebLoginCard = "1";
      kid.style.width = "100%";
      kid.style.maxWidth = "100%";
      kid.style.minWidth = "0px";
      kid.style.boxSizing = "border-box";
      kid.style.paddingLeft = "16px";
      kid.style.paddingRight = "16px";
    }
    var blocks = login.querySelectorAll("div");
    var limit = Math.min(blocks.length, 80);
    var available = Math.max(0, window.innerWidth - 32);
    for (var j = 0; j < limit; j++) {
      var el = blocks[j];
      var rect = el.getBoundingClientRect();
      if (rect.width < 180 || rect.height < 40) continue;
      if (rect.width + 24 < available) {
        el.dataset.whatswebLoginCard = "1";
        el.style.maxWidth = "100%";
        el.style.minWidth = "0px";
        el.style.boxSizing = "border-box";
      }
    }
  }

  function fitLoginFooter() {
    var start = document.querySelector("[data-testid='link_device_landing_get_started_link']");
    if (!start) {
      clearLoginFooter();
      return;
    }
    start.style.whiteSpace = "nowrap";
    start.style.flexShrink = "0";
    var row = start.parentElement;
    for (var i = 0; i < 6 && row && row !== document.body; i++) {
      var style = window.getComputedStyle(row);
      if (style.display === "flex" && style.flexDirection.indexOf("row") === 0 && row.children.length >= 2) {
        row.dataset.whatswebLoginFooter = "1";
        row.style.flexWrap = "wrap";
        row.style.justifyContent = "center";
        row.style.alignItems = "center";
        row.style.width = "100%";
        row.style.maxWidth = "100%";
        row.style.boxSizing = "border-box";
        return;
      }
      row = row.parentElement;
    }
  }

  function clearLoginFooter() {
    var rows = document.querySelectorAll("[data-whatsweb-login-footer]");
    for (var i = 0; i < rows.length; i++) {
      rows[i].style.flexWrap = "";
      rows[i].style.justifyContent = "";
      rows[i].style.alignItems = "";
      rows[i].style.width = "";
      rows[i].style.maxWidth = "";
      rows[i].style.boxSizing = "";
      delete rows[i].dataset.whatswebLoginFooter;
    }
    var cards = document.querySelectorAll("[data-whatsweb-login-card]");
    for (var j = 0; j < cards.length; j++) {
      cards[j].style.width = "";
      cards[j].style.maxWidth = "";
      cards[j].style.minWidth = "";
      cards[j].style.boxSizing = "";
      cards[j].style.paddingLeft = "";
      cards[j].style.paddingRight = "";
      delete cards[j].dataset.whatswebLoginCard;
    }
  }

  function releaseWidthFit(el) {
    if (!el) return;
    el.style.minWidth = "";
    el.style.maxWidth = "";
    el.style.flexShrink = "";
    el.style.boxSizing = "";
    delete el.dataset.whatswebFit;
  }

  function clearLoginWidth() {
    var fitted = document.querySelectorAll("[data-whatsweb-fit]");
    for (var i = 0; i < fitted.length; i++) releaseWidthFit(fitted[i]);
    var scrollers = document.querySelectorAll("[data-whatsweb-fit-scroll]");
    for (var j = 0; j < scrollers.length; j++) {
      scrollers[j].style.overflowX = "";
      delete scrollers[j].dataset.whatswebFitScroll;
    }
  }

  function fitLoginWidth() {
    var app = document.getElementById("app");
    if (!app) return;
    var nodes = app.querySelectorAll("div");
    var scroller = null;
    for (var i = 0; i < nodes.length; i++) {
      var style = window.getComputedStyle(nodes[i]);
      var scrolls = style.overflowX === "auto" || style.overflowX === "scroll" || style.overflowY === "auto" || style.overflowY === "scroll";
      if (scrolls && nodes[i].scrollWidth > nodes[i].clientWidth + 2 && nodes[i].clientWidth > 40) {
        scroller = nodes[i];
        break;
      }
    }
    if (!scroller) return;
    var box = scroller.getBoundingClientRect();
    var limit = scroller.clientWidth;
    var kids = scroller.querySelectorAll("div");
    for (var k = 0; k < kids.length; k++) {
      var el = kids[k];
      var rect = el.getBoundingClientRect();
      if (rect.width <= limit + 1) continue;
      if (rect.right < box.left + 8 || rect.left > box.right - 8) continue;
      el.dataset.whatswebFit = "1";
      el.style.minWidth = "0px";
      el.style.maxWidth = "100%";
      el.style.flexShrink = "1";
      el.style.boxSizing = "border-box";
    }
    if (scroller.scrollWidth > scroller.clientWidth + 1) {
      scroller.dataset.whatswebFitScroll = "1";
      scroller.style.overflowX = "hidden";
    }
  }

  function alignLoginTop() {
    var canvas = document.querySelector("#app canvas");
    if (!canvas) return;
    var card = canvas;
    while (card && card !== document.body) {
      var style = window.getComputedStyle(card);
      var tall = card.getBoundingClientRect().height > 400;
      if (style.display === "flex" && style.flexDirection === "column" && style.justifyContent === "center" && tall) {
        card.dataset.whatswebAlign = "1";
        card.style.justifyContent = "flex-start";
        card.style.flexGrow = "0";
        card.style.height = "auto";
        return;
      }
      card = card.parentElement;
    }
  }

  function clearLoginAlign() {
    var nodes = document.querySelectorAll("[data-whatsweb-align]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].style.justifyContent = "";
      nodes[i].style.flexGrow = "";
      nodes[i].style.height = "";
      delete nodes[i].dataset.whatswebAlign;
    }
  }

  function clearLoginFit() {
    var wrap = document.querySelector("#app .app-wrapper-web");
    if (wrap) wrap.style.zoom = "";
    releaseLoginEl(window.__whatswebLoginEl);
    window.__whatswebLoginEl = null;
    clearLoginWidth();
    clearLoginAlign();
    clearLoginFooter();
    delete document.documentElement.dataset.whatswebLogin;
  }

  var NAV_KIND = {
    "chats": "chats",
    "chat": "chats",
    "chat-filled": "chats",
    "wds-ic-chat-filled": "chats",
    "wds-ic-chat": "chats",
    "wa-chat": "chats",
    "status": "status",
    "status-outline": "status",
    "status-refreshed": "status",
    "wds-ic-status": "status",
    "updates": "status",
    "calls": "calls",
    "calls-outline": "calls",
    "phone": "calls",
    "call": "calls",
    "ic-call": "calls",
    "new chat": "plus",
    "new-chat": "plus",
    "new-chat-outline": "plus",
    "wds-ic-new-chat-filled": "plus",
    "chat-plus": "plus",
    "plus": "plus",
    "meta ai": "meta",
    "meta-ai": "meta",
    "ai": "meta",
    "wds-ic-ai": "meta",
    "channels": "optional",
    "channel": "optional",
    "channels-outline": "optional",
    "wds-ic-channels": "optional",
    "communities": "optional",
    "community": "optional",
    "community-outline": "optional",
    "communities-outline": "optional",
    "wds-ic-communities": "optional",
    "newsletter": "optional",
    "newsletter-outline": "optional",
    "media": "optional",
    "you": "optional",
    "settings": "optional",
    "settings-outline": "optional",
    "settings-refreshed": "optional",
    "menu": "optional",
    "more": "optional",
    "ic-more-vert": "optional",
    "ic-filter": "optional",
    "ic-search": "search",
    "search": "search",
    "search-refreshed": "search",
    "back": "back",
    "arrow-back": "back",
    "ic-arrow-back": "back",
    "back-refreshed": "back",
    "go back": "back"
  };

  function controlTokens(button) {
    var tokens = [];
    function add(value) {
      var token = String(value || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (token && tokens.indexOf(token) < 0) tokens.push(token);
    }
    if (!button) return tokens;
    add(button.getAttribute("aria-label"));
    var icons = button.querySelectorAll("[data-icon]");
    for (var i = 0; i < icons.length; i++) add(icons[i].getAttribute("data-icon"));
    var titles = button.querySelectorAll("svg title");
    for (var t = 0; t < titles.length; t++) add(titles[t].textContent);
    add(button.getAttribute("data-testid"));
    return tokens;
  }

  function controlKind(button) {
    var tokens = controlTokens(button);
    for (var i = 0; i < tokens.length; i++) {
      if (NAV_KIND[tokens[i]]) return NAV_KIND[tokens[i]];
    }
    return "";
  }

  function isNewChatButton(button) {
    if (!button || controlKind(button) !== "plus") return false;
    var plusLabel = String(button.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (plusLabel && plusLabel !== "new chat" && plusLabel.indexOf("new chat") === -1) return false;
    return true;
  }

  function parkedPlus() {
    var fabs = document.querySelector("#whatsweb-tabbar [data-whatsweb-slot='fabs']");
    if (!fabs) return null;
    var buttons = fabs.querySelectorAll("button, [role='button']");
    for (var i = 0; i < buttons.length; i++) {
      if (isNewChatButton(buttons[i]) && buttons[i].isConnected) return buttons[i];
    }
    return null;
  }

  function shownPlus(button) {
    if (!isNewChatButton(button) || !button.isConnected) return false;
    return window.getComputedStyle(button).display !== "none";
  }

  function livePlus() {
    var buttons = document.querySelectorAll("button, [role='button']");
    for (var i = 0; i < buttons.length; i++) {
      if (!shownPlus(buttons[i])) continue;
      if (buttons[i].closest && buttons[i].closest("#whatsweb-tabbar")) continue;
      return buttons[i];
    }
    return null;
  }

  function revealPlus(button) {
    if (!button) return;
    if (button.dataset) delete button.dataset.whatswebNavhide;
    button.style.removeProperty("display");
  }

  function hideExtraPlus(keep) {
    revealPlus(keep);
    var buttons = document.querySelectorAll("button, [role='button']");
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      if (button === keep || !isNewChatButton(button)) continue;
      if (button.closest && button.closest("#whatsweb-tabbar")) continue;
      button.dataset.whatswebNavhide = "1";
      button.style.setProperty("display", "none", "important");
    }
  }

  function findKind(kind) {
    var roots = [];
    var scoped = kind === "chats" || kind === "status" || kind === "calls";
    var rail = navRail();
    var bar = document.getElementById("whatsweb-tabbar");
    if (scoped && rail) roots.push(rail);
    if (scoped && bar) roots.push(bar);
    if (!roots.length) roots.push(document);
    if (kind === "plus") {
      // WhatsApp recreates New chat after Updates. Keep that live button,
      // and only fall back to the parked one when the page has not replaced it.
      var live = livePlus();
      if (live) return live;
      var parked = parkedPlus();
      if (parked) return parked;
    }
    var hiddenPlus = null;
    for (var r = 0; r < roots.length; r++) {
      var buttons = roots[r].querySelectorAll("button, [role='button']");
      for (var i = 0; i < buttons.length; i++) {
        if (controlKind(buttons[i]) !== kind) continue;
        if (kind === "calls") {
          var label = String(buttons[i].getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().toLowerCase();
          if (buttons[i].disabled || buttons[i].getAttribute("aria-disabled") === "true") continue;
          if (label && label !== "calls" && label !== "call") continue;
        }
        if (kind === "plus") {
          if (!isNewChatButton(buttons[i])) continue;
          if (!hiddenPlus) hiddenPlus = buttons[i];
          continue;
        }
        return buttons[i];
      }
    }
    return hiddenPlus;
  }

  function trackMoved(el) {
    if (!el) return;
    var list = window.__whatswebMoved || (window.__whatswebMoved = []);
    if (list.indexOf(el) === -1) list.push(el);
  }

  function rememberHome(el) {
    if (!el || el.__whatswebParent) return;
    el.__whatswebParent = el.parentNode;
    el.__whatswebNext = el.nextSibling;
  }

  function restoreHome(el) {
    if (!el) return;
    var parent = el.__whatswebParent;
    if (parent && parent.isConnected) {
      var next = el.__whatswebNext;
      if (next && next.parentNode !== parent) next = null;
      parent.insertBefore(el, next);
    } else if (el.parentNode && (el.parentNode.id === "whatsweb-tabbar" || el.parentNode.dataset.whatswebSlot)) {
      var header = document.querySelector("[data-testid='chatlist-header']");
      if (header) header.appendChild(el);
    }
    el.__whatswebParent = null;
    el.__whatswebNext = null;
  }

  function clearMovedStyle(el) {
    if (!el) return;
    el.style.position = "";
    el.style.left = "";
    el.style.right = "";
    el.style.top = "";
    el.style.bottom = "";
    el.style.zIndex = "";
    el.style.margin = "";
    el.style.display = "";
    el.style.visibility = "";
    el.style.transform = "";
  }

  function barHost() {
    return document.getElementById("app") || document.body;
  }

  function ensureBar() {
    var bar = document.getElementById("whatsweb-tabbar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "whatsweb-tabbar";
      bar.setAttribute("role", "navigation");
      ["chats", "status", "calls", "fabs"].forEach(function (name) {
        var slot = document.createElement("div");
        slot.dataset.whatswebSlot = name;
        bar.appendChild(slot);
      });
    }
    var host = barHost();
    if (bar.parentNode !== host) host.appendChild(bar);
    return bar;
  }

  function park(el, slot) {
    if (!el || !slot) return;
    var kind = controlKind(el);
    var kids = slot.querySelectorAll("button, [role='button']");
    for (var i = 0; i < kids.length; i++) {
      if (kids[i] !== el && kind && kind !== "optional" && controlKind(kids[i]) === kind) {
        clearMovedStyle(kids[i]);
        restoreHome(kids[i]);
      }
    }
    rememberHome(el);
    trackMoved(el);
    clearMovedStyle(el);
    if (el.parentNode !== slot) slot.appendChild(el);
  }

  function chatsBadge(button) {
    var marked = document.querySelector("[data-whatsweb-badge]");
    if (marked) return marked;
    var sibling = button && button.nextElementSibling;
    if (sibling && sibling.querySelector && sibling.querySelector("[role='status']")) return sibling;
    var parent = button && button.__whatswebParent;
    if (!parent) return null;
    var kids = parent.children;
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].querySelector && kids[i].querySelector("[role='status']")) return kids[i];
    }
    return null;
  }

  function clearBottomNav() {
    var moved = window.__whatswebMoved || [];
    var bar = document.getElementById("whatsweb-tabbar");
    if (!window.__whatswebNavActive && !bar && moved.length === 0) return;
    for (var i = 0; i < moved.length; i++) {
      clearMovedStyle(moved[i]);
      if (moved[i].dataset) delete moved[i].dataset.whatswebBadge;
      restoreHome(moved[i]);
    }
    window.__whatswebMoved = [];
    window.__whatswebNavActive = false;
    var badges = document.querySelectorAll("[data-whatsweb-badge]");
    for (var i = 0; i < badges.length; i++) {
      clearMovedStyle(badges[i]);
      delete badges[i].dataset.whatswebBadge;
      restoreHome(badges[i]);
    }
    var bar = document.getElementById("whatsweb-tabbar");
    if (bar) bar.remove();
    var header = navRail();
    if (header) delete header.dataset.whatswebNav;
    var hidden = document.querySelectorAll("[data-whatsweb-navhide]");
    for (var h = 0; h < hidden.length; h++) {
      hidden[h].style.display = "";
      delete hidden[h].dataset.whatswebNavhide;
    }
    var cols = document.querySelectorAll("[data-whatsweb-chatcol]");
    for (var c = 0; c < cols.length; c++) {
      cols[c].style.display = "";
      delete cols[c].dataset.whatswebChatcol;
    }
    var pads = document.querySelectorAll("[data-whatsweb-pad]");
    for (var p = 0; p < pads.length; p++) {
      pads[p].style.paddingBottom = "";
      pads[p].style.boxSizing = "";
      delete pads[p].dataset.whatswebPad;
    }
    clearOverlay();
  }

  function collapseChatColumn() {
    var shell = document.querySelector("[data-whatsweb-role='shell']");
    var chat = document.querySelector("[data-whatsweb-role='chat']");
    if (!shell || !chat) return;
    var child = chat;
    while (child.parentElement && child.parentElement !== shell) child = child.parentElement;
    if (!child || child === shell || child.dataset.whatswebRole === "list") return;
    child.dataset.whatswebChatcol = "1";
  }

  function padList() {
    var list = document.querySelector("[data-whatsweb-role='list']");
    if (!list) return;
    var scroller = null;
    var nodes = list.querySelectorAll("div");
    for (var i = 0; i < nodes.length; i++) {
      var style = window.getComputedStyle(nodes[i]);
      var scrolls = style.overflowY === "auto" || style.overflowY === "scroll";
      if (scrolls && nodes[i].clientHeight > 80) {
        scroller = nodes[i];
        break;
      }
    }
    if (!scroller) scroller = document.getElementById("pane-side");
    if (!scroller) return;
    var previous = document.querySelectorAll("[data-whatsweb-pad]");
    for (var p = 0; p < previous.length; p++) {
      if (previous[p] !== scroller) delete previous[p].dataset.whatswebPad;
    }
    scroller.dataset.whatswebPad = "1";
  }

  function clearOverlay() {
    if (document.documentElement.dataset.whatswebDrawer) delete document.documentElement.dataset.whatswebDrawer;
    var marked = document.querySelectorAll("[data-whatsweb-drawer]");
    for (var i = 0; i < marked.length; i++) delete marked[i].dataset.whatswebDrawer;
    var bar = document.getElementById("whatsweb-tabbar");
    if (bar) bar.style.visibility = "";
  }

  function markDrawer(drawer, stop) {
    if (!drawer) return;
    if (!stop) {
      drawer.dataset.whatswebDrawer = "1";
      return;
    }
    var el = drawer;
    while (el) {
      el.dataset.whatswebDrawer = "1";
      if (!el.parentElement || el === stop) break;
      el = el.parentElement;
    }
  }

  function onScreen(box) {
    if (!box || box.width < 40 || box.height < 80) return false;
    if (box.bottom <= 0 || box.right <= 8) return false;
    if (box.top >= window.innerHeight || box.left >= window.innerWidth - 8) return false;
    return true;
  }

  function visibleDrawer(testid) {
    var drawer = document.querySelector("[data-testid='" + testid + "']");
    if (!drawer || !onScreen(drawer.getBoundingClientRect())) return null;
    return drawer;
  }

  // Mid drawer stays display:none until it is marked, so size checks cannot see it.
  function filledMidDrawer() {
    var drawer = document.querySelector("[data-testid='drawer-middle']");
    if (!drawer) return null;
    if (!drawer.querySelector("button, [role='button'], input, textarea, [contenteditable='true']")) return null;
    var text = (drawer.textContent || "").replace(/\s+/g, " ").trim();
    if (text.length < 12) return null;
    return drawer;
  }

  function closeInfoDrawer() {
    var drawer = visibleDrawer("drawer-right");
    if (!drawer) return false;
    var buttons = drawer.querySelectorAll("button, [role='button']");
    var target = null;
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var icon = iconName(button);
      var label = (button.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().toLowerCase();
      var closes = controlKind(button) === "back" || label === "close" || icon === "ic-close" || icon === "ic-arrow-back";
      if (!closes) continue;
      var box = button.getBoundingClientRect();
      if (box.width < 8 || box.top > 80) continue;
      if (!target || box.top < target.getBoundingClientRect().top) target = button;
    }
    if (!target) return false;
    target.click();
    return true;
  }

  // A name or photo in the group chat opens that person on top of group info.
  // Closing the person would otherwise reveal a group page the user never asked for.
  var dismissPersonInfo = false;
  var sawContactInfo = false;
  var personObserver = null;

  function personInChat(target) {
    if (!target || !target.closest) return false;
    var hit = target.closest("[data-testid='author'], [data-testid='group-chat-profile-picture']");
    if (!hit) return false;
    var chat = document.querySelector("[data-whatsweb-role='chat']");
    return !!(chat && chat.contains(hit));
  }

  function drawerCloseButton(drawer) {
    var buttons = drawer.querySelectorAll("button, [role='button']");
    var target = null;
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var icon = iconName(button);
      var label = (button.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (icon !== "ic-close" && label !== "close") continue;
      var box = button.getBoundingClientRect();
      if (box.width < 8 || box.top > 80) continue;
      if (!target || box.top < target.getBoundingClientRect().top) target = button;
    }
    return target;
  }

  function disarmPersonInfo() {
    dismissPersonInfo = false;
    sawContactInfo = false;
    if (personObserver) {
      personObserver.disconnect();
      personObserver = null;
    }
  }

  function settlePersonInfo() {
    if (!dismissPersonInfo) return;
    var drawer = visibleDrawer("drawer-right");
    if (!drawer) {
      disarmPersonInfo();
      return;
    }
    var contact = drawer.querySelector("[data-testid='contact-info-header']");
    var group = drawer.querySelector("[data-testid='group-info-header']");
    if (contact) sawContactInfo = true;
    if (group && !contact && !sawContactInfo) {
      disarmPersonInfo();
      return;
    }
    if (!sawContactInfo || !group) return;
    var close = drawerCloseButton(drawer);
    if (!close) return;
    disarmPersonInfo();
    close.click();
  }

  function armPersonInfo() {
    if (dismissPersonInfo) return;
    dismissPersonInfo = true;
    sawContactInfo = false;
    personObserver = new MutationObserver(settlePersonInfo);
    personObserver.observe(document.documentElement, { childList: true, subtree: true });
  }

  function visibleSideDrawer() {
    var nodes = document.querySelectorAll("[data-testid*='drawer']");
    var found = null;
    var foundWidth = 0;
    for (var i = 0; i < nodes.length; i++) {
      var name = nodes[i].getAttribute("data-testid") || "";
      if (name === "drawer-left" || name === "drawer-middle" || name === "drawer-right" || name === "drawer-fullscreen" || name === "new-chat-drawer") continue;
      if (nodes[i].closest && nodes[i].closest("[data-testid='drawer-left'], #pane-side")) continue;
      var box = nodes[i].getBoundingClientRect();
      if (!onScreen(box) || box.height < window.innerHeight * 0.45) continue;
      if (box.width > window.innerWidth - 24) continue;
      if (box.width > foundWidth) {
        found = nodes[i];
        foundWidth = box.width;
      }
    }
    return found;
  }

  function fitOverlay() {
    settlePersonInfo();
    clearOverlay();
    var chat = visibleDrawer("new-chat-drawer");
    if (chat) markDrawer(chat, document.querySelector("[data-testid='drawer-left']"));
    var right = visibleDrawer("drawer-right");
    if (right) markDrawer(right, right);
    var mid = filledMidDrawer();
    if (mid) markDrawer(mid, mid);
    var sheet = visibleSideDrawer();
    if (sheet) {
      var shell = sheet.closest
        ? sheet.closest("[data-testid='drawer-right'], [data-testid='drawer-fullscreen']")
        : null;
      markDrawer(sheet, shell || sheet);
    }
    if (chat || right || mid || sheet) document.documentElement.dataset.whatswebDrawer = "1";
    reportCover(!!(right || mid || sheet));
  }

  function labelTab(bar, name, text) {
    var slot = bar.querySelector("[data-whatsweb-slot='" + name + "']");
    if (!slot) return;
    var label = slot.querySelector("[data-whatsweb-tab-label]");
    if (!label) {
      label = document.createElement("span");
      label.dataset.whatswebTabLabel = "1";
      slot.appendChild(label);
    }
    if (label.textContent !== text) label.textContent = text;
    if (label.parentNode !== slot || slot.lastElementChild !== label) slot.appendChild(label);
    var button = slot.querySelector("button, [role='button']");
    var selected = button && button.getAttribute("data-navbar-item-selected") === "true";
    if (selected) slot.dataset.whatswebSelected = "1";
    else delete slot.dataset.whatswebSelected;
  }

  function chatSearchVisible() {
    var nodes = document.querySelectorAll("[contenteditable='true'], input, [role='textbox']");
    for (var i = 0; i < nodes.length; i++) {
      var label = (
        (nodes[i].getAttribute("aria-label") || "") + " " +
        (nodes[i].getAttribute("title") || "") + " " +
        (nodes[i].getAttribute("placeholder") || "") + " " +
        (nodes[i].getAttribute("data-tab") || "")
      ).toLowerCase();
      if (label.indexOf("search") < 0) continue;
      var box = nodes[i].getBoundingClientRect();
      if (box.width < 40 || box.height < 12 || box.bottom < 0 || box.top > window.innerHeight) continue;
      var hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
      if (hit && (hit === nodes[i] || nodes[i].contains(hit) || hit.contains(nodes[i]))) return true;
    }
    return false;
  }

  function closeAdvertiseModal() {
    var modal = document.querySelector("[data-testid='advertise-modal']");
    if (!modal) return false;
    var buttons = modal.querySelectorAll("button, [role='button']");
    for (var i = 0; i < buttons.length; i++) {
      var label = ((buttons[i].textContent || "") + " " + (buttons[i].getAttribute("aria-label") || "")).replace(/\s+/g, " ").trim().toLowerCase();
      if (label === "cancel" || label.indexOf("cancel") === 0) {
        buttons[i].click();
        return true;
      }
    }
    return false;
  }

  function placeBottomNav() {
    var header = navRail();
    if (!header) return false;
    var chats = findKind("chats");
    var status = findKind("status");
    var calls = findKind("calls");
    if (!chats || !status) return false;
    var badge = chatsBadge(chats);
    var bar = ensureBar();
    var side = document.getElementById("side");
    if (side) {
      var bg = window.getComputedStyle(side).backgroundColor;
      if (bg && bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)") bar.style.backgroundColor = bg;
    }
    park(chats, bar.querySelector("[data-whatsweb-slot='chats']"));
    // Status posting rewrites a parked Updates button into a control that no
    // longer switches tabs. Leave that button in the rail while the composer
    // is open, then park it again after the composer closes.
    if (statusComposerNode()) releaseParkedStatus();
    else park(status, bar.querySelector("[data-whatsweb-slot='status']"));
    var callsSlot = bar.querySelector("[data-whatsweb-slot='calls']");
    if (calls && callsSlot) {
      callsSlot.style.display = "";
      park(calls, callsSlot);
      labelTab(bar, "calls", window.__whatswebTabCalls || "Calls");
    } else if (callsSlot) {
      callsSlot.style.display = "none";
    }
    labelTab(bar, "chats", window.__whatswebTabChats || "Chats");
    labelTab(bar, "status", window.__whatswebTabUpdates || "Updates");
    var chatsSlot = bar.querySelector("[data-whatsweb-slot='chats']");
    if (badge && chatsSlot) {
      rememberHome(badge);
      trackMoved(badge);
      badge.dataset.whatswebBadge = "1";
      if (badge.parentNode !== chatsSlot) chatsSlot.appendChild(badge);
    }
    var fabs = bar.querySelector("[data-whatsweb-slot='fabs']");
    var meta = findKind("meta");
    var plus = findKind("plus");
    if (fabs) fabs.style.display = chatSearchVisible() ? "" : "none";
    if (plus) park(plus, fabs);
    hideExtraPlus(plus);
    if (meta && window.__whatswebHideAi) {
      meta.style.setProperty("display", "none", "important");
      meta.dataset.whatswebHideAi = "1";
    } else if (meta) {
      if (meta.dataset.whatswebHideAi) {
        meta.style.display = "";
        delete meta.dataset.whatswebHideAi;
      }
      park(meta, fabs);
      if (plus && meta.parentNode === fabs && plus.parentNode === fabs && meta.nextSibling !== plus) {
        fabs.appendChild(meta);
        fabs.appendChild(plus);
      }
    }
    header.dataset.whatswebNav = "1";
    window.__whatswebNavActive = true;
    collapseChatColumn();
    padList();
    watchNav(header);
    return true;
  }

  function scheduleApply() {
    if (window.__whatswebNavTick) return;
    window.__whatswebNavTick = true;
    window.requestAnimationFrame(function () {
      window.__whatswebNavTick = false;
      apply();
    });
  }

  // A tab's header shows up over the next few frames. Keep correcting until
  // that animation has finished, instead of waiting for the slow poll.
  function followPage() {
    window.__whatswebFollowUntil = performance.now() + 320;
    if (window.__whatswebFollow) return;
    window.__whatswebFollow = true;
    function tick() {
      apply();
      if (performance.now() < window.__whatswebFollowUntil) window.requestAnimationFrame(tick);
      else window.__whatswebFollow = false;
    }
    window.requestAnimationFrame(tick);
  }

  function touchesHeader(node) {
    if (!node || node.nodeType !== 1) return false;
    if (node.tagName === "HEADER" || node.getAttribute("role") === "banner") return true;
    if (node.closest && (node.closest("header") || node.closest("[role='banner']"))) return true;
    if (node.querySelector && node.querySelector("header, [role='banner']")) return true;
    return false;
  }

  function headerMutation(mutations) {
    for (var i = 0; i < mutations.length; i++) {
      if (touchesHeader(mutations[i].target)) return true;
      var added = mutations[i].addedNodes;
      for (var a = 0; a < added.length; a++) {
        if (touchesHeader(added[a])) return true;
      }
    }
    return false;
  }

  function watchNav(header) {
    var observer = window.__whatswebNavObserver;
    if (!observer) {
      observer = new MutationObserver(function () {
        if (!window.__whatswebPhone) return;
        scheduleApply();
      });
      window.__whatswebNavObserver = observer;
    }
    observer.disconnect();
    if (header) observer.observe(header, { childList: true, subtree: true });
    var plus = findKind("plus");
    var plusHome = plus && plus.__whatswebParent;
    if (plusHome && plusHome !== header && header && !header.contains(plusHome)) {
      observer.observe(plusHome, { childList: true });
    }
  }

  function releaseParkedStatus() {
    var bar = document.getElementById("whatsweb-tabbar");
    var slot = bar && bar.querySelector("[data-whatsweb-slot='status']");
    var button = slot && slot.querySelector("button, [role='button']");
    if (!button) return;
    clearMovedStyle(button);
    restoreHome(button);
  }

  function watchStatusComposer() {
    if (window.__whatswebComposerObserver) return;
    var observer = new MutationObserver(function () {
      if (!window.__whatswebPhone) return;
      if (statusComposerNode()) releaseParkedStatus();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    window.__whatswebComposerObserver = observer;
  }

  function watchPage() {
    var observer = window.__whatswebPageObserver;
    if (!observer) {
      observer = new MutationObserver(function (mutations) {
        if (!window.__whatswebPhone || !headerMutation(mutations)) return;
        scheduleApply();
      });
      window.__whatswebPageObserver = observer;
    }
    var pane = document.getElementById("pane-side") || document.querySelector("[data-whatsweb-role='list']");
    if (!pane || pane === window.__whatswebPageNode) return;
    observer.disconnect();
    window.__whatswebPageNode = pane;
    observer.observe(pane, { childList: true, subtree: true });
  }

  var reportedPane = "";
  var reportedCover = false;
  var reportedComposer = false;
  function reportCover(open) {
    open = !!open;
    if (open === reportedCover) return;
    reportedCover = open;
    postHost({ type: "cover", open: open });
  }

  function reportComposer(open) {
    open = !!open;
    if (open === reportedComposer) return;
    reportedComposer = open;
    postHost({ type: "composer", open: open });
  }

  function reportPane() {
    var pane = window.__whatswebPhone && document.documentElement.dataset.pane === "chat" ? "chat" : "list";
    if (pane === reportedPane) return;
    reportedPane = pane;
    postHost({ type: "pane", pane: pane });
  }

  function layoutPanes() {
    var phone = !!window.__whatswebPhone;
    var pane = document.documentElement.dataset.pane || "list";
    var list = document.querySelector("[data-whatsweb-role='list']");
    var chat = document.querySelector("[data-whatsweb-role='chat']");
    var rail = document.querySelector("[data-whatsweb-role='rail']");
    var shell = document.querySelector("[data-whatsweb-role='shell']");
    document.documentElement.dataset.whatsweb = phone ? "phone" : "tablet";
    if (!list || !chat) {
      reportPane();
      return;
    }
    if (!phone) {
      clearBottomNav();
      clearInline(list);
      clearInline(chat);
      clearInline(rail);
      clearInline(shell);
      reportPane();
      return;
    }
    var showList = pane !== "chat";
    list.style.display = showList ? "" : "none";
    if (chat !== list) chat.style.display = showList ? "none" : "";
    if (rail) rail.style.display = showList ? "" : "none";
    if (showList && rail) {
      list.style.flex = "1 1 auto";
      list.style.flexBasis = "auto";
      list.style.flexShrink = "1";
      list.style.width = "auto";
      list.style.maxWidth = "none";
      list.style.minWidth = "0px";
      var fills = document.querySelectorAll("[data-whatsweb-fill]");
      for (var f = 0; f < fills.length; f++) {
        fills[f].style.width = "100%";
        fills[f].style.maxWidth = "100%";
        fills[f].style.minWidth = "0px";
        fills[f].style.flex = "1 1 auto";
      }
      if (!placeBottomNav()) clearBottomNav();
    } else {
      clearBottomNav();
      [list, chat].forEach(function (el) {
        el.style.width = "100%";
        el.style.maxWidth = "100%";
        el.style.minWidth = "0px";
        el.style.flex = "1 1 auto";
      });
    }
    if (shell) {
      shell.style.minWidth = "0px";
      shell.style.width = "100%";
      shell.style.maxWidth = "100%";
    }
    placeBackRoom();
    reportPane();
  }

  function relax(shell) {
    var el = shell;
    for (var i = 0; i < 6 && el && el !== document.body; i++) {
      el.style.minWidth = "0px";
      el = el.parentElement;
    }
  }

  function mark(found) {
    found.list.dataset.whatswebRole = "list";
    found.chat.dataset.whatswebRole = "chat";
    if (found.shell) found.shell.dataset.whatswebRole = "shell";
    if (found.rail) found.rail.dataset.whatswebRole = "rail";
    (found.fill || []).forEach(function (el) {
      if (el) el.dataset.whatswebFill = "1";
    });
    relax(found.shell || found.list);
    layoutPanes();
  }

  var lastLinked = null;
  var lastPhone = null;
  function phoneFromWid(raw) {
    if (!raw) return null;
    var text = String(raw).replace(/^"+|"+$/g, "");
    var at = text.indexOf("@");
    if (at <= 0) return null;
    var host = text.slice(at);
    if (host !== "@c.us" && host !== "@s.whatsapp.net") return null;
    var user = text.slice(0, at);
    var colon = user.indexOf(":");
    var digits = colon > 0 ? user.slice(0, colon) : user;
    if (!/^[0-9]{8,15}$/.test(digits)) return null;
    return digits;
  }

  function ownNumber() {
    var keys = ["last-wid-md", "last-wid"];
    for (var i = 0; i < keys.length; i++) {
      var raw = null;
      try { raw = localStorage.getItem(keys[i]); } catch (e) { raw = null; }
      var phone = phoneFromWid(raw);
      if (phone) return phone;
    }
    return null;
  }

  function reportOwnNumber() {
    if (lastLinked !== true) return;
    var phone = ownNumber();
    if (!phone || phone === lastPhone) return;
    lastPhone = phone;
    postHost({ type: "self", phone: phone });
  }

  function reportSession() {
    var linked = null;
    if (document.getElementById("pane-side")) linked = true;
    else if (document.querySelector("[data-testid='wa-logo']") || document.querySelector("#app canvas")) linked = false;
    if (linked === null) return;
    if (linked !== lastLinked) {
      lastLinked = linked;
      postHost({ type: "session", linked: linked });
    }
    if (linked === true) reportOwnNumber();
  }

  function hideDownloadBanner() {
    var button = document.querySelector(
      "[data-testid='download-native-client-button'], [data-testid='download-native-client-button-inline']"
    );
    if (!button) {
      var nodes = document.querySelectorAll("a, button, span");
      for (var i = 0; i < nodes.length; i++) {
        var text = (nodes[i].textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
        if (text.indexOf("whatsapp for windows") === -1 || text.length > 80) continue;
        var box = nodes[i].getBoundingClientRect();
        if (box.height < 8 || box.top < window.innerHeight * 0.5) continue;
        button = nodes[i];
        break;
      }
    }
    if (!button) return;
    var el = button;
    var banner = null;
    while (el && el !== document.body) {
      if (el.querySelector("canvas") || el.querySelector("#link-device-instructions-list")) break;
      if (el.id === "pane-side" || el.id === "side") break;
      var parent = el.parentElement;
      if (parent) {
        var parentBox = parent.getBoundingClientRect();
        if (parentBox.height > 160 && parentBox.height > el.getBoundingClientRect().height + 40) break;
      }
      banner = el;
      el = el.parentElement;
    }
    if (banner) banner.style.display = "none";
  }

  function buttonIconTitles(button) {
    var titles = [];
    function add(value) {
      var token = String(value || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (token && titles.indexOf(token) < 0) titles.push(token);
    }
    if (!button) return titles;
    var icons = button.querySelectorAll("[data-icon]");
    for (var i = 0; i < icons.length; i++) add(icons[i].getAttribute("data-icon"));
    var svgTitles = button.querySelectorAll("svg title");
    for (var t = 0; t < svgTitles.length; t++) add(svgTitles[t].textContent);
    return titles;
  }

  function titlesHave(titles, name) {
    return titles.indexOf(name) >= 0;
  }

  function isCallHeaderButton(button) {
    var titles = buttonIconTitles(button);
    var aria = String(button.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (titlesHave(titles, "ic-call") || titlesHave(titles, "ic-call-filled") || titlesHave(titles, "ic-videocam") || titlesHave(titles, "ic-videocam-filled")) return true;
    return aria === "voice call" || aria === "video call" || aria === "group voice call" || aria === "group video call";
  }

  function chatCallingUnsupported(header) {
    if (window.__whatswebHideCalls !== false) return true;
    var buttons = header.querySelectorAll("button, [role='button']");
    var voice = false;
    var video = false;
    var dropdown = false;
    var group = false;
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var titles = buttonIconTitles(button);
      var aria = String(button.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().toLowerCase();
      var isVoice = aria === "voice call" || aria === "group voice call" || titlesHave(titles, "ic-call") || titlesHave(titles, "ic-call-filled");
      var isVideo = aria === "video call" || aria === "group video call" || titlesHave(titles, "ic-videocam") || titlesHave(titles, "ic-videocam-filled");
      if (aria.indexOf("group ") === 0) group = true;
      if (isVoice && !isVideo) voice = true;
      if (isVideo) {
        video = true;
        if (titlesHave(titles, "ic-arrow-drop-down") || titlesHave(titles, "ic-chevron-down") || button.querySelectorAll("svg").length > 1) dropdown = true;
      }
    }
    // Supported 1:1 chats show separate voice and video buttons.
    if (voice && video && !dropdown) {
      window.__whatswebChatCalling = "available";
      return false;
    }
    // Unsupported 1:1 chats show a camera dropdown that opens the desktop-app prompt.
    if (dropdown && video && !voice && !group) {
      window.__whatswebChatCalling = "upsell";
      return true;
    }
    // Group headers always use the camera dropdown. Reuse the last 1:1 observation.
    if (dropdown && video && group) return window.__whatswebChatCalling === "upsell";
    return false;
  }

  function hideChatCalls() {
    var previous = document.querySelectorAll("[data-whatsweb-hide-call]");
    for (var i = 0; i < previous.length; i++) delete previous[i].dataset.whatswebHideCall;
    var previousList = document.querySelectorAll("[data-whatsweb-hide-list]");
    for (var j = 0; j < previousList.length; j++) delete previousList[j].dataset.whatswebHideList;
    var header = document.querySelector("[data-testid='conversation-header']");
    if (!header) return;
    var hideCalls = chatCallingUnsupported(header);
    var buttons = header.querySelectorAll("button, [role='button']");
    for (var b = 0; b < buttons.length; b++) {
      var icon = iconName(buttons[b]);
      if (hideCalls && isCallHeaderButton(buttons[b])) {
        buttons[b].dataset.whatswebHideCall = "1";
      }
      if (window.__whatswebPhone && icon === "ic-switch-account") {
        var host = buttons[b].closest("span") || buttons[b];
        host.dataset.whatswebHideList = "1";
      }
    }
  }

  function placeBackRoom() {
    var marked = document.querySelectorAll("[data-whatsweb-back-room]");
    for (var i = 0; i < marked.length; i++) delete marked[i].dataset.whatswebBackRoom;
    if (!window.__whatswebPhone || document.documentElement.dataset.pane !== "chat") {
      placeChatMenu(null);
      return;
    }
    var header = document.querySelector("[data-testid='conversation-header']");
    var left = header && header.firstElementChild;
    if (left) left.dataset.whatswebBackRoom = "1";
    placeChatMenu(header);
  }

  function placeChatMenu(header) {
    var marked = document.querySelectorAll("[data-whatsweb-chat-menu]");
    for (var i = 0; i < marked.length; i++) delete marked[i].dataset.whatswebChatMenu;
    var searches = document.querySelectorAll("[data-whatsweb-chat-search]");
    for (var s = 0; s < searches.length; s++) delete searches[s].dataset.whatswebChatSearch;
    var searchHosts = document.querySelectorAll("[data-whatsweb-chat-search-host]");
    for (var h = 0; h < searchHosts.length; h++) delete searchHosts[h].dataset.whatswebChatSearchHost;
    var actions = document.querySelectorAll("[data-whatsweb-chat-actions]");
    for (var a = 0; a < actions.length; a++) delete actions[a].dataset.whatswebChatActions;
    if (!header || document.documentElement.dataset.pane !== "chat") return;
    var cluster = header.lastElementChild;
    if (cluster && cluster !== header.firstElementChild) cluster.dataset.whatswebChatActions = "1";
    var buttons = header.querySelectorAll("button, [role='button']");
    var menu = null;
    var menuRight = -1;
    for (var b = 0; b < buttons.length; b++) {
      var button = buttons[b];
      if (controlKind(button) === "search") {
        button.dataset.whatswebChatSearch = "1";
        var row = cluster && cluster.firstElementChild ? cluster.firstElementChild : cluster;
        var host = button.parentElement;
        while (host && host !== row && host.parentElement !== row) host = host.parentElement;
        if (host && host !== row) host.dataset.whatswebChatSearchHost = "1";
      }
      var rect = button.getBoundingClientRect();
      if (button.dataset.whatswebChatSearch || rect.width < 8 || rect.right <= menuRight) continue;
      menu = button;
      menuRight = rect.right;
    }
    if (menu) menu.dataset.whatswebChatMenu = "1";
  }

  function iconName(button) {
    if (!button) return "";
    var icon = button.querySelector("[data-icon]");
    if (icon && icon.getAttribute("data-icon")) return icon.getAttribute("data-icon").toLowerCase();
    var title = button.querySelector("svg title");
    return title && title.textContent ? title.textContent.trim().toLowerCase() : "";
  }

  function readTranslateX(el) {
    var match = /translateX\((-?[0-9.]+)px\)/.exec(el.style.transform || "");
    return match ? parseFloat(match[1]) : 0;
  }

  function setShift(el, px) {
    // WhatsApp animates transform. Cancel that so a correction does not lag
    // a frame behind the page change or fight the next correction.
    el.style.transition = "none";
    el.style.transform = "translateX(" + px + "px)";
  }

  function clearShift(el) {
    el.style.transition = "";
    el.style.transform = "";
  }

  function clearStatusHeader() {
    var groups = document.querySelectorAll("[data-whatsweb-status-actions]");
    for (var i = 0; i < groups.length; i++) {
      clearShift(groups[i]);
      delete groups[i].dataset.whatswebStatusActions;
    }
    var pluses = document.querySelectorAll("[data-whatsweb-status-plus]");
    for (var j = 0; j < pluses.length; j++) {
      pluses[j].style.order = "";
      delete pluses[j].dataset.whatswebStatusPlus;
    }
  }

  function findHeaderButton(name) {
    var buttons = document.querySelectorAll("button, [role='button']");
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      if (iconName(button) !== name) continue;
      if (button.closest && button.closest("#whatsweb-tabbar")) continue;
      var rect = button.getBoundingClientRect();
      if (rect.width < 8 || rect.top > 80 || rect.bottom < 0) continue;
      return button;
    }
    return null;
  }

  // Status draws Add to the right of its own menu, so Add sits under the app
  // settings gear. The flex child is reordered, then the row is shifted until
  // that menu lines up with the chats menu, which already clears the gear.
  function placeStatusHeader() {
    var plus = findHeaderButton("ic-add-circle");
    var found = null;
    var el = plus && plus.parentElement;
    while (plus && el && el !== document.body) {
      var display = window.getComputedStyle(el).display;
      if ((display === "flex" || display === "inline-flex") && el.children.length >= 2) {
        var menu = null;
        for (var c = 0; c < el.children.length; c++) {
          var button = el.children[c].querySelector("button, [role='button']");
          if (button && iconName(button) === "ic-more-vert") menu = button;
        }
        if (menu && el.contains(plus)) {
          var plusItem = plus;
          while (plusItem.parentElement && plusItem.parentElement !== el) plusItem = plusItem.parentElement;
          found = { group: el, menu: menu, plusItem: plusItem };
          break;
        }
      }
      el = el.parentElement;
    }
    if (!found) {
      clearStatusHeader();
      return;
    }
    var markedGroups = document.querySelectorAll("[data-whatsweb-status-actions]");
    for (var g = 0; g < markedGroups.length; g++) {
      if (markedGroups[g] === found.group) continue;
      clearShift(markedGroups[g]);
      delete markedGroups[g].dataset.whatswebStatusActions;
    }
    var markedPlus = document.querySelectorAll("[data-whatsweb-status-plus]");
    for (var p = 0; p < markedPlus.length; p++) {
      if (markedPlus[p] === found.plusItem) continue;
      markedPlus[p].style.order = "";
      delete markedPlus[p].dataset.whatswebStatusPlus;
    }
    found.plusItem.dataset.whatswebStatusPlus = "1";
    found.plusItem.style.order = "-1";
    found.group.dataset.whatswebStatusActions = "1";
    var target = null;
    var menus = document.querySelectorAll("button, [role='button']");
    for (var m = 0; m < menus.length; m++) {
      var candidate = menus[m];
      if (iconName(candidate) !== "ic-more-vert" || found.group.contains(candidate)) continue;
      if (candidate.closest && candidate.closest("#whatsweb-tabbar")) continue;
      var rect = candidate.getBoundingClientRect();
      if (rect.width < 8 || rect.top > 80 || rect.bottom < 0) continue;
      if (target === null || rect.right > target) target = rect.right;
    }
    if (target === null) target = window.innerWidth - 40;
    var shift = target - found.menu.getBoundingClientRect().right;
    if (Math.abs(shift) < 0.5) return;
    setShift(found.group, readTranslateX(found.group) + shift);
  }

  function headerMenuRight(except) {
    var target = null;
    var menus = document.querySelectorAll("button, [role='button']");
    for (var m = 0; m < menus.length; m++) {
      var candidate = menus[m];
      if (candidate === except || iconName(candidate) !== "ic-more-vert") continue;
      if (candidate.closest && candidate.closest("#whatsweb-tabbar")) continue;
      var rect = candidate.getBoundingClientRect();
      if (rect.width < 8 || rect.top > 80 || rect.bottom < 0) continue;
      if (target === null || rect.right > target) target = rect.right;
    }
    if (target === null) target = window.innerWidth - 40;
    return target;
  }

  // New call and the new-chat keypad sit flush with the header edge, under the
  // app settings gear. Shift each until its right edge matches the chats menu.
  function placeEdgeHeaders() {
    var icons = ["ic-add-call", "ic-dialpad"];
    var keep = [];
    for (var i = 0; i < icons.length; i++) {
      var button = findHeaderButton(icons[i]);
      if (!button) continue;
      keep.push(button);
      button.dataset.whatswebEdgeShift = "1";
      var shift = headerMenuRight(button) - button.getBoundingClientRect().right;
      if (Math.abs(shift) < 0.5) continue;
      setShift(button, readTranslateX(button) + shift);
    }
    var marked = document.querySelectorAll("[data-whatsweb-edge-shift]");
    for (var m = 0; m < marked.length; m++) {
      if (keep.indexOf(marked[m]) !== -1) continue;
      clearShift(marked[m]);
      delete marked[m].dataset.whatswebEdgeShift;
    }
  }

  function releaseHover(el) {
    if (!el || !el.dispatchEvent) return;
    ["pointerout", "pointerleave", "mouseout", "mouseleave"].forEach(function (type) {
      el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, view: window }));
    });
    if (el.blur) el.blur();
  }

  // Moving a nav button into the bottom bar leaves its tooltip anchor in the old
  // rail. A tap opens that tip and the matching leave never arrives, so it stays
  // up over the page. Close the hover and keep the tip hidden.
  function hideNavTips() {
    var bar = document.getElementById("whatsweb-tabbar");
    var labels = {};
    if (bar) {
      var parked = bar.querySelectorAll("button, [role='button']");
      for (var p = 0; p < parked.length; p++) {
        var label = (parked[p].getAttribute("aria-label") || "").replace(/\s+/g, " ").trim();
        if (label) labels[label] = parked[p];
      }
    }
    var tips = document.querySelectorAll("[role='tooltip']");
    for (var t = 0; t < tips.length; t++) {
      var text = (tips[t].textContent || "").replace(/\s+/g, " ").trim();
      var button = labels[text];
      if (!button) continue;
      tips[t].dataset.whatswebNavtip = "1";
      if (tips[t].__whatswebTipClosed) continue;
      tips[t].__whatswebTipClosed = true;
      var home = button.__whatswebParent;
      var described = home && home.closest("[aria-describedby]");
      releaseHover(described || home);
      releaseHover(button);
    }
  }

  function placeQuietRoom() {
    var marked = document.querySelectorAll("[data-whatsweb-quiet-room]");
    for (var i = 0; i < marked.length; i++) delete marked[i].dataset.whatswebQuietRoom;
    if (!window.__whatswebQuiet) return;
    var buttons = document.querySelectorAll("button, [role='button']");
    for (var b = 0; b < buttons.length; b++) {
      var button = buttons[b];
      if (button.closest && button.closest("#whatsweb-tabbar")) continue;
      var rect = button.getBoundingClientRect();
      if (rect.width < 8 || rect.top > 72 || rect.bottom < 0) continue;
      if (rect.right < window.innerWidth - 88) continue;
      var row = button.parentElement;
      while (row && row !== document.body) {
        var parentRect = row.getBoundingClientRect();
        if (parentRect.width > 200 && parentRect.height > 0 && parentRect.height < 96 && parentRect.top < 80) break;
        row = row.parentElement;
      }
      if (!row || row === document.body) continue;
      row.dataset.whatswebQuietRoom = "1";
    }
  }

  function clearProfileFit() {
    var fitted = document.querySelectorAll("[data-whatsweb-profile-fit]");
    for (var i = 0; i < fitted.length; i++) {
      fitted[i].style.removeProperty("min-width");
      fitted[i].style.removeProperty("max-width");
      fitted[i].style.removeProperty("width");
      fitted[i].style.removeProperty("padding-left");
      fitted[i].style.removeProperty("padding-right");
      delete fitted[i].dataset.whatswebProfileFit;
    }
  }

  function fitProfileDrawer() {
    if (!window.__whatswebPhone) {
      clearProfileFit();
      return;
    }
    var pane = document.querySelector("[data-testid='profile-drawer']");
    if (!pane) {
      clearProfileFit();
      return;
    }
    var limit = pane.clientWidth || window.innerWidth;
    if (limit < 40) limit = window.innerWidth;
    var nodes = pane.querySelectorAll("div, header, section, form");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.dataset.whatswebProfileFit) continue;
      var style = window.getComputedStyle(el);
      var min = parseFloat(style.minWidth) || 0;
      var specified = parseFloat(style.width) || 0;
      var pad = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
      var box = el.getBoundingClientRect();
      var wide = specified >= 380 || box.width >= 380 || box.right > window.innerWidth + 2;
      if (min < 400 && pad < 80 && !wide) continue;
      if (box.width < 80 && box.height < 80) continue;
      el.dataset.whatswebProfileFit = "1";
      if (min >= 400 || wide) {
        el.style.setProperty("min-width", "0", "important");
        el.style.setProperty("max-width", "100%", "important");
      }
      if (specified >= 380) el.style.setProperty("width", "100%", "important");
      if (pad >= 80) {
        el.style.setProperty("padding-left", "16px", "important");
        el.style.setProperty("padding-right", "16px", "important");
      }
    }
    var edits = pane.querySelectorAll("button, [role='button']");
    for (var e = 0; e < edits.length; e++) {
      var label = ((edits[e].innerText || "") + "").replace(/\s+/g, " ").trim();
      if (label !== "Edit") continue;
      var row = edits[e].parentElement;
      if (!row || window.getComputedStyle(row).display !== "flex") continue;
      row.style.setProperty("flex-wrap", "wrap", "important");
      row.style.setProperty("align-items", "center", "important");
      row.style.setProperty("gap", "8px", "important");
      var chip = edits[e].previousElementSibling;
      if (!chip) continue;
      chip.style.setProperty("min-width", "0", "important");
      chip.style.setProperty("max-width", "calc(100% - 88px)", "important");
      chip.style.setProperty("flex", "1 1 auto", "important");
    }
  }

  function placeMidDrawerRoom() {
    var marked = document.querySelectorAll("[data-whatsweb-mid-shift]");
    for (var i = 0; i < marked.length; i++) {
      clearShift(marked[i]);
      delete marked[i].dataset.whatswebMidShift;
    }
    if (!window.__whatswebPhone || !window.__whatswebQuiet) return;
    var mid = document.querySelector("[data-testid='drawer-middle'][data-whatsweb-drawer='1']");
    if (!mid) return;
    var buttons = mid.querySelectorAll("button, [role='button']");
    var edge = null;
    var edgeRight = -1;
    var row = null;
    for (var b = 0; b < buttons.length; b++) {
      var rect = buttons[b].getBoundingClientRect();
      if (rect.width < 8 || rect.top > 72 || rect.bottom < 0) continue;
      if (rect.right > edgeRight) {
        edge = buttons[b];
        edgeRight = rect.right;
      }
      var candidate = buttons[b].parentElement;
      while (candidate && candidate !== mid && candidate !== document.body) {
        var parentRect = candidate.getBoundingClientRect();
        if (parentRect.width > 200 && parentRect.height > 0 && parentRect.height < 96 && parentRect.top < 80) break;
        candidate = candidate.parentElement;
      }
      if (candidate && candidate !== mid && candidate !== document.body) row = candidate;
    }
    if (row) row.dataset.whatswebQuietRoom = "1";
    if (!edge) return;
    var target = window.innerWidth - 56;
    var shift = target - edge.getBoundingClientRect().right;
    edge.dataset.whatswebMidShift = "1";
    if (Math.abs(shift) < 0.5) return;
    setShift(edge, readTranslateX(edge) + shift);
  }

  function fitDialogs() {
    var previous = document.querySelectorAll("[data-whatsweb-dialog]");
    for (var i = 0; i < previous.length; i++) {
      previous[i].style.top = "";
      delete previous[i].dataset.whatswebDialog;
    }
    if (!window.__whatswebPhone) {
      delete document.documentElement.dataset.whatswebAdvertise;
      return;
    }
    var exportModal = document.querySelector("[data-testid='export-chat-modal']");
    if (exportModal) {
      exportModal.dataset.whatswebDialog = "1";
      var exportBox = exportModal.getBoundingClientRect();
      var exportTop = exportBox.top;
      if (exportTop < 12) exportTop = 12;
      var exportLimit = window.innerHeight - 12;
      if (exportTop + Math.min(exportBox.height, exportLimit - 12) > exportLimit) {
        exportTop = Math.max(12, exportLimit - Math.min(exportBox.height, exportLimit - 12));
      }
      exportModal.style.top = exportTop + "px";
    }
    var advertiseModal = document.querySelector("[data-testid='advertise-modal']");
    if (advertiseModal) {
      document.documentElement.dataset.whatswebAdvertise = "1";
      advertiseModal.dataset.whatswebDialog = "1";
      var advertiseBox = advertiseModal.getBoundingClientRect();
      var advertiseTop = advertiseBox.top;
      if (advertiseTop < 12) advertiseTop = 12;
      var advertiseLimit = window.innerHeight - 12;
      if (advertiseTop + Math.min(advertiseBox.height, advertiseLimit - 12) > advertiseLimit) {
        advertiseTop = Math.max(12, advertiseLimit - Math.min(advertiseBox.height, advertiseLimit - 12));
      }
      advertiseModal.style.top = advertiseTop + "px";
    } else {
      delete document.documentElement.dataset.whatswebAdvertise;
    }
    var roots = document.querySelectorAll("[role='dialog'], [data-testid='popup'], [data-testid='confirm-popup']");
    for (var r = 0; r < roots.length; r++) {
      var nodes = roots[r].querySelectorAll("div, section");
      var card = null;
      var cardWidth = Infinity;
      for (var n = 0; n < nodes.length; n++) {
        if (nodes[n].closest && nodes[n].closest("[data-testid='export-chat-modal'], [data-testid='advertise-modal']")) continue;
        var box = nodes[n].getBoundingClientRect();
        if (box.height < 100 || box.height > window.innerHeight * 0.92) continue;
        if (box.width < window.innerWidth * 0.45) continue;
        var overflows = box.left < -2 || box.right > window.innerWidth + 2 || box.width > window.innerWidth - 8;
        if (!overflows) continue;
        if (box.width < cardWidth) {
          card = nodes[n];
          cardWidth = box.width;
        }
      }
      if (!card) continue;
      var place = card.getBoundingClientRect();
      card.dataset.whatswebDialog = "1";
      var top = place.top;
      if (top < 12) top = 12;
      var limit = window.innerHeight - 12;
      if (top + Math.min(place.height, limit - 12) > limit) top = Math.max(12, limit - Math.min(place.height, limit - 12));
      card.style.top = top + "px";
    }
  }

  function buttonVisible(button) {
    if (!button || (button.closest && button.closest("#whatsweb-tabbar"))) return null;
    var rect = button.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8 || rect.bottom < 0 || rect.top > window.innerHeight) return null;
    return rect;
  }

  function isEndCall(button) {
    var icon = iconName(button);
    var label = (button.getAttribute("aria-label") || "").toLowerCase();
    if (icon.indexOf("call-end") !== -1 || icon.indexOf("end-call") !== -1 || icon.indexOf("hangup") !== -1 || icon.indexOf("phone-down") !== -1) return true;
    if (label.indexOf("hang up") !== -1 || label.indexOf("end call") !== -1) return true;
    return false;
  }

  function isCallMic(button) {
    var icon = iconName(button);
    var label = (button.getAttribute("aria-label") || "").toLowerCase();
    var mic = icon.indexOf("mic") !== -1 || label.indexOf("mute") !== -1 || label.indexOf("microphone") !== -1;
    if (!mic || !button.parentElement) return false;
    return !!button.parentElement.querySelector("[aria-haspopup]");
  }

  function iconAttr(button) {
    if (!button || !button.querySelector) return "";
    var icon = button.querySelector("[data-icon]");
    var name = icon && icon.getAttribute("data-icon");
    return name ? name.toLowerCase() : "";
  }

  function besideComposer(button) {
    var node = button && button.parentElement;
    var guard = 0;
    while (node && guard < 4) {
      var box = node.querySelector("[contenteditable='true'], textarea, [role='textbox']");
      if (box) {
        var rect = box.getBoundingClientRect();
        if (rect.width > 8 && rect.height > 8) return true;
      }
      node = node.parentElement;
      guard++;
    }
    return false;
  }

  // Mute icons stay the same in every language. The voice-note button uses the
  // same mic icon, and it sits beside the message box.
  function isMuteButton(button) {
    var icon = iconAttr(button);
    if (!icon || icon.indexOf("ptt") !== -1) return false;
    if (icon.indexOf("mic") === -1 && icon.indexOf("mute") === -1) return false;
    return !besideComposer(button);
  }

  function livePreview(el) {
    if (!el || el.getAttribute("data-whatsweb-camera")) return false;
    var stream = el.srcObject;
    if (!stream || !stream.getVideoTracks || !stream.getVideoTracks().length) return false;
    var track = stream.getVideoTracks()[0];
    if (!track || track.readyState === "ended") return false;
    var box = el.getBoundingClientRect();
    if (box.width < window.innerWidth * 0.5 || box.height < 64) return false;
    if (box.bottom < 0 || box.top > window.innerHeight) return false;
    return true;
  }

  function wideCallPicture(el) {
    if (livePreview(el)) return true;
    if (!el || el.getAttribute("data-whatsweb-camera")) return false;
    var box = el.getBoundingClientRect();
    if (box.width < window.innerWidth * 0.62 || box.height < 48) return false;
    if (box.width > window.innerWidth * 0.7 && box.height > window.innerHeight * 0.4) return true;
    return box.width > box.height && box.top < window.innerHeight * 0.35 && box.height > window.innerHeight * 0.16;
  }

  function callOnScreen() {
    var held = document.querySelector("[data-whatsweb-stand='1']");
    if (held) {
      var heldBox = held.getBoundingClientRect();
      if (heldBox.width > 40 && heldBox.height > 40) return true;
    }
    var pictures = document.querySelectorAll("video");
    for (var i = 0; i < pictures.length; i++) {
      if (wideCallPicture(pictures[i])) return true;
    }
    var buttons = document.querySelectorAll("button, [role='button']");
    for (var b = 0; b < buttons.length; b++) {
      var button = buttons[b];
      var rect = buttonVisible(button);
      if (!rect) continue;
      if (isEndCall(button) || isCallMic(button)) return true;
      if (rect.top >= window.innerHeight * 0.45 && isMuteButton(button)) return true;
    }
    return false;
  }

  function clearStand(el) {
    if (!el || el.dataset.whatswebStand !== "1") return;
    el.style.width = "";
    el.style.height = "";
    el.style.maxHeight = "";
    el.style.objectFit = "";
    delete el.dataset.whatswebStand;
  }

  function clearStandAll() {
    var marked = document.querySelectorAll("[data-whatsweb-stand='1']");
    for (var i = 0; i < marked.length; i++) clearStand(marked[i]);
  }

  function standCallVideo() {
    var call = document.documentElement.dataset.whatswebCall === "1";
    var portraitWindow = window.innerHeight > window.innerWidth;
    if (!call || !portraitWindow) {
      clearStandAll();
      return;
    }
    var pictures = document.querySelectorAll("video");
    var chosen = null;
    var chosenArea = 0;
    for (var i = 0; i < pictures.length; i++) {
      var picture = pictures[i];
      if (!wideCallPicture(picture)) continue;
      var box = picture.getBoundingClientRect();
      var area = box.width * box.height;
      if (area > chosenArea) {
        chosen = picture;
        chosenArea = area;
      }
    }
    clearStandAll();
    if (!chosen) return;
    chosen.dataset.whatswebStand = "1";
    var node = chosen.parentElement;
    var guard = 0;
    while (node && node !== document.body && node !== document.documentElement && guard < 4) {
      var rect = node.getBoundingClientRect();
      if (rect.width < window.innerWidth * 0.5) break;
      node.dataset.whatswebStand = "1";
      node = node.parentElement;
      guard++;
    }
  }

  function emulatorPreview() {
    if (document.documentElement.dataset.whatswebCameraFlip === "0") return true;
    try { return window.top.sessionStorage.getItem("whatswebCameraFlip") === "0"; } catch (error) {}
    return false;
  }

  // The phone self-view is mirrored on purpose. The emulator camera is not a
  // front camera, so that same mirror turns the picture over. Undo it there.
  function straightenEmulatorPreview() {
    var emulator = emulatorPreview();
    var videos = document.querySelectorAll("video");
    for (var i = 0; i < videos.length; i++) {
      var video = videos[i];
      if (!emulator) {
        if (video.dataset.whatswebUnmirror === "1") {
          video.style.removeProperty("transform");
          delete video.dataset.whatswebUnmirror;
        }
        continue;
      }
      var transform = window.getComputedStyle(video).transform;
      var match = transform && transform !== "none" && /matrix\(([^)]+)\)/.exec(transform);
      if (!match) continue;
      var parts = match[1].split(",");
      if (parseFloat(parts[0]) < -0.5 || parseFloat(parts[3]) < -0.5) {
        video.style.setProperty("transform", "none", "important");
        video.dataset.whatswebUnmirror = "1";
      }
    }
  }

  function placeCallChrome() {
    var active = callOnScreen();
    if (active) document.documentElement.dataset.whatswebCall = "1";
    else delete document.documentElement.dataset.whatswebCall;
    standCallVideo();
    straightenEmulatorPreview();
    if (window.__whatswebSetDomCall) window.__whatswebSetDomCall(active);
  }

  var hadConversation = false;

  function introPanelVisible() {
    var intro = document.querySelector("[data-testid='intro-panel']");
    if (!intro) return false;
    var box = intro.getBoundingClientRect();
    return box.width > 20 && box.height > 20;
  }

  function syncClosedChat() {
    var header = document.querySelector("[data-testid='conversation-header']");
    if (header) {
      hadConversation = true;
      return false;
    }
    if (!window.__whatswebPhone) return false;
    if (document.documentElement.dataset.pane !== "chat") return false;
    if (document.documentElement.dataset.opening) return false;
    if (!hadConversation || !introPanelVisible()) return false;
    hadConversation = false;
    delete document.documentElement.dataset.opening;
    document.documentElement.dataset.pane = "list";
    layoutPanes();
    followPage();
    window.dispatchEvent(new Event("resize"));
    reportPane();
    return true;
  }

  function followClosedChat() {
    window.__whatswebCloseUntil = performance.now() + 1200;
    if (window.__whatswebCloseFollow) return;
    window.__whatswebCloseFollow = true;
    function tick() {
      syncClosedChat();
      if (performance.now() < window.__whatswebCloseUntil) window.requestAnimationFrame(tick);
      else window.__whatswebCloseFollow = false;
    }
    window.requestAnimationFrame(tick);
  }

  function watchClosedChat() {
    var observer = window.__whatswebClosedChatObserver;
    if (!observer) {
      observer = new MutationObserver(function () {
        if (!window.__whatswebPhone) return;
        syncClosedChat();
      });
      window.__whatswebClosedChatObserver = observer;
    }
    var chat = document.querySelector("[data-whatsweb-role='chat']") || document.getElementById("main");
    if (!chat || chat === window.__whatswebClosedChatNode) return;
    observer.disconnect();
    window.__whatswebClosedChatNode = chat;
    observer.observe(chat, { childList: true, subtree: true });
    if (chat.parentElement) observer.observe(chat.parentElement, { childList: true });
  }

  function statusComposerNode() {
    return document.querySelector("[aria-label='Close status posting view']")
      || document.querySelector("[data-testid='rich-text-input-body']");
  }

  function statusEmptyDrawer() {
    var empty = document.querySelector("[data-testid='empty-state-drawer']");
    if (!empty) return null;
    var box = empty.getBoundingClientRect();
    if (box.width < 40 || box.height < 40) return null;
    return empty;
  }

  function clearStatusLift() {
    var lifted = document.querySelectorAll("[data-whatsweb-status-lift]");
    for (var i = 0; i < lifted.length; i++) {
      lifted[i].style.removeProperty("z-index");
      delete lifted[i].dataset.whatswebStatusLift;
    }
  }

  // Status posting opens in WhatsApp's media layer at z-index 600. The filled
  // mid drawer that holds Share statuses sits at 1100, so the composer opens
  // underneath and the tap looks like it did nothing.
  function liftStatusComposer() {
    var start = statusComposerNode();
    if (!start) {
      clearStatusLift();
      delete document.documentElement.dataset.whatswebStatusComposer;
      return;
    }
    document.documentElement.dataset.whatswebStatusComposer = "1";
    var keep = [];
    var node = start;
    while (node && node !== document.body && node !== document.documentElement) {
      var z = parseInt(window.getComputedStyle(node).zIndex, 10);
      if (z > 0 && z < 1200) {
        node.dataset.whatswebStatusLift = "1";
        keep.push(node);
      }
      node = node.parentElement;
    }
    var lifted = document.querySelectorAll("[data-whatsweb-status-lift]");
    for (var i = 0; i < lifted.length; i++) {
      if (keep.indexOf(lifted[i]) !== -1) continue;
      lifted[i].style.removeProperty("z-index");
      delete lifted[i].dataset.whatswebStatusLift;
    }
  }

  function closeStatusComposer() {
    var close = document.querySelector("[aria-label='Close status posting view']");
    if (!close) return false;
    close.click();
    return true;
  }

  function closeMidDrawer() {
    try {
      if (typeof require !== "function") return false;
      var mod = require("WAWebDrawerManager");
      var mgr = mod && (mod.DrawerManager || (mod.default && mod.default.DrawerManager) || mod.default || mod);
      if (!mgr || typeof mgr.closeDrawerMid !== "function") return false;
      mgr.closeDrawerMid();
      return true;
    } catch (error) {
      return false;
    }
  }

  function closeStatusEmpty() {
    if (!statusEmptyDrawer() || statusComposerNode()) return false;
    return closeMidDrawer();
  }

  function ensureStatusBack() {
    var button = document.getElementById("whatsweb-status-back");
    if (button) return button;
    var host = document.getElementById("app") || document.body;
    if (!host) return null;
    button = document.createElement("button");
    button.id = "whatsweb-status-back";
    button.type = "button";
    button.setAttribute("aria-label", "Back");
    button.innerHTML = "<svg width='24' height='24' viewBox='0 0 24 24' aria-hidden='true'><path fill='currentColor' d='M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z'/></svg>";
    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (window.whatswebBack) window.whatswebBack();
    });
    host.appendChild(button);
    return button;
  }

  function placeStatusBack() {
    var show = !!(window.__whatswebPhone && statusEmptyDrawer() && !statusComposerNode());
    if (show) document.documentElement.dataset.whatswebStatusEmpty = "1";
    else delete document.documentElement.dataset.whatswebStatusEmpty;
    if (!window.__whatswebPhone) {
      var existing = document.getElementById("whatsweb-status-back");
      if (existing) existing.remove();
      return;
    }
    if (show) ensureStatusBack();
  }

  function clearStatusComposerChrome() {
    var nodes = document.querySelectorAll("[data-whatsweb-status-chrome]");
    for (var i = 0; i < nodes.length; i++) {
      clearShift(nodes[i]);
      delete nodes[i].dataset.whatswebStatusChrome;
    }
  }

  // The text-status header parks Palette against the right edge, under the
  // app settings gear. Shift that cluster left until it clears the gear.
  function placeStatusComposerChrome() {
    var close = document.querySelector("[aria-label='Close status posting view']");
    if (!window.__whatswebPhone || !close) {
      clearStatusComposerChrome();
      reportComposer(false);
      return;
    }
    reportComposer(true);
    var buttons = [];
    var found = document.querySelectorAll("button, [role='button']");
    var rightmost = 0;
    for (var i = 0; i < found.length; i++) {
      if (found[i] === close || close.contains(found[i]) || found[i].contains(close)) continue;
      if (found[i].closest && found[i].closest("#whatsweb-tabbar, #whatsweb-status-back")) continue;
      var rect = found[i].getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8 || rect.top > 80 || rect.bottom < 0) continue;
      if (rect.left < window.innerWidth * 0.35) continue;
      buttons.push(found[i]);
      if (rect.right > rightmost) rightmost = rect.right;
    }
    if (!buttons.length) {
      clearStatusComposerChrome();
      return;
    }
    var marked = document.querySelectorAll("[data-whatsweb-status-chrome]");
    for (var m = 0; m < marked.length; m++) {
      if (buttons.indexOf(marked[m]) !== -1) continue;
      clearShift(marked[m]);
      delete marked[m].dataset.whatswebStatusChrome;
    }
    var target = window.innerWidth - 56;
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].dataset.whatswebStatusChrome = "1";
      var shift = target - rightmost;
      if (Math.abs(shift) < 0.5) continue;
      setShift(buttons[b], readTranslateX(buttons[b]) + shift);
    }
  }

  function apply() {
    liftStatusComposer();
    placeStatusBack();
    placeStatusComposerChrome();
    fitDialogs();
    placeCallChrome();
    hideDownloadBanner();
    placeQuietRoom();
    placeStatusHeader();
    placeEdgeHeaders();
    hideNavTips();
    hideChatCalls();
    placeBackRoom();
    syncClosedChat();
    var found = companionPanes();
    if (!found) {
      if (document.getElementById("pane-side")) {
        reportSession();
        reportCover(false);
        reportComposer(false);
        return;
      }
      clearBottomNav();
      clearMarks();
      delete document.documentElement.dataset.whatsweb;
      document.documentElement.dataset.whatswebLogin = "1";
      fitLogin();
      fitLoginWidth();
      alignLoginTop();
      fitLoginCard(window.__whatswebLoginEl);
      fitLoginFooter();
      reportSession();
      reportPane();
      reportCover(false);
      reportComposer(false);
      return;
    }
    clearLoginFit();
    var marked = document.querySelector("[data-whatsweb-role='list']");
    if (marked !== found.list || !document.querySelector("[data-whatsweb-role='chat']")) {
      clearMarks();
      mark(found);
    } else {
      layoutPanes();
    }
    reportSession();
    if (window.__whatswebPhone) {
      fitOverlay();
      fitProfileDrawer();
      placeMidDrawerRoom();
      watchPage();
      watchStatusComposer();
      watchClosedChat();
    } else clearOverlay();
    if (!window.__whatswebPhone) {
      reportCover(false);
      reportComposer(false);
    }
  }

  function revealChat() {
    document.documentElement.dataset.opening = "1";
    var chat = document.querySelector("[data-whatsweb-role='chat']");
    var list = document.querySelector("[data-whatsweb-role='list']");
    if (chat && chat !== list) chat.style.display = "";
  }

  function openChat() {
    delete document.documentElement.dataset.opening;
    document.documentElement.dataset.pane = "chat";
    layoutPanes();
    window.dispatchEvent(new Event("resize"));
    reportPane();
  }

  document.addEventListener("pointerup", function (event) {
    if (!window.__whatswebPhone) return;
    var target = event.target;
    var button = target && target.closest && target.closest("#whatsweb-tabbar button, #whatsweb-tabbar [role='button']");
    if (button) {
      releaseHover(button);
      followPage();
    }
    window.setTimeout(hideNavTips, 0);
  }, true);

  document.addEventListener("pointerdown", function (event) {
    if (!window.__whatswebPhone) return;
    var target = event.target;
    if (!target || !target.closest) return;
    var list = document.querySelector("[data-whatsweb-role='list']");
    var item = target.closest("[role='listitem'], [role='row'], [role='gridcell']");
    if (list && item && list.contains(item)) revealChat();
  }, true);

  document.addEventListener("click", function (event) {
    if (!window.__whatswebPhone) return;
    if (personInChat(event.target) && !visibleDrawer("drawer-right")) armPersonInfo();
    followClosedChat();
    window.setTimeout(function () {
      if (!window.__whatswebPhone) return;
      syncClosedChat();
      fitOverlay();
      fitDialogs();
    }, 300);
    var target = event.target;
    if (!target || !target.closest) return;
    var list = document.querySelector("[data-whatsweb-role='list']");
    var chat = document.querySelector("[data-whatsweb-role='chat']");
    var item = target.closest("[role='listitem'], [role='row'], [role='gridcell']");
    if (list && item && list.contains(item)) {
      window.setTimeout(openChat, 60);
      return;
    }
    if (document.documentElement.dataset.opening) delete document.documentElement.dataset.opening;
    var button = target.closest("button, [role='button']");
    if (chat && button && chat.contains(button)) {
      if (controlKind(button) === "back" && window.whatswebBack) window.whatswebBack();
    }
  }, true);

  window.whatswebSetHideAi = function (hide) {
    window.__whatswebHideAi = !!hide;
    apply();
  };

  window.whatswebSetQuiet = function (quiet) {
    window.__whatswebQuiet = !!quiet;
    placeQuietRoom();
  };

  window.whatswebSetPhone = function (phone) {
    window.__whatswebPhone = !!phone;
    if (!phone) {
      document.documentElement.dataset.pane = "both";
    } else if (!document.documentElement.dataset.pane || document.documentElement.dataset.pane === "both") {
      document.documentElement.dataset.pane = "list";
    }
    apply();
  };

  window.whatswebBack = function () {
    if (!window.__whatswebPhone) return false;
    delete document.documentElement.dataset.opening;
    if (closeAdvertiseModal()) return true;
    if (closeStatusComposer()) return true;
    if (closeStatusEmpty()) return true;
    if (closeInfoDrawer()) return true;
    if (document.documentElement.dataset.pane === "chat") {
      document.documentElement.dataset.pane = "list";
      placeCallChrome();
      layoutPanes();
      followPage();
      window.dispatchEvent(new Event("resize"));
      reportPane();
      return true;
    }
    reportPane();
    return false;
  };

  apply();
  [300, 800, 1600].forEach(function (ms) { window.setTimeout(apply, ms); });
  window.setInterval(apply, 1500);
  return true;
})();
