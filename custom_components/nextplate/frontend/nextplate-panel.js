// UI strings. English is the source language and fallback; de/it/fr/es
// ship alongside it. Dates/numbers always follow the Home Assistant
// profile locale via _locale(). Keys holding {one, other} objects are
// plural forms selected via Intl.PluralRules in _t().
const I18N = {
  en: {
    prevWeek: "Previous week",
    nextWeek: "Next week",
    today: "Today",
    mealStash: "Meal stash",
    statistics: "Statistics",
    close: "Close",
    filterMeals: "Filter saved meals…",
    noMatchingMeals: "No matching meals found.",
    noSavedMeals: "No meals saved yet.",
    removeFromStash: "Remove from meal stash",
    dragToSlot: "Drag into a day/slot or click to edit",
    all: "All",
    noPersonHousehold: "No person (household)",
    changePersons: "Change person assignment",
    assignPerson: "Assign person",
    addAnotherMeal: "Add another meal",
    planLunch: "Plan lunch…",
    planDinner: "Plan dinner…",
    delete: "Delete",
    cancel: "Cancel",
    dragOrEdit: "Drag to move or click to edit",
    mealFor: "Meal for {names}…",
    anotherMeal: "Another meal…",
    week: "Week {week}",
    lunch: "Lunch",
    dinner: "Dinner",
    lunchWord: { one: "lunch", other: "lunches" },
    dinnerWord: { one: "dinner", other: "dinners" },
    statsTitle: "Statistics & metrics",
    totalMeals: "Total meals",
    lunchDinnerCounts: "{lunch} {lunchLabel} · {dinner} {dinnerLabel}",
    plannedDays: "Planned days",
    completeDays: "{n}× complete ({pct}%)",
    distinctMeals: "Different meals",
    diversity: "Diversity: {pct}%",
    carryOverRate: "Carry-over rate",
    carryOverOf: { one: "{n} of {total} dinner", other: "{n} of {total} dinners" },
    planningStreak: "Planning streak",
    streakRecord: { one: "Record: {n} day in a row", other: "Record: {n} days in a row" },
    savedSuggestions: "saved suggestions",
    topMeals: "Top 10 meals",
    weekdayDistribution: "Distribution by weekday",
    monthlyTrend: "Monthly trend",
    peopleDistribution: "Distribution by person",
    household: "Everyone (household)",
    mealsCount: { one: "{n} meal", other: "{n} meals" },
    noDataYet: "No data yet.",
    longTimeAgo: "Long time ago",
    daysAgo: { one: "{n} day ago", other: "{n} days ago" },
    neverPlanned: "Not in current plan",
    "ingredients": "Ingredients",
    "addIngredient": "Add ingredient…",
    "confirm": "Confirm",
    "writeToTodo": "Write to to-do list",
    "todoNoList": "No to-do list selected in the NextPlate options"
  },
  de: {
    "prevWeek": "Vorherige Woche",
    "nextWeek": "Nächste Woche",
    "today": "Heute",
    "mealStash": "Zwischenspeicher",
    "statistics": "Statistik",
    "close": "Schließen",
    "filterMeals": "Gespeicherte Gerichte filtern…",
    "noMatchingMeals": "Keine passenden Gerichte gefunden.",
    "noSavedMeals": "Noch keine Gerichte gespeichert.",
    "removeFromStash": "Aus Zwischenspeicher entfernen",
    "dragToSlot": "In einen Tag/Slot ziehen oder klicken zum Bearbeiten",
    "all": "Alle",
    "noPersonHousehold": "Keine Person (Haushalt)",
    "changePersons": "Personen-Zuordnung ändern",
    "assignPerson": "Person zuordnen",
    "addAnotherMeal": "Weitere Mahlzeit hinzufügen",
    "planLunch": "Mittag planen…",
    "planDinner": "Abend planen…",
    "delete": "Löschen",
    "cancel": "Abbrechen",
    "dragOrEdit": "Ziehen zum Verschieben oder klicken zum Bearbeiten",
    "mealFor": "Mahlzeit für {names}…",
    "anotherMeal": "Weitere Mahlzeit…",
    "week": "KW {week}",
    "lunch": "Mittag",
    "dinner": "Abend",
    "lunchWord": {
      "one": "Mittagessen",
      "other": "Mittagessen"
    },
    "dinnerWord": {
      "one": "Abendessen",
      "other": "Abendessen"
    },
    "statsTitle": "Statistik & Kennzahlen",
    "totalMeals": "Mahlzeiten gesamt",
    "lunchDinnerCounts": "{lunch} {lunchLabel} · {dinner} {dinnerLabel}",
    "plannedDays": "Geplante Tage",
    "completeDays": "{n}× komplett ({pct}%)",
    "distinctMeals": "Verschiedene Gerichte",
    "diversity": "Vielfalt-Quote: {pct}%",
    "carryOverRate": "Carry-over-Quote",
    "carryOverOf": {
      "one": "{n} von {total} Abendessen",
      "other": "{n} von {total} Abenden"
    },
    "planningStreak": "Planungs-Streak",
    "streakRecord": {
      "one": "Rekord: {n} Tag in Folge",
      "other": "Rekord: {n} Tage in Folge"
    },
    "savedSuggestions": "gespeicherte Vorschläge",
    "topMeals": "Top 10 Gerichte",
    "weekdayDistribution": "Verteilung nach Wochentag",
    "monthlyTrend": "Monatsverlauf",
    "peopleDistribution": "Verteilung nach Personen",
    "household": "Alle (Haushalt)",
    "mealsCount": {
      "one": "{n} Mahlzeit",
      "other": "{n} Mahlzeiten"
    },
    "noDataYet": "Noch keine Daten vorhanden.",
    "longTimeAgo": "Lange nicht gekocht",
    "daysAgo": {
      "one": "vor {n} Tag",
      "other": "vor {n} Tagen"
    },
    "neverPlanned": "Nicht im aktuellen Plan",
    "ingredients": "Zutaten",
    "addIngredient": "Zutat hinzufügen…",
    "confirm": "Bestätigen",
    "writeToTodo": "Auf die To-do-Liste schreiben",
    "todoNoList": "Keine To-do-Liste in den NextPlate-Optionen ausgewählt"
  },
  it: {
    "prevWeek": "Settimana precedente",
    "nextWeek": "Settimana successiva",
    "today": "Oggi",
    "mealStash": "Archivio pasti",
    "statistics": "Statistiche",
    "close": "Chiudi",
    "filterMeals": "Filtra i piatti salvati…",
    "noMatchingMeals": "Nessun piatto corrispondente trovato.",
    "noSavedMeals": "Nessun piatto salvato ancora.",
    "removeFromStash": "Rimuovi dall'archivio pasti",
    "dragToSlot": "Trascina in un giorno/pasto o fai clic per modificare",
    "all": "Tutti",
    "noPersonHousehold": "Nessuna persona (famiglia)",
    "changePersons": "Modifica assegnazione persone",
    "assignPerson": "Assegna persona",
    "addAnotherMeal": "Aggiungi un altro pasto",
    "planLunch": "Pianifica pranzo…",
    "planDinner": "Pianifica cena…",
    "delete": "Elimina",
    "cancel": "Annulla",
    "dragOrEdit": "Trascina per spostare o fai clic per modificare",
    "mealFor": "Pasto per {names}…",
    "anotherMeal": "Un altro pasto…",
    "week": "Sett. {week}",
    "lunch": "Pranzo",
    "dinner": "Cena",
    "lunchWord": {
      "one": "pranzo",
      "other": "pranzi"
    },
    "dinnerWord": {
      "one": "cena",
      "other": "cene"
    },
    "statsTitle": "Statistiche e indicatori",
    "totalMeals": "Pasti totali",
    "lunchDinnerCounts": "{lunch} {lunchLabel} · {dinner} {dinnerLabel}",
    "plannedDays": "Giorni pianificati",
    "completeDays": "{n}× completi ({pct}%)",
    "distinctMeals": "Piatti diversi",
    "diversity": "Indice di varietà: {pct}%",
    "carryOverRate": "Tasso di riporto",
    "carryOverOf": {
      "one": "{n} su {total} cena",
      "other": "{n} su {total} cene"
    },
    "planningStreak": "Serie di pianificazione",
    "streakRecord": {
      "one": "Record: {n} giorno consecutivo",
      "other": "Record: {n} giorni consecutivi"
    },
    "savedSuggestions": "suggerimenti salvati",
    "topMeals": "Top 10 piatti",
    "weekdayDistribution": "Distribuzione per giorno della settimana",
    "monthlyTrend": "Andamento mensile",
    "peopleDistribution": "Distribuzione per persona",
    "household": "Tutta la famiglia",
    "mealsCount": {
      "one": "{n} pasto",
      "other": "{n} pasti"
    },
    "noDataYet": "Nessun dato disponibile.",
    "longTimeAgo": "Non cucinato da tempo",
    "daysAgo": {
      "one": "{n} giorno fa",
      "other": "{n} giorni fa"
    },
    "neverPlanned": "Non nel piano attuale",
    "ingredients": "Ingredienti",
    "addIngredient": "Aggiungi ingrediente…",
    "confirm": "Conferma",
    "writeToTodo": "Scrivi nella lista di cose da fare",
    "todoNoList": "Nessuna lista di cose da fare selezionata nelle opzioni di NextPlate"
  },
  fr: {
    "prevWeek": "Semaine précédente",
    "nextWeek": "Semaine suivante",
    "today": "Aujourd'hui",
    "mealStash": "Plats enregistrés",
    "statistics": "Statistiques",
    "close": "Fermer",
    "filterMeals": "Filtrer les plats enregistrés…",
    "noMatchingMeals": "Aucun plat correspondant trouvé.",
    "noSavedMeals": "Aucun plat enregistré pour le moment.",
    "removeFromStash": "Retirer des plats enregistrés",
    "dragToSlot": "Faites glisser vers un jour/repas ou cliquez pour modifier",
    "all": "Tous",
    "noPersonHousehold": "Aucune personne (ménage)",
    "changePersons": "Modifier l'attribution aux personnes",
    "assignPerson": "Attribuer une personne",
    "addAnotherMeal": "Ajouter un autre repas",
    "planLunch": "Planifier le déjeuner…",
    "planDinner": "Planifier le dîner…",
    "delete": "Supprimer",
    "cancel": "Annuler",
    "dragOrEdit": "Faites glisser pour déplacer ou cliquez pour modifier",
    "mealFor": "Repas pour {names}…",
    "anotherMeal": "Autre repas…",
    "week": "Sem. {week}",
    "lunch": "Déjeuner",
    "dinner": "Dîner",
    "lunchWord": {
      "one": "déjeuner",
      "other": "déjeuners"
    },
    "dinnerWord": {
      "one": "dîner",
      "other": "dîners"
    },
    "statsTitle": "Statistiques et indicateurs",
    "totalMeals": "Repas au total",
    "lunchDinnerCounts": "{lunch} {lunchLabel} · {dinner} {dinnerLabel}",
    "plannedDays": "Jours planifiés",
    "completeDays": "{n}× complets ({pct}%)",
    "distinctMeals": "Plats différents",
    "diversity": "Indice de diversité : {pct}%",
    "carryOverRate": "Taux de report",
    "carryOverOf": {
      "one": "{n} sur {total} dîner",
      "other": "{n} sur {total} dîners"
    },
    "planningStreak": "Série de planification",
    "streakRecord": {
      "one": "Record : {n} jour consécutif",
      "other": "Record : {n} jours consécutifs"
    },
    "savedSuggestions": "suggestions enregistrées",
    "topMeals": "Top 10 des plats",
    "weekdayDistribution": "Répartition par jour de semaine",
    "monthlyTrend": "Évolution mensuelle",
    "peopleDistribution": "Répartition par personne",
    "household": "Tout le ménage",
    "mealsCount": {
      "one": "{n} repas",
      "other": "{n} repas"
    },
    "noDataYet": "Aucune donnée pour le moment.",
    "longTimeAgo": "Pas cuisiné depuis longtemps",
    "daysAgo": {
      "one": "il y a {n} jour",
      "other": "il y a {n} jours"
    },
    "neverPlanned": "Pas dans le plan actuel",
    "ingredients": "Ingrédients",
    "addIngredient": "Ajouter un ingrédient…",
    "confirm": "Confirmer",
    "writeToTodo": "Ajouter à la liste de tâches",
    "todoNoList": "Aucune liste de tâches sélectionnée dans les options de NextPlate"
  },
  es: {
    "prevWeek": "Semana anterior",
    "nextWeek": "Semana siguiente",
    "today": "Hoy",
    "mealStash": "Platos guardados",
    "statistics": "Estadísticas",
    "close": "Cerrar",
    "filterMeals": "Filtrar platos guardados…",
    "noMatchingMeals": "No se encontraron platos coincidentes.",
    "noSavedMeals": "Aún no hay platos guardados.",
    "removeFromStash": "Quitar de los platos guardados",
    "dragToSlot": "Arrastra a un día/comida o haz clic para editar",
    "all": "Todos",
    "noPersonHousehold": "Sin persona (hogar)",
    "changePersons": "Cambiar asignación de personas",
    "assignPerson": "Asignar persona",
    "addAnotherMeal": "Añadir otra comida",
    "planLunch": "Planificar almuerzo…",
    "planDinner": "Planificar cena…",
    "delete": "Eliminar",
    "cancel": "Cancelar",
    "dragOrEdit": "Arrastra para mover o haz clic para editar",
    "mealFor": "Comida para {names}…",
    "anotherMeal": "Otra comida…",
    "week": "Sem. {week}",
    "lunch": "Almuerzo",
    "dinner": "Cena",
    "lunchWord": {
      "one": "almuerzo",
      "other": "almuerzos"
    },
    "dinnerWord": {
      "one": "cena",
      "other": "cenas"
    },
    "statsTitle": "Estadísticas e indicadores",
    "totalMeals": "Comidas totales",
    "lunchDinnerCounts": "{lunch} {lunchLabel} · {dinner} {dinnerLabel}",
    "plannedDays": "Días planificados",
    "completeDays": "{n}× completos ({pct}%)",
    "distinctMeals": "Platos diferentes",
    "diversity": "Índice de variedad: {pct}%",
    "carryOverRate": "Tasa de reutilización",
    "carryOverOf": {
      "one": "{n} de {total} cena",
      "other": "{n} de {total} cenas"
    },
    "planningStreak": "Racha de planificación",
    "streakRecord": {
      "one": "Récord: {n} día seguido",
      "other": "Récord: {n} días seguidos"
    },
    "savedSuggestions": "sugerencias guardadas",
    "topMeals": "Top 10 platos",
    "weekdayDistribution": "Distribución por día de la semana",
    "monthlyTrend": "Tendencia mensual",
    "peopleDistribution": "Distribución por persona",
    "household": "Todo el hogar",
    "mealsCount": {
      "one": "{n} comida",
      "other": "{n} comidas"
    },
    "noDataYet": "Aún no hay datos.",
    "longTimeAgo": "Sin cocinar desde hace tiempo",
    "daysAgo": {
      "one": "hace {n} día",
      "other": "hace {n} días"
    },
    "neverPlanned": "No está en el plan actual",
    "ingredients": "Ingredientes",
    "addIngredient": "Añadir ingrediente…",
    "confirm": "Confirmar",
    "writeToTodo": "Añadir a la lista de tareas",
    "todoNoList": "No se ha seleccionado ninguna lista de tareas en las opciones de NextPlate"
  },
};

class NextPlatePanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._meals = {};
    this._startDate = this._addDays(this._getToday(), -1);
    this._dragData = null;
    this._dragPointer = null;
    this._suppressClickUntil = 0;
    this._historyOpen = false;
    this._statsOpen = false;
    this._selectedPerson = "";
    this._pendingExtra = null;
    this._stash = [];
    this._stashDirty = false;
    this._stashPushTimer = null;
    this._rendered = false;
    this._ingredientsOpen = false;
    this._todoList = null;
  }

  set hass(hass) {
    const firstSet = !this._hass;
    this._hass = hass;
    if (firstSet) {
      this._renderShell();
      this._loadMeals();
      this._loadSettings();
      this._subscribeUpdates();
    }
    this._updateTheme();
  }

  _locale() {
    return this._hass?.locale?.language || this._hass?.language || "en";
  }

  _t(key, params = {}) {
    const locale = this._locale();
    const dict = I18N[locale.split("-")[0]] || I18N.en;
    let text = dict[key] ?? I18N.en[key] ?? key;
    if (text && typeof text === "object") {
      const num = params.n ?? params.count ?? params.total ?? 1;
      text = text[new Intl.PluralRules(locale).select(num)] || text.other || key;
    }
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
    return text;
  }

  _setDragOverlayEnabled(enabled) {
    // While a drag that originates from the meal-stash drawer is active,
    // the backdrop and the drawer must not swallow the drop: they sit on
    // top of the day/slot rows, so the drop would never reach them.
    if (!this.shadowRoot) return;
    for (const id of ["history-backdrop", "history-drawer"]) {
      const el = this.shadowRoot.getElementById(id);
      if (el) el.style.pointerEvents = enabled ? "" : "none";
    }
  }

  // --- Pointer-based drag & drop ---------------------------------------
  // Native HTML5 drag & drop is unreliable on touch devices (iOS app,
  // Safari PWA): pressing a draggable <div> tends to start text selection
  // instead of a drag. Dragging with Pointer Events works with both a mouse
  // and touch, so the same gesture is used everywhere.

  _slotAtPoint(x, y) {
    const slots = this.shadowRoot?.querySelectorAll(".slot");
    if (!slots) return null;
    for (const el of slots) {
      const r = el.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return el;
    }
    return null;
  }

  _beginDrag(e, dragData, sourceEl) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (this._dragPointer) return;
    const pointerId = e.pointerId;
    const startX = e.clientX;
    const startY = e.clientY;
    const root = this.shadowRoot;
    const state = { active: false, ghost: null, hovered: null, done: false };
    this._dragPointer = state;

    const onMove = (ev) => {
      if (ev.pointerId !== pointerId) return;
      if (!state.active) {
        if (Math.hypot(ev.clientX - startX, ev.clientY - startY) < 6) return;
        state.active = true;
        this._dragData = dragData;
        sourceEl.classList.add("dragging");
        this._setDragOverlayEnabled(false);
        const ghost = document.createElement("div");
        ghost.className = "np-drag-ghost";
        ghost.textContent = dragData.meal;
        root.appendChild(ghost);
        state.ghost = ghost;
      }
      if (ev.cancelable) ev.preventDefault();
      state.ghost.style.left = `${ev.clientX}px`;
      state.ghost.style.top = `${ev.clientY}px`;
      const slotEl = this._slotAtPoint(ev.clientX, ev.clientY);
      if (slotEl !== state.hovered) {
        if (state.hovered) state.hovered.classList.remove("drag-over");
        state.hovered = slotEl;
        if (slotEl) slotEl.classList.add("drag-over");
      }
    };

    const finish = (ev, cancelled) => {
      if (state.done) return;
      if (ev && ev.pointerId !== pointerId) return;
      state.done = true;
      window.removeEventListener("pointermove", onMove, true);
      window.removeEventListener("pointerup", onUp, true);
      window.removeEventListener("pointercancel", onUp, true);
      window.removeEventListener("keydown", onKey, true);
      this._dragPointer = null;
      sourceEl.classList.remove("dragging");
      if (state.ghost) state.ghost.remove();
      root.querySelectorAll(".slot.drag-over").forEach((el) => el.classList.remove("drag-over"));
      this._setDragOverlayEnabled(true);
      this._dragData = null;
      const { active, hovered } = state;
      state.hovered = null;
      // A completed drag must not also fire a click (which opens the editor).
      if (active) this._suppressClickUntil = Date.now() + 400;
      if (cancelled || !active || !hovered) return;
      const target = hovered.__npTarget;
      if (!target) return;
      this._moveOrSwapMeal(
        dragData.dateStr,
        dragData.slot,
        dragData.meal,
        target.dateStr,
        target.slot,
        target.value,
        dragData.extraIdx
      );
    };

    const onUp = (ev) => finish(ev, false);
    const onKey = (ev) => {
      if (ev.key === "Escape") finish(null, true);
    };

    window.addEventListener("pointermove", onMove, true);
    window.addEventListener("pointerup", onUp, true);
    window.addEventListener("pointercancel", onUp, true);
    window.addEventListener("keydown", onKey, true);
  }

  _isClickSuppressed() {
    return Date.now() < this._suppressClickUntil;
  }

  // A non-empty value filters the browser's <datalist> down to that single
  // entry, so while an existing meal is being edited the other saved meals
  // cannot be picked any more. Clear the text on focus (the old value stays
  // visible as placeholder) so the whole suggestion list is offered again; on
  // blur the old value is put back unless something else was typed.
  // Register this BEFORE any blur handler that saves the value.
  _clearDatalistFilterOnFocus(input) {
    let cleared = "";
    input.addEventListener("focus", () => {
      if (!input.value.trim()) return;
      cleared = input.value;
      input.value = "";
      input.placeholder = cleared;
    });
    input.addEventListener("blur", () => {
      if (!input.value.trim() && cleared) input.value = cleared;
      cleared = "";
    });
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
        () => {
          this._loadMeals();
          this._loadSettings();
        },
        "nextplate_updated"
      );
    } catch (err) {
      console.error("NextPlate: live sync failed", err);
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
    return d.toLocaleDateString(this._locale(), {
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
      // Tolerate data written before 0.2.0 (legacy mittag/abend keys) when
      // the backend has not migrated it yet (e.g. HA not restarted yet).
      for (const day of Object.values(this._meals)) {
        if (!day || typeof day !== "object") continue;
        const legacyKeys = ["mittag", "abend", "mittag_persons", "abend_persons", "mittag_extra", "abend_extra"];
        for (const legacy of legacyKeys) {
          const canonical = legacy.replace("mittag", "lunch").replace("abend", "dinner");
          if (legacy in day && !(canonical in day)) day[canonical] = day[legacy];
        }
      }
      await this._loadStash();
      this._syncHistoryFromMeals();
      this._renderSuggestions();
      this._renderDays();
      if (this._statsOpen) {
        this._renderStats();
      }
    } catch (err) {
      console.error("NextPlate: failed to load meals", err);
    }
  }

  async _loadSettings() {
    if (!this._hass) return;
    try {
      const res = await this._hass.callWS({ type: "nextplate/get_settings" });
      this._todoList = res?.todo_list || null;
    } catch (err) {
      console.error("NextPlate: failed to load settings", err);
    }
  }

  _getPersons() {
    if (!this._hass?.states) return [];
    // Brand-colour pairs from logo.svg (crushed-berry, icy-aqua, pastel-petal), each with
    // a legible foreground for the initial letter.
    const palette = [
      { bg: "#880d1e", fg: "#ffffff" },
      { bg: "#a8f9ff", fg: "#880d1e" },
      { bg: "#eac5d8", fg: "#880d1e" },
    ];
    return Object.entries(this._hass.states)
      .filter(([entityId]) => entityId.startsWith("person."))
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([entityId, stateObj], idx) => {
        const name = stateObj.attributes?.friendly_name || entityId.replace("person.", "");
        const c = palette[idx % palette.length];
        return {
          id: entityId,
          name,
          initial: name.trim().charAt(0).toUpperCase() || "?",
          color: c.bg,
          textColor: c.fg,
          picture: stateObj.attributes?.entity_picture || null,
        };
      });
  }

  _createPersonBadge(p) {
    const b = document.createElement("span");
    b.className = "person-badge";
    b.style.background = p.color;
    b.style.color = p.textColor || "#fff";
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
      allBtn.textContent = this._t("noPersonHousehold");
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
      badges.title = this._t("changePersons");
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
      control.title = this._t("assignPerson");
      control.setAttribute("aria-label", this._t("assignPerson"));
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
    sel.innerHTML = `<option value="">${this._t("all")}</option>`;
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

  async _setSlotIngredients(dateStr, slot, ingredients) {
    if (!this._hass) return;
    await this._hass.callWS({
      type: "nextplate/set_ingredients",
      date: dateStr,
      slot,
      ingredients,
    });
    await this._loadMeals();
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
    return this._stash;
  }

  // True when the text is exactly one of the saved meal suggestions.
  // Used to recognise a picked datalist entry (picking does not reliably
  // fire a "change" event on iOS/Safari).
  _isSavedMeal(value) {
    const v = (value || "").trim().toLowerCase();
    return !!v && this._getHistory().some((m) => m.toLowerCase() === v);
  }

  _readLegacyLocalHistory() {
    try {
      const raw = localStorage.getItem("nextplate_meal_history");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
    } catch {
      return [];
    }
  }

  async _loadStash() {
    let server = [];
    try {
      const res = await this._hass.callWS({ type: "nextplate/get_stash" });
      server = Array.isArray(res?.stash) ? res.stash : [];
    } catch (err) {
      console.error("NextPlate: failed to load meal stash", err);
    }
    // A local change is waiting to be pushed; do not overwrite it.
    if (this._stashDirty) return;
    // One-time migration of the former per-browser localStorage stash.
    const legacy = this._readLegacyLocalHistory();
    const merged = [...server];
    const lower = new Set(merged.map((m) => m.toLowerCase()));
    for (const item of legacy) {
      if (!lower.has(item.toLowerCase())) {
        merged.push(item);
        lower.add(item.toLowerCase());
      }
    }
    this._stash = merged.slice(0, 60);
    if (merged.length !== server.length) {
      this._scheduleStashPush();
    }
  }

  _scheduleStashPush() {
    if (this._stashPushTimer) clearTimeout(this._stashPushTimer);
    this._stashPushTimer = setTimeout(() => this._pushStash(), 300);
  }

  async _pushStash() {
    this._stashPushTimer = null;
    if (!this._hass) return;
    try {
      await this._hass.callWS({ type: "nextplate/set_stash", stash: [...this._stash] });
      this._stashDirty = false;
      try {
        localStorage.removeItem("nextplate_meal_history");
      } catch {
        // ignore storage errors
      }
    } catch (err) {
      console.error("NextPlate: failed to sync meal stash", err);
    }
  }

  _saveHistory(list) {
    const seen = new Set();
    const clean = [];
    for (const item of list) {
      const value = (item || "").trim();
      const key = value.toLowerCase();
      if (!value || seen.has(key)) continue;
      seen.add(key);
      clean.push(value);
    }
    this._stash = clean.slice(0, 60);
    this._stashDirty = true;
    this._renderSuggestions();
    if (this._historyOpen) {
      this._renderHistoryList();
    }
    this._scheduleStashPush();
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
      for (const slot of ["lunch", "dinner"]) {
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
      carry_over: slot === "dinner",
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

  _slotBundle(dayData, slot) {
    return {
      meal: (dayData?.[slot] || "").trim(),
      persons: [...(dayData?.[`${slot}_persons`] || [])],
      extras: JSON.parse(JSON.stringify(dayData?.[`${slot}_extra`] || [])),
    };
  }

  async _wsSetPersons(dateStr, slot, persons) {
    await this._hass.callWS({
      type: "nextplate/set_persons",
      date: dateStr,
      slot,
      persons: [...persons],
    });
  }

  async _wsSetExtras(dateStr, slot, extras) {
    await this._hass.callWS({
      type: "nextplate/set_extra_meals",
      date: dateStr,
      slot,
      extras: JSON.parse(JSON.stringify(extras)),
    });
  }

  async _applyBundle(dateStr, slot, bundle) {
    await this._saveMeal(dateStr, slot, bundle.meal);
    await this._wsSetPersons(dateStr, slot, bundle.persons);
    await this._wsSetExtras(dateStr, slot, bundle.extras);
  }

  async _moveOrSwapMeal(srcDate, srcSlot, srcMeal, dstDate, dstSlot, dstMeal, extraIdx = undefined) {
    if (!this._hass) return;
    // Copy from the meal stash: only the meal text is taken over; persons
    // and extras of the target slot stay as they are.
    if (!srcDate || !srcSlot) {
      await this._saveMeal(dstDate, dstSlot, srcMeal);
      return;
    }
    if (extraIdx === undefined && srcDate === dstDate && srcSlot === dstSlot) return;

    const clone = (v) => JSON.parse(JSON.stringify(v));
    const srcDay = this._meals[srcDate] || {};
    const dstDay = this._meals[dstDate] || {};
    const dstBundle = this._slotBundle(dstDay, dstSlot);
    const dstOccupied =
      Boolean(dstBundle.meal) || dstBundle.persons.length > 0 || dstBundle.extras.length > 0;

    let srcBundle;
    if (extraIdx !== undefined) {
      const extra = (srcDay[`${srcSlot}_extra`] || [])[extraIdx];
      if (!extra) return;
      srcBundle = {
        meal: (extra.meal || "").trim(),
        persons: [...(extra.persons || [])],
        extras: [],
      };
    } else {
      srcBundle = this._slotBundle(srcDay, srcSlot);
      if (!srcBundle.meal) srcBundle.meal = (srcMeal || "").trim();
    }

    // 1) Place the dragged bundle on the target slot.
    await this._applyBundle(dstDate, dstSlot, srcBundle);

    // 2) Resolve the source slot.
    if (extraIdx !== undefined) {
      const remaining = clone(srcDay[`${srcSlot}_extra`] || []);
      remaining.splice(extraIdx, 1);
      if (dstOccupied) {
        // The displaced main meal (and its extras) survive as extra meals
        // of the source slot instead of being overwritten.
        if (dstBundle.meal) {
          remaining.push({ meal: dstBundle.meal, persons: [...dstBundle.persons] });
        }
        remaining.push(...clone(dstBundle.extras));
      }
      await this._wsSetExtras(srcDate, srcSlot, remaining);
    } else if (dstOccupied) {
      // Swap: the target slot's bundle moves back to the source slot.
      if (dstBundle.meal) {
        await this._applyBundle(srcDate, srcSlot, dstBundle);
      } else {
        // Target only had persons/extras: clear the meal, keep them here.
        const dstIsCarriedLunch =
          srcSlot === "dinner" &&
          dstDate === this._formatIso(this._addDays(new Date(`${srcDate}T00:00:00`), 1)) &&
          dstSlot === "lunch";
        await this._hass.callService("nextplate", "delete_meal", {
          date: srcDate,
          slot: srcSlot,
          carry_over: srcSlot === "dinner" && !dstIsCarriedLunch,
        });
        await this._wsSetPersons(srcDate, srcSlot, dstBundle.persons);
        await this._wsSetExtras(srcDate, srcSlot, dstBundle.extras);
      }
    } else {
      // Move to an empty slot: clear the source. When moving a dinner out,
      // also clean its carried-over lunch if it is still the exact copy
      // (the backend guards on meal+persons+extras matching).
      const dstIsCarriedLunch =
        srcSlot === "dinner" &&
        dstDate === this._formatIso(this._addDays(new Date(`${srcDate}T00:00:00`), 1)) &&
        dstSlot === "lunch";
      await this._hass.callService("nextplate", "delete_meal", {
        date: srcDate,
        slot: srcSlot,
        carry_over: srcSlot === "dinner" && !dstIsCarriedLunch,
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
          /* NextPlate brand accents (logo.svg): crushed-berry -> icy-aqua -> pastel-petal */
          --np-crushed-berry: #880d1e;
          --np-icy-aqua: #a8f9ff;
          --np-pastel-petal: #eac5d8;
          --np-accent: #eac5d8;
          --np-on-accent: #880d1e;
          --np-accent-soft: rgba(234, 197, 216, 0.16);
          --np-accent-ring: rgba(234, 197, 216, 0.35);
          --np-bar-fill: linear-gradient(90deg, #880d1e, #a8f9ff);
          /* No accidental text selection/callout: pressing a chip or label
             should never mark text (especially on touch devices). Inputs
             re-enable selection below so editing still works. */
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
        }
        input,
        textarea {
          user-select: text;
          -webkit-user-select: text;
        }
        :host([light]) {
          background: var(--primary-background-color, #f4f6f8);
          color: var(--primary-text-color, #212121);
          --np-accent: #880d1e;
          --np-on-accent: #ffffff;
          --np-accent-soft: rgba(136, 13, 30, 0.10);
          --np-accent-ring: rgba(136, 13, 30, 0.18);
          --np-bar-fill: linear-gradient(90deg, #880d1e, #a8f9ff);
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
        .week-badge {
          font-size: 13px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 999px;
          background: var(--np-accent-soft);
          letter-spacing: 0.02em;
          white-space: nowrap;
          flex-shrink: 0;
        }
        :host([light]) .week-badge {
          background: var(--np-accent-soft);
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
          .week-badge {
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
          border-color: var(--np-accent);
          box-shadow: 0 0 0 1px var(--np-accent);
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
          background: var(--np-accent);
          color: var(--np-on-accent);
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
          color: var(--np-accent);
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
          border-color: var(--np-accent);
          box-shadow: 0 0 0 2px var(--np-accent-ring);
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
          outline: 2px dashed var(--np-accent);
          outline-offset: 2px;
          border-radius: 8px;
          background: var(--np-accent-soft);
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
          /* Custom pointer-based drag: stop the browser from panning/scrolling,
             selecting text or showing the touch callout while dragging. Needed
             for iOS/WebKit where native HTML5 drag&drop on <div> is unreliable. */
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
          touch-action: none;
          transition: opacity 0.15s ease, border-color 0.15s ease;
        }
        /* Floating label that follows the pointer while dragging. */
        .np-drag-ghost {
          position: fixed;
          z-index: 10000;
          max-width: 240px;
          padding: 6px 10px;
          border-radius: 8px;
          border: 1px solid var(--np-accent);
          background: var(--card-background-color, #1c1c1c);
          color: var(--primary-text-color, #fff);
          font-size: 13px;
          font-family: inherit;
          pointer-events: none;
          transform: translate(-50%, -50%);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
          opacity: 0.95;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        :host([light]) .np-drag-ghost {
          background: var(--card-background-color, #fff);
          color: var(--primary-text-color, #212121);
        }
        :host([light]) .meal-chip {
          border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.16));
          background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
          color: var(--primary-text-color, #212121);
        }
        .meal-chip:hover {
          border-color: var(--np-accent);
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
        .history-section-title {
          font-size: 11px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--secondary-text-color, #aaa);
          margin-top: 4px;
        }
        :host([light]) .history-section-title {
          color: var(--secondary-text-color, #666);
        }
        .history-age {
          font-size: 11px;
          color: var(--secondary-text-color, #aaa);
          flex-shrink: 0;
          white-space: nowrap;
        }
        :host([light]) .history-age {
          color: var(--secondary-text-color, #666);
        }
        .icon-btn.active {
          background: var(--np-accent);
          color: var(--np-on-accent);
          box-shadow: 0 0 0 1px var(--np-accent);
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
          color: var(--np-accent);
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
          background: var(--np-bar-fill);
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
          color: var(--np-accent);
          background: var(--np-accent-soft);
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
          background: var(--np-accent-soft);
        }
        .person-option.selected {
          font-weight: 600;
          color: var(--np-accent);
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
          color: var(--np-accent);
          border-color: var(--np-accent);
        }
.ingredients-drawer-backdrop {position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45); z-index: 101}
.ingredients-drawer-content {position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 360px; max-width: 92vw; max-height: 80vh; overflow-y: auto; box-sizing: border-box; background: var(--card-background-color, #1c1c1c); border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.15)); border-radius: 12px; padding: 24px; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45); z-index: 102; color: var(--primary-text-color, #fff)}
:host([light]) .ingredients-drawer-content {background: var(--card-background-color, #ffffff); border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.14)); box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18); color: var(--primary-text-color, #212121)}
.ingredients-drawer-header {display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.2))}
:host([light]) .ingredients-drawer-header {border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.14))}
.ingredients-drawer-header h2 {margin: 0; font-size: 18px; font-weight: 500}
.ingredients-list {margin-bottom: 16px}
.ingredients-hint {font-size: 12px; color: var(--secondary-text-color, #888); margin-bottom: 12px}
:host([light]) .ingredients-hint {color: var(--secondary-text-color, #666)}
.ingredients-list li {display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.2)); font-size: 13px}
:host([light]) .ingredients-list li {border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.14))}
.ingredients-list .ingredient-label {flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; cursor: pointer}
.ingredients-list .ingredient-label input[type="checkbox"] {flex-shrink: 0; width: 16px; height: 16px; margin: 0; cursor: pointer; accent-color: var(--np-accent)}
.ingredients-list .ingredient-text {flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis}
.ingredients-list li.excluded .ingredient-text {color: var(--secondary-text-color, #888)}
.ingredients-list li.ingredients-input-li {border-bottom: none; padding-bottom: 0}
.ingredients-list .clear-btn {background: transparent; border: none; color: var(--secondary-text-color, #aaa); cursor: pointer; font-size: 12px; padding: 2px 6px; border-radius: 4px}
:host([light]) .ingredients-list .clear-btn {color: var(--secondary-text-color, #666)}
.ingredients-list .clear-btn:hover {color: var(--error-color, #f44336)}
.ingredients-input-row {display: flex; gap: 8px; align-items: center}
.ingredients-input-row input,
.ingredients-list .ingredients-input-li input {flex: 1; min-width: 0; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.2)); background: var(--secondary-background-color, rgba(255, 255, 255, 0.06)); color: var(--primary-text-color, #fff); font-size: 13px; outline: none}
:host([light]) .ingredients-input-row input,
:host([light]) .ingredients-list .ingredients-input-li input {border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.18)); background: var(--secondary-background-color, rgba(0, 0, 0, 0.03)); color: var(--primary-text-color, #212121)}
.ingredients-input-row input:focus,
.ingredients-list .ingredients-input-li input:focus {border-color: var(--np-accent); box-shadow: 0 0 0 2px var(--np-accent-ring)}
.ingredients-input-row .icon-btn {padding: 8px 10px}</style>
      <div class="toolbar">
        <div class="title-group">
          <h1>NextPlate</h1>
          <span class="week-badge" id="week-badge"></span>
        </div>
        <div class="nav">
          <button id="prev-week" class="icon-btn" title="${this._t("prevWeek")}" aria-label="${this._t("prevWeek")}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
            </svg>
          </button>
          <button id="today-btn">${this._t("today")}</button>
          <button id="next-week" class="icon-btn" title="${this._t("nextWeek")}" aria-label="${this._t("nextWeek")}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
            </svg>
          </button>
          <button id="history-btn" class="icon-btn" title="${this._t("mealStash")}" aria-label="${this._t("mealStash")}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
            </svg>
          </button>
          <button id="stats-btn" class="icon-btn" title="${this._t("statistics")}" aria-label="${this._t("statistics")}">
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
          <h2>${this._t("mealStash")}</h2>
          <button class="clear-btn" id="history-close" title="${this._t("close")}">×</button>
        </div>
        <input type="text" id="history-search" placeholder="${this._t("filterMeals")}" />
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
    let lunchCount = 0;
    let dinnerCount = 0;
    let fullDays = 0;
    let plannedDays = 0;
    let carryOvers = 0;
    let carryOverEligible = 0;

    const dishCounts = new Map();
    const dishLabels = new Map();
    const weekdayCounts = [0, 0, 0, 0, 0, 0, 0]; // Mon..Sun
    const monthCounts = new Map();
    const personCounts = new Map();
    let householdMeals = 0;
    const personsList = this._getPersons();

    for (const [iso, dayMeals] of entries) {
      const m = (dayMeals?.lunch || "").trim();
      const a = (dayMeals?.dinner || "").trim();
      const mExtra = dayMeals?.lunch_extra || [];
      const aExtra = dayMeals?.dinner_extra || [];
      if (!m && !a && mExtra.length === 0 && aExtra.length === 0) continue;

      plannedDays++;
      if (m && a) fullDays++;

      const d = new Date(`${iso}T00:00:00`);
      const wd = (d.getDay() + 6) % 7; // 0=Mon .. 6=Sun
      const monthKey = iso.slice(0, 7);

      const allSlotItems = [
        ...(m ? [{ slot: "lunch", val: m, persons: dayMeals?.lunch_persons || [] }] : []),
        ...mExtra.map((x) => ({ slot: "lunch", val: (x.meal || "").trim(), persons: x.persons || [] })),
        ...(a ? [{ slot: "dinner", val: a, persons: dayMeals?.dinner_persons || [] }] : []),
        ...aExtra.map((x) => ({ slot: "dinner", val: (x.meal || "").trim(), persons: x.persons || [] })),
      ];

      for (const { slot, val, persons } of allSlotItems) {
        if (!val) continue;
        totalMeals++;
        if (slot === "lunch") lunchCount++;
        else dinnerCount++;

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
        const nextLunch = (this._meals[nextIso]?.lunch || "").trim();
        if (nextLunch && nextLunch.toLowerCase() === a.toLowerCase()) {
          carryOvers++;
        }
      }
    }

    // Streaks (consecutive planned days)
    const plannedSet = new Set(
      entries
        .filter(([, dm]) => (dm?.lunch || "").trim() || (dm?.dinner || "").trim())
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

    // 2024-01-01 was a Monday; index 0..6 matches weekdayCounts (Mon..Sun).
    const weekdays = Array.from({ length: 7 }, (_, i) =>
      new Date(2024, 0, 1 + i).toLocaleDateString(this._locale(), { weekday: "long" })
    );
    const formatMonth = (key) => {
      const [year, month] = key.split("-").map(Number);
      return new Date(year, month - 1, 1).toLocaleDateString(this._locale(), {
        month: "short",
        year: "numeric",
      });
    };
    const maxWd = Math.max(...weekdayCounts, 1);

    const months = Array.from(monthCounts.entries()).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 6);
    const maxMonth = Math.max(...months.map((m) => m[1]), 1);

    const renderBars = (rows, maxVal) =>
      rows.length
        ? rows
            .map(
              ([label, val, sub]) => `
          <div class="bar-row">
            <span class="bar-label" title="${this._escapeHtml(label)}">${this._escapeHtml(label)}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round((val / maxVal) * 100)}%"></div></div>
            <span class="bar-val">${this._escapeHtml(sub || val)}</span>
          </div>`
            )
            .join("")
        : `<div class="kpi-sub">${this._t("noDataYet")}</div>`;

    container.innerHTML = `
      <div class="stats-header">
        <h2>${this._t("statsTitle")}</h2>
      </div>
      <div class="stats-kpis">
        <div class="kpi-card">
          <span class="kpi-label">${this._t("totalMeals")}</span>
          <span class="kpi-value">${totalMeals}</span>
          <span class="kpi-sub">${this._t("lunchDinnerCounts", { lunch: lunchCount, dinner: dinnerCount, lunchLabel: this._t("lunchWord", { n: lunchCount }), dinnerLabel: this._t("dinnerWord", { n: dinnerCount }) })}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${this._t("plannedDays")}</span>
          <span class="kpi-value">${plannedDays}</span>
          <span class="kpi-sub">${this._t("completeDays", { n: fullDays, pct: fullDaysPct })}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${this._t("distinctMeals")}</span>
          <span class="kpi-value">${uniqueDishes}</span>
          <span class="kpi-sub">${this._t("diversity", { pct: diversityPct })}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${this._t("carryOverRate")}</span>
          <span class="kpi-value">${carryPct}%</span>
          <span class="kpi-sub">${this._t("carryOverOf", { n: carryOvers, total: carryOverEligible })}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${this._t("planningStreak")}</span>
          <span class="kpi-value">${currentStreak}d</span>
          <span class="kpi-sub">${this._t("streakRecord", { n: longestStreak })}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${this._t("mealStash")}</span>
          <span class="kpi-value">${historyCount}</span>
          <span class="kpi-sub">${this._t("savedSuggestions")}</span>
        </div>
      </div>
      <div class="stats-sections">
        <div class="stats-card">
          <h3>${this._t("topMeals")}</h3>
          ${renderBars(
            topDishes.map(([k, c]) => [dishLabels.get(k), c, `${c}× (${Math.round((c / (totalMeals || 1)) * 100)}%)`]),
            maxDish
          )}
        </div>
        <div class="stats-card">
          <h3>${this._t("weekdayDistribution")}</h3>
          ${renderBars(
            weekdays.map((name, i) => [name, weekdayCounts[i], `${weekdayCounts[i]}×`]),
            maxWd
          )}
        </div>
        <div class="stats-card">
          <h3>${this._t("monthlyTrend")}</h3>
          ${renderBars(
            months.map(([m, c]) => [formatMonth(m), c, this._t("mealsCount", { n: c })]),
            maxMonth
          )}
        </div>
        <div class="stats-card">
          <h3>${this._t("peopleDistribution")}</h3>
          ${renderBars(
            [
              [this._t("household"), householdMeals, `${householdMeals}×`],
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

  _getDormantMeals(items) {
    const lastByDish = new Map();
    for (const [iso, day] of Object.entries(this._meals)) {
      if (!day || typeof day !== "object") continue;
      const names = [
        day.lunch,
        day.dinner,
        ...(day.lunch_extra || []).map((x) => x?.meal),
        ...(day.dinner_extra || []).map((x) => x?.meal),
      ];
      for (const name of names) {
        const key = (name || "").trim().toLowerCase();
        if (!key) continue;
        if (!lastByDish.has(key) || iso > lastByDish.get(key)) lastByDish.set(key, iso);
      }
    }
    const todayMs = new Date(this._formatIso(this._getToday())).getTime();
    const dormant = [];
    for (const meal of items) {
      const last = lastByDish.get(meal.toLowerCase());
      if (!last) {
        dormant.push({ meal, days: null });
        continue;
      }
      const days = Math.round((todayMs - new Date(last).getTime()) / 86400000);
      if (days > 30) dormant.push({ meal, days });
    }
    dormant.sort(
      (a, b) => (b.days ?? Number.MAX_SAFE_INTEGER) - (a.days ?? Number.MAX_SAFE_INTEGER)
    );
    return dormant;
  }

  _buildHistoryItem(meal, ageLabel = null) {
    const itemRow = document.createElement("div");
    itemRow.className = "history-item";

    const chip = document.createElement("div");
    chip.className = "meal-chip";
    chip.title = this._t("dragToSlot");
    // Pointer-based drag (works on mouse and touch); see _beginDrag().
    chip.addEventListener("pointerdown", (e) => {
      this._beginDrag(e, { dateStr: null, slot: null, meal }, chip);
    });

    const handle = document.createElement("span");
    handle.className = "drag-handle";
    handle.textContent = "⋮⋮";

    const textEl = document.createElement("span");
    textEl.className = "meal-text";
    textEl.textContent = meal;

    textEl.addEventListener("click", () => {
      if (this._isClickSuppressed()) return;
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.value = meal;
      const commit = () => this._renameInHistory(meal, editInput.value);
      editInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") editInput.blur();
        else if (e.key === "Escape") {
          editInput.value = meal;
          editInput.blur();
        } else if (e.key === "e" || e.key === "E") {
          e.stopPropagation();
        }
      });
      editInput.addEventListener("blur", commit);
      itemRow.replaceChild(editInput, chip);
      requestAnimationFrame(() => {
        editInput.focus();
        editInput.select();
      });
    });

    chip.appendChild(handle);
    chip.appendChild(textEl);
    if (ageLabel) {
      const ageEl = document.createElement("span");
      ageEl.className = "history-age";
      ageEl.textContent = ageLabel;
      chip.appendChild(ageEl);
    }

    const delBtn = document.createElement("button");
    delBtn.className = "clear-btn";
    delBtn.title = this._t("removeFromStash");
    delBtn.textContent = "×";
    delBtn.addEventListener("click", () => {
      this._removeFromHistory(meal);
    });

    itemRow.appendChild(chip);
    itemRow.appendChild(delBtn);
    return itemRow;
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
      empty.textContent = query ? this._t("noMatchingMeals") : this._t("noSavedMeals");
      listEl.appendChild(empty);
      return;
    }

    if (!query) {
      const dormant = this._getDormantMeals(items);
      if (dormant.length > 0) {
        const title = document.createElement("div");
        title.className = "history-section-title";
        title.textContent = this._t("longTimeAgo");
        listEl.appendChild(title);
        const dormantNames = new Set();
        for (const { meal, days } of dormant) {
          dormantNames.add(meal);
          const age = days === null ? this._t("neverPlanned") : this._t("daysAgo", { n: days });
          listEl.appendChild(this._buildHistoryItem(meal, age));
        }
        for (const meal of items) {
          if (!dormantNames.has(meal)) listEl.appendChild(this._buildHistoryItem(meal));
        }
        return;
      }
    }

    for (const meal of items) {
      listEl.appendChild(this._buildHistoryItem(meal));
    }
  }

  _renderDays() {
    const weekBadge = this.shadowRoot.getElementById("week-badge");
    if (weekBadge) {
      weekBadge.textContent = this._t("week", {
        week: this._getIsoWeek(this._addDays(this._startDate, 1)),
      });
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
          ${isToday ? `<span class="today-badge">${this._t("today")}</span>` : ""}
        </div>
      `;

      card.appendChild(this._createSlotRow(iso, "lunch", this._t("lunch"), dayMeals.lunch || "", dayMeals.lunch_persons || [], dayMeals.lunch_extra || []));
      card.appendChild(this._createSlotRow(iso, "dinner", this._t("dinner"), dayMeals.dinner || "", dayMeals.dinner_persons || [], dayMeals.dinner_extra || []));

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
      addMealBtn.title = this._t("addAnotherMeal");
      addMealBtn.setAttribute("aria-label", this._t("addAnotherMeal"));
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

    // Drop target metadata for the pointer-based drag (see _beginDrag).
    wrapper.__npTarget = { dateStr, slot, value };

    let lastSaved = value;

    const createInput = (initialValue, autoFocus = false) => {
      const input = document.createElement("input");
      input.setAttribute("autocomplete", "off");
      input.type = "text";
      input.setAttribute("list", "meal-suggestions");
      input.value = initialValue;
      input.placeholder = this._t(slot === "lunch" ? "planLunch" : "planDinner");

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
        } else if (e.key === "e" || e.key === "E") {
          // Prevent Home Assistant entity search from opening
          e.stopPropagation();
        }
      });
      this._clearDatalistFilterOnFocus(input);
      input.addEventListener("blur", commit);
      // Do NOT commit on every "input" event: that saved each keystroke
      // ("P", "Pa", "Pas", …) and re-rendered the grid while typing.
      // "change" fires when a suggestion is picked from the datalist (and
      // when the field loses focus with a changed value), so a picked meal
      // is still saved immediately.
      input.addEventListener("change", commit);
      // Picking a datalist suggestion does not always fire "change" (iOS
      // Safari), which made a second tap necessary. A value that matches a
      // saved meal exactly counts as picked and is saved right away.
      input.addEventListener("input", () => {
        const typed = input.value.trim();
        if (!typed || typed === lastSaved.trim()) return;
        if (!this._isSavedMeal(typed)) return;
        lastSaved = typed;
        this._saveMeal(dateStr, slot, typed);
      });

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
      chip.title = this._t("dragOrEdit");
      // Pointer-based drag (works on mouse and touch); see _beginDrag().
      chip.addEventListener("pointerdown", (e) => {
        this._beginDrag(e, { dateStr, slot, meal: value }, chip);
      });

      const handle = document.createElement("span");
      handle.className = "drag-handle";
      handle.textContent = "⋮⋮";

      const textEl = document.createElement("span");
      textEl.className = "meal-text";
      textEl.textContent = value;

      textEl.addEventListener("click", () => {
        if (this._isClickSuppressed()) return;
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
    clearBtn.title = this._t("delete");
    clearBtn.textContent = "×";
    clearBtn.addEventListener("mousedown", (e) => e.preventDefault());
    clearBtn.addEventListener("click", () => {
      lastSaved = "";
      this._deleteMeal(dateStr, slot);
    });

    row.appendChild(personSlot);
    row.appendChild(clearBtn);

    const ingredientsBtn = document.createElement("button");
    ingredientsBtn.type = "button";
    ingredientsBtn.className = "clear-btn";
    ingredientsBtn.title = this._t("ingredients");
    ingredientsBtn.setAttribute("aria-label", this._t("ingredients"));
    ingredientsBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16,10L15.8,11H13.5A0.5,0.5 0 0,0 13,11.5A0.5,0.5 0 0,0 13.5,12H15.6L14.6,17H12.5A0.5,0.5 0 0,0 12,17.5A0.5,0.5 0 0,0 12.5,18H14.4L14,20A2,2 0 0,1 12,22A2,2 0 0,1 10,20L9,15H10.5A0.5,0.5 0 0,0 11,14.5A0.5,0.5 0 0,0 10.5,14H8.8L8,10C8,8.8 8.93,7.77 10.29,7.29L8.9,5.28C8.59,4.82 8.7,4.2 9.16,3.89C9.61,3.57 10.23,3.69 10.55,4.14L11,4.8V3A1,1 0 0,1 12,2A1,1 0 0,1 13,3V5.28L14.5,3.54C14.83,3.12 15.47,3.07 15.89,3.43C16.31,3.78 16.36,4.41 16,4.84L13.87,7.35C15.14,7.85 16,8.85 16,10Z"/></svg>';
    ingredientsBtn.addEventListener("mousedown", (e) => e.preventDefault());
    ingredientsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this._openIngredientsPopup(dateStr, slot, value, assignedPersons);
    });
    row.appendChild(ingredientsBtn);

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
      exChip.title = this._t("dragOrEdit");
      // Pointer-based drag (works on mouse and touch); see _beginDrag().
      exChip.addEventListener("pointerdown", (e) => {
        this._beginDrag(e, { dateStr, slot, meal: extra.meal, extraIdx: idx }, exChip);
      });

      const exHandle = document.createElement("span");
      exHandle.className = "drag-handle";
      exHandle.textContent = "⋮⋮";
      exChip.appendChild(exHandle);

      const exText = document.createElement("span");
      exText.className = "meal-text";
      exText.textContent = extra.meal;
      exText.addEventListener("click", () => {
        if (this._isClickSuppressed()) return;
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
          } else if (e.key === "e" || e.key === "E") {
            e.stopPropagation();
          }
        });
        this._clearDatalistFilterOnFocus(editInput);
        editInput.addEventListener("blur", commit);
        // Picking a suggestion does not always fire "change" (iOS Safari):
        // an exact match with a saved meal commits right away.
        editInput.addEventListener("input", () => {
          const typed = editInput.value.trim();
          if (!typed || typed === extra.meal.trim()) return;
          if (!this._isSavedMeal(typed)) return;
          commit();
        });
        exRow.replaceChild(editInput, exChip);
        requestAnimationFrame(() => {
          editInput.focus();
          editInput.select();
        });
      });

      exChip.appendChild(exText);

      const exDel = document.createElement("button");
      exDel.className = "clear-btn";
      exDel.title = this._t("delete");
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
      extraInput.placeholder = names ? this._t("mealFor", { names }) : this._t("anotherMeal");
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
        } else if (e.key === "e" || e.key === "E") {
          e.stopPropagation();
        }
      });
      extraInput.addEventListener("blur", commitExtra);
      // Picking a suggestion does not always fire "change" (iOS Safari):
      // an exact match with a saved meal commits right away.
      extraInput.addEventListener("input", () => {
        const typed = extraInput.value.trim();
        if (!typed) return;
        if (!this._isSavedMeal(typed)) return;
        commitExtra();
      });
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
      pendingCancel.title = this._t("cancel");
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

  _sameIngredient(a, b) {
    return (a || "").trim().toLowerCase() === (b || "").trim().toLowerCase();
  }

  _escapeHtml(value) {
    return String(value ?? "").replace(
      /[&<>"']/g,
      (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
    );
  }

  async _writeToTodoList(ingredients) {
    if (!this._hass) return;
    const targetId = this._todoList;
    // The to-do list is chosen in the integration options; until one is set,
    // nothing is written (never guess between the user's lists).
    if (!targetId) {
      console.warn("NextPlate: no to-do list configured; skipping ingredient sync");
      return;
    }
    if (!this._hass.states?.[targetId]) {
      console.warn(`NextPlate: configured to-do list ${targetId} not found`);
      return;
    }
    // Collect existing todo items via the todo.get_items service.
    // get_items is a "response only" service: it must be called with
    // returnResponse = true and the entity target passed separately.
    let items = [];
    try {
      const result = await this._hass.callService(
        "todo",
        "get_items",
        {},
        { entity_id: targetId },
        true,
        true
      );
      if (result && typeof result === "object") {
        if (Array.isArray(result.items)) {
          items.push(...result.items);
        } else {
          for (const key of Object.keys(result)) {
            const list = result[key];
            if (list && Array.isArray(list.items)) {
              items.push(...list.items);
            }
          }
        }
      }
    } catch (err) {
      console.error("Failed to get todo items:", err);
    }
    for (const ingredient of ingredients) {
      const alreadyExists = items.some((item) =>
        this._sameIngredient(ingredient, item.summary || "")
      );
      if (!alreadyExists) {
        try {
          await this._hass.callService(
            "todo",
            "add_item",
            { item: ingredient },
            { entity_id: targetId },
            true,
            false
          );
        } catch (err) {
          console.error("Failed to add todo item:", err);
        }
      }
    }
  }

  _openIngredientsPopup(dateStr, slot) {
    // Load current ingredients for this date and slot
    const dayData = this._meals[dateStr] || {};
    let ingredients = Array.isArray(dayData[`${slot}_ingredients`])
      ? dayData[`${slot}_ingredients`].slice()
      : [];

    // Build the popup drawer
    const backdrop = document.createElement("div");
    backdrop.className = "ingredients-drawer-backdrop";

    const content = document.createElement("div");
    content.className = "ingredients-drawer-content";
    content.innerHTML = `
      <div class="ingredients-drawer-header">
        <h2>${this._t("ingredients")}</h2>
        <button class="clear-btn" id="ingredients-close">×</button>
      </div>
      <div class="ingredients-hint" id="ingredients-hint"></div>
      <div class="ingredients-list" id="ingredients-list"></div>
      <div class="ingredients-input-row">
        <input type="text" id="ingredients-new" autocomplete="off" placeholder="${this._t("addIngredient")}" />
        <button class="icon-btn" id="ingredients-confirm" title="${this._t("confirm")}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
          </svg>
        </button>
      </div>
    `;

    const listEl = content.querySelector("#ingredients-list");
    const inputEl = content.querySelector("#ingredients-new");
    const confirmBtn = content.querySelector("#ingredients-confirm");
    const closeBtn = content.querySelector("#ingredients-close");
    const hintEl = content.querySelector("#ingredients-hint");

    // Warn when no to-do list is selected in the integration options, so the
    // ticked ingredients are not silently dropped. Refresh the setting first
    // (it may have changed since the last panel event).
    const renderTodoHint = () => {
      hintEl.textContent = this._todoList ? "" : this._t("todoNoList");
      hintEl.style.display = this._todoList ? "none" : "";
    };
    renderTodoHint();
    this._loadSettings().then(renderTodoHint);

    // Persist right away on every change (panel-wide behaviour): closing the
    // popup never discards ingredients that were already added.
    const persist = () =>
      this._setSlotIngredients(dateStr, slot, ingredients.slice());

    // Ingredients that stay saved on the meal but are skipped when writing
    // to the to-do list (unchecked in the popup).
    const skipTodo = new Set();

    // Take over whatever is typed in the field (used by Enter, the confirm
    // button and by closing, so a typed-but-not-confirmed ingredient is kept).
    const addTyped = () => {
      const val = inputEl.value.trim();
      if (!val) return false;
      inputEl.value = "";
      if (ingredients.some((x) => this._sameIngredient(val, x))) return false;
      ingredients.push(val);
      renderList();
      return true;
    };

    // Render the ingredient list; the input row is always the last bullet.
    // Each saved ingredient is a checkbox: unchecked = keep it on the meal
    // but do not write it to the to-do list.
    const renderList = () => {
      listEl.innerHTML = "";
      ingredients.forEach((ing, idx) => {
        const li = document.createElement("li");
        li.className = "ingredient";

        const label = document.createElement("label");
        label.className = "ingredient-label";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = !skipTodo.has(ing);
        checkbox.title = this._t("writeToTodo");
        checkbox.setAttribute("aria-label", this._t("writeToTodo"));
        const text = document.createElement("span");
        text.className = "ingredient-text";
        text.textContent = ing;
        label.appendChild(checkbox);
        label.appendChild(text);
        li.appendChild(label);
        const syncExcluded = () => {
          if (checkbox.checked) skipTodo.delete(ing);
          else skipTodo.add(ing);
          li.classList.toggle("excluded", !checkbox.checked);
        };
        syncExcluded();
        checkbox.addEventListener("change", syncExcluded);

        const removeBtn = document.createElement("button");
        removeBtn.className = "clear-btn";
        removeBtn.title = this._t("delete");
        removeBtn.textContent = "×";
        removeBtn.addEventListener("click", () => {
          skipTodo.delete(ing);
          ingredients.splice(idx, 1);
          renderList();
          persist();
        });
        li.appendChild(removeBtn);
        listEl.appendChild(li);
      });
      const inputLi = document.createElement("li");
      inputLi.className = "ingredients-input-li";
      inputLi.appendChild(inputEl);
      listEl.appendChild(inputLi);
    };

    // Confirm: keep the list, write the checked entries to the todo list, then close.
    confirmBtn.addEventListener("click", async () => {
      addTyped();
      await persist();
      const toWrite = ingredients.filter((ing) => !skipTodo.has(ing));
      // The todo list is optional: a failure there must never block saving.
      Promise.resolve(this._writeToTodoList(toWrite)).catch((err) =>
        console.error("NextPlate: todo sync failed", err)
      );
      closeDrawer();
    });

    // Input: pressing Enter adds the typed ingredient (if new)
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        if (addTyped()) persist();
      } else if (e.key === "e" || e.key === "E") {
        // Prevent Home Assistant entity search from opening
        e.stopPropagation();
      }
    });

    const closeDrawer = () => {
      if (addTyped()) persist();
      backdrop.remove();
      content.remove();
      this._ingredientsOpen = false;
    };

    backdrop.addEventListener("click", closeDrawer);
    closeBtn.addEventListener("click", closeDrawer);

    this.shadowRoot.appendChild(backdrop);
    this.shadowRoot.appendChild(content);
    renderList();
  }

}

// Guard against duplicate loads: Home Assistant may execute this module
// twice in the same scoped registry (e.g. after an update while the
// frontend tab stayed open), and a second define() throws.
if (!customElements.get("nextplate-panel")) {
  customElements.define("nextplate-panel", NextPlatePanel);
}
