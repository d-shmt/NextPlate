class EssensplanerPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._meals = {};
    this._startDate = this._addDays(this._getToday(), -1);
    this._dragData = null;
    this._historyOpen = false;
    this._statsOpen = false;
    this._selectedPerson = "";
    this._pendingExtra = null;
    this._rendered = false;
  }

  set hass(hass) {
    const firstSet = !this._hass;
    this._hass = hass;
    if (firstSet) {
      this._renderShell();
      this._loadMeals();
      this._subscribeUpdates();
    }
    this._updateTheme();
  }

  _updateTheme() {
    if (!this.shadowRoot) return;
    const isDark = this._hass?.themes?.darkMode ?? window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (isDark) {
      this.shadowRoot.host.setAttribute('dark', '');
      this.shadowRoot.host.removeAttribute('light');
    } else {
      this.shadowRoot.host.setAttribute('light', '');
      this.shadowRoot.host.removeAttribute('dark');
    }
  }

  disconnectedCallback() {
    if (this._unsubEvents) {
      this._unsubEvents();
      this._unsubEvents = null;
    }
  }

  async _subscribeUpdates() {
    if (!this._hass?.connection || this._unsubEvents) return;
    try {
      this._unsubEvents = await this._hass.connection.subscribeEvents(
        () => this._loadMeals(),
        "nextplate_updated"
      );
    } catch (err) {
      console.error("Essensplaner: Fehler bei Live-Sync", err);
    }
  }

  _getToday() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  _formatIso(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  _formatDisplay(d) {
    return d.toLocaleDateString("de-DE", {
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
    });
  }

  _addDays(d, days) {
    const next = new Date(d);
    next.setDate(next.getDate() + days);
    return next;
  }

  _getMondayOfWeek(d) {
    const date = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const day = date.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    date.setDate(date.getDate() + diff);
    return date;
  }

  _getIsoWeek(d) {
    const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dayNum = date.getUTCDay() || 7;
    date.setUTCDate(date.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
    return Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
  }

  async _loadMeals() {
    if (!this._hass) return;
    try {
      const res = await this._hass.callWS({ type: "nextplate/get_meals" });
      this._meals = res?.meals || {};
      this._syncHistoryFromMeals();
      this._renderSuggestions();
      this._renderDays();
      if (this._statsOpen) {
        this._renderStats();
      }
    } catch (err) {
      console.error("Essensplaner: Fehler beim Laden", err);
    }
  }

  _getPersons() {
    if (!this._hass?.states) return [];
    const palette = ["#41BDF5", "#FF9800", "#4CAF50", "#E91E63", "#9C27B0", "#00BCD4"];
    return Object.entries(this._hass.states)
      .filter(([entityId]) => entityId.startsWith("person."))
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([entityId, stateObj], idx) => {
        const name = stateObj.attributes?.friendly_name || entityId.replace("person.", "");
        return {
          id: entityId,
          name,
          initial: name.trim().charAt(0).toUpperCase() || "?",
          color: palette[idx % palette.length],
          picture: stateObj.attributes?.entity_picture || null,
        };
      });
  }

  _createPersonBadge(p) {
    const b = document.createElement("span");
    b.className = "person-badge";
    b.style.background = p.color;
    b.title = p.name;
    if (p.picture) {
      const img = document.createElement("img");
      img.src = p.picture;
      img.alt = p.name;
      b.appendChild(img);
    } else {
      b.textContent = p.initial;
    }
    return b;
  }

  _addPersonControl(target, assignedPersons, opts) {
    const persons = this._getPersons();
    if (persons.length === 0) return () => {};
    const anchor = opts.anchor;
    const host = opts.host || target;
    const onSelect = opts.onSelect;
    const added = [];
    const cleanup = () => {
      anchor.querySelectorAll(".person-popover").forEach((el) => el.remove());
      added.forEach((node) => node.remove());
    };
    const openPopover = (e) => {
      e.stopPropagation();
      const existing = anchor.querySelector(".person-popover");
      if (existing) {
        existing.remove();
        if (opts.onClosed) opts.onClosed();
        return;
      }
      this.shadowRoot.querySelectorAll(".person-popover").forEach((el) => el.remove());

      const pop = document.createElement("div");
      pop.className = "person-popover";

      const allBtn = document.createElement("button");
      allBtn.className = `person-option${assignedPersons.length === 0 ? " selected" : ""}`;
      allBtn.textContent = "Keine Person (Haushalt)";
      allBtn.addEventListener("mousedown", (e) => e.preventDefault());
      allBtn.addEventListener("click", () => {
        pop.remove();
        onSelect([]);
      });
      pop.appendChild(allBtn);

      for (const p of persons) {
        const isSel = assignedPersons.includes(p.id);
        const opt = document.createElement("button");
        opt.className = `person-option${isSel ? " selected" : ""}`;
        opt.appendChild(this._createPersonBadge(p));
        const nameSpan = document.createElement("span");
        nameSpan.textContent = p.name;
        opt.appendChild(nameSpan);
        opt.addEventListener("mousedown", (e) => e.preventDefault());
        opt.addEventListener("click", () => {
          const next = isSel
            ? assignedPersons.filter((x) => x !== p.id)
            : [...assignedPersons, p.id];
          pop.remove();
          onSelect(next);
        });
        pop.appendChild(opt);
      }

      anchor.appendChild(pop);
      const closePop = (ev) => {
        if (!anchor.contains(ev.target)) {
          pop.remove();
          this.shadowRoot.removeEventListener("click", closePop);
          if (opts.onClosed) opts.onClosed();
        }
      };
      setTimeout(() => this.shadowRoot.addEventListener("click", closePop), 0);
    };

    let control = null;
    if (assignedPersons.length > 0) {
      const badges = document.createElement("span");
      badges.className = "person-badges";
      badges.style.cursor = "pointer";
      badges.title = "Person(en) ändern";
      for (const pid of assignedPersons) {
        const p = persons.find((x) => x.id === pid);
        if (!p) continue;
        badges.appendChild(this._createPersonBadge(p));
      }
      if (badges.childElementCount > 0) control = badges;
    }
    if (!control) {
      control = document.createElement("button");
      control.className = "person-btn add-person";
      control.title = "Person zuordnen";
      control.setAttribute("aria-label", "Person zuordnen");
      control.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
    }
    control.addEventListener("mousedown", (e) => e.preventDefault());
    control.addEventListener("click", openPopover);
    host.appendChild(control);
    added.push(control);
    return cleanup;
  }

  _bindPersonControlToEdit(wrapper, target, assignedPersons, opts) {
    let cleanup = null;
    const hideIfIdle = () => {
      setTimeout(() => {
        if (wrapper.querySelector(".person-popover")) return;
        const active = this.shadowRoot.activeElement;
        if (active && wrapper.contains(active)) return;
        if (cleanup) {
          cleanup();
          cleanup = null;
        }
      }, 120);
    };
    const show = () => {
      if (cleanup) return;
      cleanup = this._addPersonControl(target, assignedPersons, {
        ...opts,
        onClosed: hideIfIdle,
      });
    };
    target.addEventListener("focusin", show);
    target.addEventListener("focusout", hideIfIdle);
  }

  _renderPersonFilter() {
    const sel = this.shadowRoot?.getElementById("person-filter");
    if (!sel) return;
    const persons = this._getPersons();
    const current = this._selectedPerson;
    sel.innerHTML = `<option value="">Alle</option>`;
    for (const p of persons) {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.name;
      sel.appendChild(opt);
    }
    sel.value = persons.some((p) => p.id === current) ? current : "";
    sel.style.display = persons.length ? "" : "none";
  }

  async _setSlotPersons(dateStr, slot, persons) {
    if (!this._hass) return;
    await this._hass.callWS({
      type: "nextplate/set_persons",
      date: dateStr,
      slot,
      persons,
    });
    await this._loadMeals();
    if (persons.length > 0) {
      const extras = this._meals[dateStr]?.[`${slot}_extra`] || [];
      const used = new Set([...persons, ...extras.flatMap((x) => x.persons || [])]);
      const remaining = this._getPersons().map((p) => p.id).filter((id) => !used.has(id));
      if (remaining.length > 0) {
        this._pendingExtra = { dateStr, slot, persons: remaining };
        this._renderDays();
      }
    }
  }

  async _setExtraMeals(dateStr, slot, extras) {
    if (!this._hass) return;
    await this._hass.callWS({
      type: "nextplate/set_extra_meals",
      date: dateStr,
      slot,
      extras,
    });
    await this._loadMeals();
  }

  _getHistory() {
    try {
      const raw = localStorage.getItem("nextplate_meal_history");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  _saveHistory(list) {
    try {
      localStorage.setItem("nextplate_meal_history", JSON.stringify(list.slice(0, 60)));
    } catch {
      // ignore storage errors
    }
    this._renderSuggestions();
    if (this._historyOpen) {
      this._renderHistoryList();
    }
  }

  _addToHistory(meal) {
    const trimmed = (meal || "").trim();
    if (!trimmed) return;
    const list = this._getHistory().filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
    list.unshift(trimmed);
    this._saveHistory(list);
  }

  _removeFromHistory(meal) {
    const list = this._getHistory().filter((item) => item !== meal);
    this._saveHistory(list);
  }

  _renameInHistory(oldMeal, newMeal) {
    const trimmed = (newMeal || "").trim();
    if (!trimmed || trimmed === oldMeal) {
      if (this._historyOpen) this._renderHistoryList();
      return;
    }
    const list = this._getHistory()
      .map((item) => (item === oldMeal ? trimmed : item))
      .filter((item, idx, arr) => arr.findIndex((x) => x.toLowerCase() === item.toLowerCase()) === idx);
    this._saveHistory(list);
  }

  _syncHistoryFromMeals() {
    const existing = this._getHistory();
    const lowerSet = new Set(existing.map((i) => i.toLowerCase()));
    let changed = false;
    for (const dayMeals of Object.values(this._meals)) {
      for (const slot of ["mittag", "abend"]) {
        const val = (dayMeals?.[slot] || "").trim();
        if (val && !lowerSet.has(val.toLowerCase())) {
          existing.push(val);
          lowerSet.add(val.toLowerCase());
          changed = true;
        }
      }
    }
    if (changed) {
      this._saveHistory(existing);
    }
  }

  _renderSuggestions() {
    const datalist = this.shadowRoot?.getElementById("meal-suggestions");
    if (!datalist) return;
    datalist.innerHTML = "";
    for (const meal of this._getHistory()) {
      const opt = document.createElement("option");
      opt.value = meal;
      datalist.appendChild(opt);
    }
  }

  async _saveMeal(dateStr, slot, meal) {
    if (!this._hass) return;
    const trimmed = meal.trim();
    if (!trimmed) {
      await this._deleteMeal(dateStr, slot);
      return;
    }
    this._addToHistory(trimmed);
    await this._hass.callService("nextplate", "set_meal", {
      date: dateStr,
      slot,
      meal: trimmed,
      carry_over: slot === "abend",
    });
    await this._loadMeals();
  }

  async _deleteMeal(dateStr, slot) {
    if (!this._hass) return;
    await this._hass.callService("nextplate", "delete_meal", {
      date: dateStr,
      slot,
      carry_over: false,
    });
    await this._loadMeals();
  }

  async _moveOrSwapMeal(srcDate, srcSlot, srcMeal, dstDate, dstSlot, dstMeal, extraIdx = undefined) {
    if (!this._hass) return;
    if (!srcDate || !srcSlot) {
      await this._saveMeal(dstDate, dstSlot, srcMeal);
      return;
    }
    if (srcDate === dstDate && srcSlot === dstSlot) return;

    if (extraIdx !== undefined) {
      const srcExtras = [...(this._meals[srcDate]?.[`${srcSlot}_extra`] || [])];
      srcExtras.splice(extraIdx, 1);
      await this._hass.callWS({
        type: "nextplate/set_extra_meals",
        date: srcDate,
        slot: srcSlot,
        extras: srcExtras,
      });
      await this._saveMeal(dstDate, dstSlot, srcMeal);
      return;
    }

    await this._hass.callService("nextplate", "set_meal", {
      date: dstDate,
      slot: dstSlot,
      meal: srcMeal,
      carry_over: dstSlot === "abend",
    });

    if (dstMeal && dstMeal.trim()) {
      await this._hass.callService("nextplate", "set_meal", {
        date: srcDate,
        slot: srcSlot,
        meal: dstMeal.trim(),
        carry_over: srcSlot === "abend",
      });
    } else {
      await this._hass.callService("nextplate", "delete_meal", {
        date: srcDate,
        slot: srcSlot,
        carry_over: false,
      });
    }

    await this._loadMeals();
  }

  _renderShell() {
    if (this._rendered) return;
    this._rendered = true;
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          min-height: 100vh;
          background: var(--primary-background-color, #111);
          color: var(--primary-text-color, #fff);
          font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
          box-sizing: border-box;
        }
        :host([light]) {
          background: var(--primary-background-color, #f4f6f8);
          color: var(--primary-text-color, #212121);
        }
        .toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: nowrap;
          gap: 12px;
          padding: 14px 20px;
          background: var(--app-header-background-color, var(--primary-color));
          color: var(--app-header-text-color, #fff);
        }
        .toolbar h1 {
          margin: 0;
          font-size: 20px;
          font-weight: 500;
          white-space: nowrap;
          min-width: 0;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(to right, #000 72%, transparent 100%);
          mask-image: linear-gradient(to right, #000 72%, transparent 100%);
        }
        .title-group {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          flex: 1 1 auto;
          overflow: hidden;
        }
        .kw-badge {
          font-size: 13px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.18);
          letter-spacing: 0.02em;
          white-space: nowrap;
          flex-shrink: 0;
        }
        :host([light]) .kw-badge {
          background: rgba(0, 0, 0, 0.1);
        }
        .nav {
          display: flex;
          gap: 6px;
          align-items: center;
          flex-shrink: 0;
        }
        .nav button {
          background: rgba(255, 255, 255, 0.16);
          color: inherit;
          border: none;
          border-radius: 6px;
          padding: 8px 10px;
          cursor: pointer;
          font-size: 14px;
          white-space: nowrap;
        }
        :host([light]) .nav button {
          background: rgba(0, 0, 0, 0.08);
        }
        .nav button:hover {
          background: rgba(255, 255, 255, 0.26);
        }
        :host([light]) .nav button:hover {
          background: rgba(0, 0, 0, 0.14);
        }
        @media (max-width: 600px) {
          .toolbar {
            padding: 10px 12px;
            gap: 8px;
          }
          .toolbar h1 {
            font-size: 17px;
          }
          .title-group {
            gap: 6px;
          }
          .kw-badge {
            font-size: 11px;
            padding: 2px 6px;
          }
          .nav {
            gap: 4px;
          }
          .nav button {
            padding: 6px 8px;
            font-size: 13px;
          }
        }
        .content {
          padding: 20px 24px;
          max-width: 1400px;
          margin: 0 auto;
        }
        .hint {
          margin-bottom: 16px;
          font-size: 13px;
          color: var(--secondary-text-color, #aaa);
        }
        :host([light]) .hint {
          color: var(--secondary-text-color, #666);
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 16px;
        }
        .card {
          background: var(--card-background-color, #1c1c1c);
          border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.15));
          border-radius: 12px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        :host([light]) .card {
          background: var(--card-background-color, #ffffff);
          border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.14));
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
        }
        .card.today {
          border-color: var(--primary-color, #03a9f4);
          box-shadow: 0 0 0 1px var(--primary-color, #03a9f4);
        }
        .day-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 600;
          font-size: 15px;
        }
        .today-badge {
          font-size: 11px;
          padding: 2px 8px;
          border-radius: 999px;
          background: var(--primary-color, #03a9f4);
          color: #fff;
        }
        .slot {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .slot-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 11px;
          font-weight: 500;
          color: var(--secondary-text-color, #aaa);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        :host([light]) .slot-label {
          color: var(--secondary-text-color, #666);
        }
        .carry-badge {
          font-size: 11px;
          text-transform: none;
          letter-spacing: normal;
          opacity: 0.85;
        }
        .input-row {
          display: flex;
          gap: 6px;
          align-items: center;
        }
        .input-row.extra {
          position: relative;
        }
        .input-row.extra::before {
          content: "";
          position: absolute;
          left: -7px;
          top: -2px;
          bottom: -2px;
          width: 2px;
          border-radius: 2px;
          background: var(--divider-color, rgba(255, 255, 255, 0.28));
        }
        :host([light]) .input-row.extra::before {
          background: var(--divider-color, rgba(0, 0, 0, 0.16));
        }
        .person-slot {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          flex-shrink: 0;
        }
        .person-slot:empty {
          display: none;
        }
        .add-meal-btn {
          background: transparent;
          border: none;
          color: var(--secondary-text-color, #aaa);
          cursor: pointer;
          font-size: 16px;
          line-height: 1;
          min-width: 24px;
          min-height: 24px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          border-radius: 4px;
          opacity: 0.55;
        }
        .add-meal-btn:hover,
        .add-meal-btn:focus-visible {
          opacity: 1;
          color: var(--primary-color, #03a9f4);
        }
        :host([light]) .add-meal-btn {
          color: var(--secondary-text-color, #666);
        }
        input[type="text"] {
          flex: 1;
          min-width: 0;
          padding: 6px 8px;
          border-radius: 8px;
          border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.2));
          background: var(--secondary-background-color, rgba(255, 255, 255, 0.06));
          color: var(--primary-text-color, #fff);
          font-size: 13px;
          outline: none;
        }
        :host([light]) input[type="text"] {
          border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.18));
          background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
          color: var(--primary-text-color, #212121);
        }
        input[type="text"]:focus {
          border-color: var(--primary-color, #03a9f4);
          box-shadow: 0 0 0 2px rgba(3, 169, 244, 0.15);
        }
        .clear-btn {
          background: transparent;
          border: none;
          color: var(--secondary-text-color, #aaa);
          cursor: pointer;
          font-size: 16px;
          line-height: 1;
          padding: 2px 4px;
          border-radius: 6px;
        }
        :host([light]) .clear-btn {
          color: var(--secondary-text-color, #666);
        }
        .clear-btn:hover {
          color: var(--error-color, #f44336);
          background: rgba(244, 67, 54, 0.12);
        }
        .slot.drag-over .input-row {
          outline: 2px dashed var(--primary-color, #03a9f4);
          outline-offset: 2px;
          border-radius: 8px;
          background: rgba(3, 169, 244, 0.08);
        }
        .meal-chip {
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 8px;
          border-radius: 8px;
          border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.2));
          background: var(--secondary-background-color, rgba(255, 255, 255, 0.08));
          color: var(--primary-text-color, #fff);
          font-size: 13px;
          cursor: grab;
          user-select: none;
          transition: opacity 0.15s ease, border-color 0.15s ease;
        }
        :host([light]) .meal-chip {
          border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.16));
          background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
          color: var(--primary-text-color, #212121);
        }
        .meal-chip:hover {
          border-color: var(--primary-color, #03a9f4);
        }
        .meal-chip.dragging {
          opacity: 0.45;
          cursor: grabbing;
        }
        .drag-handle {
          color: var(--secondary-text-color, #aaa);
          font-size: 14px;
          line-height: 1;
          letter-spacing: -1px;
          flex-shrink: 0;
        }
        :host([light]) .drag-handle {
          color: var(--secondary-text-color, #666);
        }
        .meal-text {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          cursor: text;
        }
        .history-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.4);
          z-index: 99;
          display: none;
        }
        .history-backdrop.open {
          display: block;
        }
        .history-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 380px;
          max-width: 90vw;
          height: 100vh;
          background: var(--card-background-color, #1c1c1c);
          border-left: 1px solid var(--divider-color, rgba(255, 255, 255, 0.15));
          box-shadow: -8px 0 24px rgba(0, 0, 0, 0.4);
          z-index: 100;
          display: none;
          flex-direction: column;
          padding: 16px;
          box-sizing: border-box;
          gap: 12px;
          transform: translateX(100%);
          transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        }
        :host([light]) .history-drawer {
          background: var(--card-background-color, #ffffff);
          border-left: 1px solid var(--divider-color, rgba(0, 0, 0, 0.14));
          box-shadow: -8px 0 24px rgba(0, 0, 0, 0.15);
        }
        .history-drawer.open {
          display: flex;
          transform: translateX(0);
        }
        @media (max-width: 600px) {
          .history-drawer {
            top: auto;
            bottom: 0;
            left: 0;
            right: 0;
            width: 100%;
            max-width: 100%;
            height: 80vh;
            max-height: 85vh;
            border-left: none;
            border-top: 1px solid var(--divider-color, rgba(255, 255, 255, 0.15));
            border-radius: 20px 20px 0 0;
            padding-bottom: max(24px, env(safe-area-inset-bottom));
            transform: translateY(100%);
          }
          :host([light]) .history-drawer {
            border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.14));
          }
          .history-drawer.open {
            transform: translateY(0);
          }
        }
        .history-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .history-header h2 {
          margin: 0;
          font-size: 18px;
          font-weight: 500;
        }
        #history-search {
          flex: 0 0 auto;
          width: 100%;
          box-sizing: border-box;
        }
        .icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 10px;
        }
        .history-list {
          flex: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .history-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .history-empty {
          color: var(--secondary-text-color, #aaa);
          font-size: 13px;
          text-align: center;
          margin-top: 24px;
        }
        :host([light]) .history-empty {
          color: var(--secondary-text-color, #666);
        }
        .icon-btn.active {
          background: rgba(255, 255, 255, 0.34);
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.45);
        }
        .stats-view {
          display: none;
          flex-direction: column;
          gap: 20px;
        }
        .stats-view.open {
          display: flex;
        }
        .stats-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        .stats-header h2 {
          margin: 0;
          font-size: 20px;
          font-weight: 500;
        }
        .stats-kpis {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 12px;
        }
        .kpi-card {
          background: var(--card-background-color, #1c1c1c);
          border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
          border-radius: 12px;
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .kpi-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--secondary-text-color, #aaa);
        }
        .kpi-value {
          font-size: 26px;
          font-weight: 600;
          color: var(--primary-color, #03a9f4);
          line-height: 1.15;
        }
        .kpi-sub {
          font-size: 12px;
          color: var(--secondary-text-color, #aaa);
        }
        .stats-sections {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 16px;
        }
        .stats-card {
          background: var(--card-background-color, #1c1c1c);
          border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
          border-radius: 12px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .stats-card h3 {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--secondary-text-color, #aaa);
        }
        .bar-row {
          display: grid;
          grid-template-columns: minmax(90px, 1.2fr) 2fr auto;
          align-items: center;
          gap: 10px;
          font-size: 13px;
        }
        .bar-label {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .bar-track {
          height: 10px;
          border-radius: 999px;
          background: var(--secondary-background-color, rgba(255, 255, 255, 0.08));
          overflow: hidden;
        }
        .bar-fill {
          height: 100%;
          border-radius: 999px;
          background: var(--primary-color, #03a9f4);
        }
        .bar-val {
          font-variant-numeric: tabular-nums;
          color: var(--secondary-text-color, #aaa);
          font-size: 12px;
          white-space: nowrap;
        }
        #person-filter {
          background: rgba(255, 255, 255, 0.16);
          color: inherit;
          border: none;
          border-radius: 6px;
          padding: 7px 10px;
          font-size: 13px;
          cursor: pointer;
          outline: none;
        }
        #person-filter option {
          color: #111;
          background: #fff;
        }
        .meal-chip.dimmed {
          opacity: 0.35;
        }
        .person-badges {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          flex-shrink: 0;
        }
        .person-badge {
          width: 20px;
          height: 20px;
          border-radius: 999px;
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .person-badge img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .person-btn {
          background: transparent;
          border: none;
          color: var(--secondary-text-color, #aaa);
          cursor: pointer;
          padding: 3px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .person-btn:hover {
          color: var(--primary-color, #03a9f4);
          background: rgba(3, 169, 244, 0.12);
        }
        .slot {
          position: relative;
        }
        .person-popover {
          position: absolute;
          right: 0;
          top: 100%;
          margin-top: 4px;
          z-index: 50;
          background: var(--card-background-color, #242424);
          border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.16));
          border-radius: 10px;
          padding: 6px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 150px;
        }
        .person-option {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 8px;
          border: none;
          background: transparent;
          color: inherit;
          font-size: 13px;
          border-radius: 6px;
          cursor: pointer;
          text-align: left;
        }
        .person-option:hover {
          background: rgba(3, 169, 244, 0.14);
        }
        .person-option.selected {
          font-weight: 600;
          color: var(--primary-color, #03a9f4);
        }
        .add-extra-btn {
          background: transparent;
          border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.2));
          color: var(--secondary-text-color, #aaa);
          cursor: pointer;
          font-size: 14px;
          line-height: 1;
          width: 20px;
          height: 20px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        }
        .add-extra-btn:hover {
          color: var(--primary-color, #03a9f4);
          border-color: var(--primary-color, #03a9f4);
        }
      </style>
      <div class="toolbar">
        <div class="title-group">
          <h1>NextPlate</h1>
          <span class="kw-badge" id="kw-badge"></span>
        </div>
        <div class="nav">
          <button id="prev-week" class="icon-btn" title="Vorherige Woche" aria-label="Vorherige Woche">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
            </svg>
          </button>
          <button id="today-btn">Heute</button>
          <button id="next-week" class="icon-btn" title="Nächste Woche" aria-label="Nächste Woche">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
            </svg>
          </button>
          <button id="history-btn" class="icon-btn" title="Zwischenspeicher" aria-label="Zwischenspeicher">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
            </svg>
          </button>
          <button id="stats-btn" class="icon-btn" title="Statistik" aria-label="Statistik">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M5 9.2h3V19H5V9.2zM10.6 5h2.8v14h-2.8V5zm5.6 8H19v6h-2.8v-6z"/>
            </svg>
          </button>
        </div>
      </div>
      <div class="content">
        <div class="grid" id="days-grid"></div>
        <div class="stats-view" id="stats-view"></div>
      </div>
      <datalist id="meal-suggestions"></datalist>
      <div class="history-backdrop" id="history-backdrop"></div>
      <div class="history-drawer" id="history-drawer">
        <div class="history-header">
          <h2>Zwischenspeicher</h2>
          <button class="clear-btn" id="history-close" title="Schließen">×</button>
        </div>
        <input type="text" id="history-search" placeholder="Gespeicherte Gerichte filtern…" />
        <div class="history-list" id="history-list"></div>
      </div>
    `;

    this.shadowRoot.getElementById("prev-week").addEventListener("click", () => {
      this._startDate = this._addDays(this._startDate, -7);
      this._renderDays();
    });
    this.shadowRoot.getElementById("today-btn").addEventListener("click", () => {
      this._startDate = this._addDays(this._getToday(), -1);
      this._renderDays();
    });
    this.shadowRoot.getElementById("next-week").addEventListener("click", () => {
      this._startDate = this._addDays(this._startDate, 7);
      this._renderDays();
    });
    this.shadowRoot.getElementById("history-btn").addEventListener("click", () => {
      this._historyOpen = !this._historyOpen;
      const drawer = this.shadowRoot.getElementById("history-drawer");
      const backdrop = this.shadowRoot.getElementById("history-backdrop");
      drawer.classList.toggle("open", this._historyOpen);
      backdrop.classList.toggle("open", this._historyOpen);
      if (this._historyOpen) {
        this._renderHistoryList();
      }
    });
    this.shadowRoot.getElementById("history-close").addEventListener("click", () => {
      this._historyOpen = false;
      this.shadowRoot.getElementById("history-drawer").classList.remove("open");
      this.shadowRoot.getElementById("history-backdrop").classList.remove("open");
    });
    this.shadowRoot.getElementById("history-backdrop").addEventListener("click", () => {
      this._historyOpen = false;
      this.shadowRoot.getElementById("history-drawer").classList.remove("open");
      this.shadowRoot.getElementById("history-backdrop").classList.remove("open");
    });
    this.shadowRoot.getElementById("history-search").addEventListener("input", () => {
      this._renderHistoryList();
    });
    this.shadowRoot.getElementById("stats-btn").addEventListener("click", () => {
      this._toggleStats(!this._statsOpen);
    });
  }

  _toggleStats(open) {
    this._statsOpen = open;
    const grid = this.shadowRoot.getElementById("days-grid");
    const statsView = this.shadowRoot.getElementById("stats-view");
    const statsBtn = this.shadowRoot.getElementById("stats-btn");
    if (!grid || !statsView || !statsBtn) return;

    grid.style.display = open ? "none" : "";
    statsView.classList.toggle("open", open);
    statsBtn.classList.toggle("active", open);
    if (open) {
      this._renderStats();
    }
  }

  _renderStats() {
    const container = this.shadowRoot.getElementById("stats-view");
    if (!container) return;

    const entries = Object.entries(this._meals || {}).sort(([a], [b]) => a.localeCompare(b));
    let totalMeals = 0;
    let mittagCount = 0;
    let abendCount = 0;
    let fullDays = 0;
    let plannedDays = 0;
    let carryOvers = 0;
    let carryOverEligible = 0;

    const dishCounts = new Map();
    const dishLabels = new Map();
    const weekdayCounts = [0, 0, 0, 0, 0, 0, 0]; // Mo..So
    const monthCounts = new Map();
    const personCounts = new Map();
    let householdMeals = 0;
    const personsList = this._getPersons();

    for (const [iso, dayMeals] of entries) {
      const m = (dayMeals?.mittag || "").trim();
      const a = (dayMeals?.abend || "").trim();
      const mExtra = dayMeals?.mittag_extra || [];
      const aExtra = dayMeals?.abend_extra || [];
      if (!m && !a && mExtra.length === 0 && aExtra.length === 0) continue;

      plannedDays++;
      if (m && a) fullDays++;

      const d = new Date(`${iso}T00:00:00`);
      const wd = (d.getDay() + 6) % 7; // 0=Mo .. 6=So
      const monthKey = iso.slice(0, 7);

      const allSlotItems = [
        ...(m ? [{ slot: "mittag", val: m, persons: dayMeals?.mittag_persons || [] }] : []),
        ...mExtra.map((x) => ({ slot: "mittag", val: (x.meal || "").trim(), persons: x.persons || [] })),
        ...(a ? [{ slot: "abend", val: a, persons: dayMeals?.abend_persons || [] }] : []),
        ...aExtra.map((x) => ({ slot: "abend", val: (x.meal || "").trim(), persons: x.persons || [] })),
      ];

      for (const { slot, val, persons } of allSlotItems) {
        if (!val) continue;
        totalMeals++;
        if (slot === "mittag") mittagCount++;
        else abendCount++;

        weekdayCounts[wd]++;
        monthCounts.set(monthKey, (monthCounts.get(monthKey) || 0) + 1);

        const key = val.toLowerCase();
        dishCounts.set(key, (dishCounts.get(key) || 0) + 1);
        if (!dishLabels.has(key)) dishLabels.set(key, val);

        if (!persons || persons.length === 0) {
          householdMeals++;
        } else {
          for (const pid of persons) {
            personCounts.set(pid, (personCounts.get(pid) || 0) + 1);
          }
        }
      }

      if (a) {
        carryOverEligible++;
        const nextIso = this._formatIso(this._addDays(d, 1));
        const nextMittag = (this._meals[nextIso]?.mittag || "").trim();
        if (nextMittag && nextMittag.toLowerCase() === a.toLowerCase()) {
          carryOvers++;
        }
      }
    }

    // Streaks (consecutive planned days)
    const plannedSet = new Set(
      entries
        .filter(([, dm]) => (dm?.mittag || "").trim() || (dm?.abend || "").trim())
        .map(([iso]) => iso)
    );
    let longestStreak = 0;
    let runningStreak = 0;
    let prevDate = null;
    for (const iso of Array.from(plannedSet).sort()) {
      const cur = new Date(`${iso}T00:00:00`);
      if (prevDate && Math.round((cur - prevDate) / 86400000) === 1) {
        runningStreak++;
      } else {
        runningStreak = 1;
      }
      if (runningStreak > longestStreak) longestStreak = runningStreak;
      prevDate = cur;
    }

    let currentStreak = 0;
    let cursor = this._getToday();
    while (plannedSet.has(this._formatIso(cursor))) {
      currentStreak++;
      cursor = this._addDays(cursor, -1);
    }

    const uniqueDishes = dishCounts.size;
    const diversityPct = totalMeals ? Math.round((uniqueDishes / totalMeals) * 100) : 0;
    const carryPct = carryOverEligible ? Math.round((carryOvers / carryOverEligible) * 100) : 0;
    const fullDaysPct = plannedDays ? Math.round((fullDays / plannedDays) * 100) : 0;
    const historyCount = this._getHistory().length;

    const topDishes = Array.from(dishCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
    const maxDish = topDishes[0]?.[1] || 1;

    const weekdays = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
    const maxWd = Math.max(...weekdayCounts, 1);

    const months = Array.from(monthCounts.entries()).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 6);
    const maxMonth = Math.max(...months.map((m) => m[1]), 1);

    const renderBars = (rows, maxVal) =>
      rows.length
        ? rows
            .map(
              ([label, val, sub]) => `
          <div class="bar-row">
            <span class="bar-label" title="${label}">${label}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round((val / maxVal) * 100)}%"></div></div>
            <span class="bar-val">${sub || val}</span>
          </div>`
            )
            .join("")
        : `<div class="kpi-sub">Noch keine Daten vorhanden.</div>`;

    container.innerHTML = `
      <div class="stats-header">
        <h2>Statistik &amp; Kennzahlen</h2>
      </div>
      <div class="stats-kpis">
        <div class="kpi-card">
          <span class="kpi-label">Mahlzeiten gesamt</span>
          <span class="kpi-value">${totalMeals}</span>
          <span class="kpi-sub">${mittagCount} Mittag · ${abendCount} Abend</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Geplante Tage</span>
          <span class="kpi-value">${plannedDays}</span>
          <span class="kpi-sub">${fullDays}× komplett (${fullDaysPct}%)</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Verschiedene Gerichte</span>
          <span class="kpi-value">${uniqueDishes}</span>
          <span class="kpi-sub">Vielfalt-Quote: ${diversityPct}%</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Carry-Over-Quote</span>
          <span class="kpi-value">${carryPct}%</span>
          <span class="kpi-sub">${carryOvers} von ${carryOverEligible} Abenden</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Planungs-Streak</span>
          <span class="kpi-value">${currentStreak}d</span>
          <span class="kpi-sub">Rekord: ${longestStreak} Tage in Folge</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Zwischenspeicher</span>
          <span class="kpi-value">${historyCount}</span>
          <span class="kpi-sub">gespeicherte Vorschläge</span>
        </div>
      </div>
      <div class="stats-sections">
        <div class="stats-card">
          <h3>Top 10 Gerichte</h3>
          ${renderBars(
            topDishes.map(([k, c]) => [dishLabels.get(k), c, `${c}× (${Math.round((c / (totalMeals || 1)) * 100)}%)`]),
            maxDish
          )}
        </div>
        <div class="stats-card">
          <h3>Wochentags-Verteilung</h3>
          ${renderBars(
            weekdays.map((name, i) => [name, weekdayCounts[i], `${weekdayCounts[i]}×`]),
            maxWd
          )}
        </div>
        <div class="stats-card">
          <h3>Monats-Verlauf</h3>
          ${renderBars(
            months.map(([m, c]) => [m, c, `${c} Mahlzeiten`]),
            maxMonth
          )}
        </div>
        <div class="stats-card">
          <h3>Personen-Verteilung</h3>
          ${renderBars(
            [
              ["Alle (Haushalt)", householdMeals, `${householdMeals}×`],
              ...personsList.map((p) => {
                const c = personCounts.get(p.id) || 0;
                return [p.name, c, `${c}×`];
              }),
            ],
            Math.max(householdMeals, ...Array.from(personCounts.values()), 1)
          )}
        </div>
      </div>
    `;
  }

  _renderHistoryList() {
    const listEl = this.shadowRoot.getElementById("history-list");
    const searchEl = this.shadowRoot.getElementById("history-search");
    if (!listEl) return;
    const query = (searchEl?.value || "").trim().toLowerCase();
    const items = this._getHistory().filter((m) => m.toLowerCase().includes(query));

    listEl.innerHTML = "";
    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "history-empty";
      empty.textContent = query ? "Keine passenden Gerichte gefunden." : "Noch keine Gerichte gespeichert.";
      listEl.appendChild(empty);
      return;
    }

    for (const meal of items) {
      const itemRow = document.createElement("div");
      itemRow.className = "history-item";

      const chip = document.createElement("div");
      chip.className = "meal-chip";
      chip.draggable = true;
      chip.title = "In einen Tag/Slot ziehen oder klicken zum Bearbeiten";

      const handle = document.createElement("span");
      handle.className = "drag-handle";
      handle.textContent = "⋮⋮";

      const textEl = document.createElement("span");
      textEl.className = "meal-text";
      textEl.textContent = meal;

      textEl.addEventListener("click", () => {
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = meal;
        const commit = () => this._renameInHistory(meal, editInput.value);
        editInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter") editInput.blur();
          else if (e.key === "Escape") {
            editInput.value = meal;
            editInput.blur();
          }
        });
        editInput.addEventListener("blur", commit);
        itemRow.replaceChild(editInput, chip);
        requestAnimationFrame(() => {
          editInput.focus();
          editInput.select();
        });
      });

      chip.addEventListener("dragstart", (e) => {
        this._dragData = { dateStr: null, slot: null, meal };
        chip.classList.add("dragging");
        e.dataTransfer.effectAllowed = "copyMove";
        e.dataTransfer.setData("text/plain", meal);
      });
      chip.addEventListener("dragend", () => {
        chip.classList.remove("dragging");
        this._dragData = null;
        this.shadowRoot.querySelectorAll(".slot.drag-over").forEach((el) => {
          el.classList.remove("drag-over");
        });
      });

      chip.appendChild(handle);
      chip.appendChild(textEl);

      const delBtn = document.createElement("button");
      delBtn.className = "clear-btn";
      delBtn.title = "Aus Zwischenspeicher entfernen";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", () => {
        this._removeFromHistory(meal);
      });

      itemRow.appendChild(chip);
      itemRow.appendChild(delBtn);
      listEl.appendChild(itemRow);
    }
  }

  _renderDays() {
    const kwBadge = this.shadowRoot.getElementById("kw-badge");
    if (kwBadge) {
      kwBadge.textContent = `KW ${this._getIsoWeek(this._addDays(this._startDate, 1))}`;
    }

    const grid = this.shadowRoot.getElementById("days-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const todayIso = this._formatIso(this._getToday());

    for (let i = 0; i < 7; i++) {
      const day = this._addDays(this._startDate, i);
      const iso = this._formatIso(day);
      const dayMeals = this._meals[iso] || {};
      const isToday = iso === todayIso;

      const card = document.createElement("div");
      card.className = `card${isToday ? " today" : ""}`;

      card.innerHTML = `
        <div class="day-header">
          <span>${this._formatDisplay(day)}</span>
          ${isToday ? '<span class="today-badge">Heute</span>' : ""}
        </div>
      `;

      card.appendChild(this._createSlotRow(iso, "mittag", "Mittag", dayMeals.mittag || "", dayMeals.mittag_persons || [], dayMeals.mittag_extra || []));
      card.appendChild(this._createSlotRow(iso, "abend", "Abend", dayMeals.abend || "", dayMeals.abend_persons || [], dayMeals.abend_extra || []));

      grid.appendChild(card);
    }
  }

  _createSlotRow(dateStr, slot, label, value, assignedPersons = [], extraMeals = []) {
    const wrapper = document.createElement("div");
    wrapper.className = "slot";

    const labelEl = document.createElement("div");
    labelEl.className = "slot-label";
    labelEl.innerHTML = `<span>${label}</span>`;

    const personsInSystem = this._getPersons();
    const hasIndividual =
      assignedPersons.length > 0 || extraMeals.some((x) => (x.persons || []).length > 0);
    const covered = new Set([
      ...assignedPersons,
      ...extraMeals.flatMap((x) => x.persons || []),
    ]);
    const pendingHere =
      this._pendingExtra?.dateStr === dateStr && this._pendingExtra?.slot === slot;
    const showAddMeal =
      hasIndividual && !pendingHere && personsInSystem.some((p) => !covered.has(p.id));

    if (showAddMeal) {
      const addMealBtn = document.createElement("button");
      addMealBtn.type = "button";
      addMealBtn.className = "add-meal-btn";
      addMealBtn.title = "Weitere Mahlzeit hinzufügen";
      addMealBtn.setAttribute("aria-label", "Weitere Mahlzeit hinzufügen");
      addMealBtn.textContent = "+";
      addMealBtn.addEventListener("mousedown", (e) => e.preventDefault());
      addMealBtn.addEventListener("click", async () => {
        const input = row.querySelector("input");
        const typed = input ? input.value.trim() : "";
        if (input && typed && typed !== lastSaved.trim()) {
          lastSaved = typed;
          await this._saveMeal(dateStr, slot, typed);
        }
        const uncovered = personsInSystem.map((p) => p.id).filter((id) => !covered.has(id));
        this._pendingExtra = { dateStr, slot, persons: uncovered };
        this._renderDays();
      });
      labelEl.appendChild(addMealBtn);
    }

    const row = document.createElement("div");
    row.className = "input-row";

    wrapper.addEventListener("dragover", (e) => {
      if (!this._dragData) return;
      if (this._dragData.dateStr === dateStr && this._dragData.slot === slot) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      wrapper.classList.add("drag-over");
    });

    wrapper.addEventListener("dragleave", (e) => {
      if (!wrapper.contains(e.relatedTarget)) {
        wrapper.classList.remove("drag-over");
      }
    });

    wrapper.addEventListener("drop", (e) => {
      e.preventDefault();
      wrapper.classList.remove("drag-over");
      if (!this._dragData) return;
      const { dateStr: srcDate, slot: srcSlot, meal: srcMeal, extraIdx } = this._dragData;
      this._dragData = null;
      this._moveOrSwapMeal(srcDate, srcSlot, srcMeal, dateStr, slot, value, extraIdx);
    });

    let lastSaved = value;

    const createInput = (initialValue, autoFocus = false) => {
      const input = document.createElement("input");
      input.type = "text";
      input.setAttribute("list", "meal-suggestions");
      input.value = initialValue;
      input.placeholder = `${label} planen…`;

      const commit = () => {
        if (input.value.trim() !== lastSaved.trim()) {
          lastSaved = input.value;
          this._saveMeal(dateStr, slot, input.value);
        } else if (initialValue.trim()) {
          this._renderDays();
        }
      };

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          input.blur();
        } else if (e.key === "Escape") {
          input.value = lastSaved;
          input.blur();
        }
      });
      input.addEventListener("blur", commit);

      if (autoFocus) {
        requestAnimationFrame(() => {
          input.focus();
          input.select();
        });
      }
      return input;
    };

    const assignPersons = async (next) => {
      const input = row.querySelector("input");
      const typed = input ? input.value.trim() : "";
      if (input && typed && typed !== lastSaved.trim()) {
        lastSaved = typed;
        await this._saveMeal(dateStr, slot, typed);
      }
      await this._setSlotPersons(dateStr, slot, next);
    };

    const personSlot = document.createElement("span");
    personSlot.className = "person-slot";
    if (assignedPersons.length > 0) {
      // Scope indicator: stays visible outside edit mode, since it tells
      // household meals (no badge) apart from personal ones.
      this._addPersonControl(personSlot, assignedPersons, {
        anchor: wrapper,
        onSelect: assignPersons,
      });
    } else {
      this._bindPersonControlToEdit(wrapper, row, assignedPersons, {
        anchor: wrapper,
        host: personSlot,
        onSelect: assignPersons,
      });
    }

    if (value.trim()) {
      const chip = document.createElement("div");
      chip.className = "meal-chip";
      chip.draggable = true;
      chip.title = "Ziehen zum Verschieben oder klicken zum Bearbeiten";

      const handle = document.createElement("span");
      handle.className = "drag-handle";
      handle.textContent = "⋮⋮";

      const textEl = document.createElement("span");
      textEl.className = "meal-text";
      textEl.textContent = value;

      chip.addEventListener("dragstart", (e) => {
        this._dragData = { dateStr, slot, meal: value };
        chip.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", value);
      });

      chip.addEventListener("dragend", () => {
        chip.classList.remove("dragging");
        this._dragData = null;
        this.shadowRoot.querySelectorAll(".slot.drag-over").forEach((el) => {
          el.classList.remove("drag-over");
        });
      });

      textEl.addEventListener("click", () => {
        const editInput = createInput(value, true);
        row.replaceChild(editInput, chip);
      });

      chip.appendChild(handle);
      chip.appendChild(textEl);

      row.appendChild(chip);
    } else {
      row.appendChild(createInput(""));
    }

    const clearBtn = document.createElement("button");
    clearBtn.className = "clear-btn";
    clearBtn.title = "Löschen";
    clearBtn.textContent = "×";
    clearBtn.addEventListener("mousedown", (e) => e.preventDefault());
    clearBtn.addEventListener("click", () => {
      lastSaved = "";
      this._deleteMeal(dateStr, slot);
    });

    row.appendChild(personSlot);
    row.appendChild(clearBtn);
    wrapper.appendChild(labelEl);
    wrapper.appendChild(row);

    extraMeals.forEach((extra, idx) => {
      const exRow = document.createElement("div");
      exRow.className = "input-row extra";
      const exAssigned = extra.persons || [];
      const exAssign = (next) => {
        const input = exRow.querySelector("input");
        const meal = input && input.value.trim() ? input.value.trim() : extra.meal;
        const nextArr = [...extraMeals];
        nextArr[idx] = { ...extra, meal, persons: next };
        this._setExtraMeals(dateStr, slot, nextArr);
      };
      const exPersonSlot = document.createElement("span");
      exPersonSlot.className = "person-slot";
      if (exAssigned.length > 0) {
        this._addPersonControl(exPersonSlot, exAssigned, {
          anchor: wrapper,
          onSelect: exAssign,
        });
      } else {
        this._bindPersonControlToEdit(wrapper, exRow, exAssigned, {
          anchor: wrapper,
          host: exPersonSlot,
          onSelect: exAssign,
        });
      }

      const exChip = document.createElement("div");
      exChip.className = "meal-chip";
      exChip.draggable = true;
      exChip.title = "Ziehen zum Verschieben oder klicken zum Bearbeiten";

      const exHandle = document.createElement("span");
      exHandle.className = "drag-handle";
      exHandle.textContent = "⋮⋮";
      exChip.appendChild(exHandle);

      exChip.addEventListener("dragstart", (e) => {
        this._dragData = { dateStr, slot, meal: extra.meal, extraIdx: idx };
        exChip.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", extra.meal);
      });
      exChip.addEventListener("dragend", () => {
        exChip.classList.remove("dragging");
        this._dragData = null;
        this.shadowRoot.querySelectorAll(".slot.drag-over").forEach((el) => {
          el.classList.remove("drag-over");
        });
      });
      const exText = document.createElement("span");
      exText.className = "meal-text";
      exText.textContent = extra.meal;
      exText.addEventListener("click", () => {
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.setAttribute("list", "meal-suggestions");
        editInput.value = extra.meal;
        const commit = () => {
          const val = editInput.value.trim();
          const next = [...extraMeals];
          if (!val) {
            next.splice(idx, 1);
          } else {
            this._addToHistory(val);
            next[idx] = { ...extra, meal: val };
          }
          this._setExtraMeals(dateStr, slot, next);
        };
        editInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter") editInput.blur();
          else if (e.key === "Escape") {
            editInput.value = extra.meal;
            editInput.blur();
          }
        });
        editInput.addEventListener("blur", commit);
        exRow.replaceChild(editInput, exChip);
        requestAnimationFrame(() => {
          editInput.focus();
          editInput.select();
        });
      });

      exChip.appendChild(exText);

      const exDel = document.createElement("button");
      exDel.className = "clear-btn";
      exDel.title = "Löschen";
      exDel.textContent = "×";
      exDel.addEventListener("mousedown", (e) => e.preventDefault());
      exDel.addEventListener("click", () => {
        const next = [...extraMeals];
        next.splice(idx, 1);
        this._setExtraMeals(dateStr, slot, next);
      });

      exRow.appendChild(exChip);
      exRow.appendChild(exPersonSlot);
      exRow.appendChild(exDel);
      wrapper.appendChild(exRow);
    });

    if (this._pendingExtra && this._pendingExtra.dateStr === dateStr && this._pendingExtra.slot === slot) {
      const pendingPersons = this._pendingExtra.persons;
      this._pendingExtra = null;
      const persons = this._getPersons();
      const names = pendingPersons
        .map((pid) => persons.find((p) => p.id === pid)?.name)
        .filter(Boolean)
        .join(", ");

      const extraRow = document.createElement("div");
      extraRow.className = "input-row extra";
      const extraInput = document.createElement("input");
      extraInput.type = "text";
      extraInput.setAttribute("list", "meal-suggestions");
      extraInput.placeholder = names ? `Mahlzeit für ${names}…` : "Weitere Mahlzeit…";
      let saved = false;
      const commitExtra = () => {
        if (saved) return;
        saved = true;
        const val = extraInput.value.trim();
        if (val) {
          this._addToHistory(val);
          this._setExtraMeals(dateStr, slot, [...extraMeals, { meal: val, persons: pendingPersons }]);
        } else {
          extraRow.remove();
        }
      };
      extraInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") extraInput.blur();
        else if (e.key === "Escape") {
          extraInput.value = "";
          extraInput.blur();
        }
      });
      extraInput.addEventListener("blur", commitExtra);
      extraRow.appendChild(extraInput);
      if (pendingPersons.length > 0) {
        const badges = document.createElement("span");
        badges.className = "person-badges";
        for (const pid of pendingPersons) {
          const p = persons.find((x) => x.id === pid);
          if (!p) continue;
          badges.appendChild(this._createPersonBadge(p));
        }
        extraRow.appendChild(badges);
      }
      const pendingCancel = document.createElement("button");
      pendingCancel.type = "button";
      pendingCancel.className = "clear-btn";
      pendingCancel.title = "Abbrechen";
      pendingCancel.textContent = "×";
      pendingCancel.addEventListener("mousedown", (e) => e.preventDefault());
      pendingCancel.addEventListener("click", () => {
        saved = true;
        extraRow.remove();
      });
      extraRow.appendChild(pendingCancel);
      wrapper.appendChild(extraRow);
      requestAnimationFrame(() => extraInput.focus());
    }

    return wrapper;
  }
}

customElements.define("nextplate-panel", EssensplanerPanel);
