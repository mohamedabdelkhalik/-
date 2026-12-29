// ---------------------------------------------------------------------------
// Players and progress
// ---------------------------------------------------------------------------
// Every player has their own name, their own stars and their own record of what
// they got right and wrong. The record drives the order the items come back in:
// an item he just missed comes back soon and often, an item he has answered
// right several times in a row comes back rarely. All of it lives in
// localStorage, so it survives closing the app.
//
// An "item" here is whatever a round asks about: a colour, an animal, a number,
// a letter, a word, or the concept behind one quiz card (the tens, odd/even...).
// Each one is stored as { c: category, l: label, r: rights, w: wrongs,
// box: 0-5 mastery, last: timestamp }.
(function () {
  'use strict';

  const PLAYERS_KEY = 'hamza_players_v1';
  const STATE_PREFIX = 'hamza_state_v1_';
  const LEGACY_STARS_KEY = 'hamza_stars';
  const MAX_BOX = 5;        // 5 = answered right five times in a row, 0 = just missed it
  const FRESH_WEIGHT = 6;   // an item never seen yet sits in the middle of the ladder

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Full or blocked storage must never stop the game.
    }
  }

  function newPlayerId() {
    return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  // --- players -------------------------------------------------------------

  function loadPlayers() {
    let data = readJSON(PLAYERS_KEY, null);
    if (!data || !Array.isArray(data.list) || !data.list.length) {
      data = { active: 'p1', list: [{ id: 'p1', name: 'حمزة', created: Date.now() }] };
      writeJSON(PLAYERS_KEY, data);
    }
    if (!data.list.some((p) => p.id === data.active)) {
      data.active = data.list[0].id;
      writeJSON(PLAYERS_KEY, data);
    }
    return data;
  }

  function savePlayers(data) {
    writeJSON(PLAYERS_KEY, data);
    return data;
  }

  function activePlayerId() {
    return loadPlayers().active;
  }

  function activePlayer() {
    const data = loadPlayers();
    return data.list.find((p) => p.id === data.active) || data.list[0];
  }

  function setActive(playerId) {
    const data = loadPlayers();
    if (!data.list.some((p) => p.id === playerId)) return activePlayer();
    data.active = playerId;
    savePlayers(data);
    return activePlayer();
  }

  // Returns the new player, or null when the name is empty or already used.
  function addPlayer(name) {
    const clean = String(name == null ? '' : name).trim().replace(/\s+/g, ' ').slice(0, 20);
    if (!clean) return null;
    const data = loadPlayers();
    if (data.list.some((p) => p.name === clean)) return null;
    const player = { id: newPlayerId(), name: clean, created: Date.now() };
    data.list.push(player);
    data.active = player.id;
    savePlayers(data);
    return player;
  }

  // The first player is the one the app shipped with: never delete it, and
  // never leave the list empty.
  function deletePlayer(playerId) {
    const data = loadPlayers();
    if (data.list.length <= 1) return false;
    const index = data.list.findIndex((p) => p.id === playerId);
    if (index < 0 || data.list[index].id === 'p1') return false;
    data.list.splice(index, 1);
    if (data.active === playerId) data.active = data.list[0].id;
    savePlayers(data);
    try {
      localStorage.removeItem(STATE_PREFIX + playerId);
    } catch (err) {
      // nothing to do: the record simply stays behind unused
    }
    return true;
  }

  // --- one player's record -------------------------------------------------

  function emptyState(playerId) {
    return { playerId, stars: 0, totals: { r: 0, w: 0 }, items: {} };
  }

  function state(playerId) {
    const id = playerId || activePlayerId();
    const saved = readJSON(STATE_PREFIX + id, null);
    if (saved && typeof saved === 'object') {
      if (!saved.items) saved.items = {};
      if (!saved.totals) saved.totals = { r: 0, w: 0 };
      if (typeof saved.stars !== 'number') saved.stars = 0;
      saved.playerId = id;
      return saved;
    }
    // First run after this build: the stars the app already collected belong to
    // the player it shipped with, so carry them over once.
    const fresh = emptyState(id);
    if (id === 'p1') {
      const legacy = Number(localStorage.getItem(LEGACY_STARS_KEY) || 0);
      if (legacy > 0) fresh.stars = legacy;
      try {
        localStorage.removeItem(LEGACY_STARS_KEY);
      } catch (err) {
        // leaving it behind only means the migration can run again
      }
    }
    writeJSON(STATE_PREFIX + id, fresh);
    return fresh;
  }

  function saveState(snapshot) {
    writeJSON(STATE_PREFIX + snapshot.playerId, snapshot);
  }

  function stars(playerId) {
    return state(playerId).stars || 0;
  }

  function addStar(playerId) {
    const snapshot = state(playerId);
    snapshot.stars = (snapshot.stars || 0) + 1;
    saveState(snapshot);
    return snapshot.stars;
  }

  // item = { key, label, category }
  function record(item, correct) {
    if (!item || !item.key) return;
    const snapshot = state();
    const key = item.key;
    const previous = snapshot.items[key];
    const rec = previous || { c: item.category || '', l: item.label || key, r: 0, w: 0, box: 0, last: 0 };
    if (item.label) rec.l = item.label;
    if (item.category) rec.c = item.category;
    if (correct) {
      rec.r = (rec.r || 0) + 1;
      rec.box = Math.min(MAX_BOX, (rec.box || 0) + 1);
      snapshot.totals.r = (snapshot.totals.r || 0) + 1;
    } else {
      rec.w = (rec.w || 0) + 1;
      rec.box = 0;
      snapshot.totals.w = (snapshot.totals.w || 0) + 1;
    }
    rec.last = Date.now();
    snapshot.items[key] = rec;
    saveState(snapshot);
  }

  // How likely an item is to be the next question: the less he knows it, the
  // more often it comes back. box 0 -> 32, box 1 -> 16 ... box 5 -> 1.
  function weightOf(key, playerId) {
    const rec = state(playerId).items[key];
    if (!rec || (!rec.r && !rec.w)) return FRESH_WEIGHT;
    const box = Math.max(0, Math.min(MAX_BOX, rec.box || 0));
    const ladder = Math.pow(2, MAX_BOX - box);
    // The more often he missed it, the more often it comes back on top of the
    // ladder: an item he keeps getting wrong beats one he missed once.
    return ladder * (1 + Math.min(rec.w || 0, 5) * 0.75);
  }

  function pickWeighted(items, keyOf, playerId) {
    if (!items || !items.length) return null;
    const weights = items.map((item) => weightOf(keyOf(item), playerId));
    const total = weights.reduce((sum, w) => sum + w, 0);
    if (!total) return items[Math.floor(Math.random() * items.length)];
    let roll = Math.random() * total;
    for (let i = 0; i < items.length; i++) {
      roll -= weights[i];
      if (roll <= 0) return items[i];
    }
    return items[items.length - 1];
  }

  // The item in this category he most needs to see again, or null when there is
  // nothing he has got wrong. excludeKey keeps the same item from being asked
  // twice in a row.
  function dueKey(category, excludeKey) {
    const items = state().items;
    let best = null;
    let bestScore = 0;
    Object.keys(items).forEach((key) => {
      const rec = items[key];
      if (!rec || rec.c !== category || !rec.w) return;
      if (excludeKey && key === excludeKey) return;
      const score = rec.w - (rec.r || 0) * 0.5;
      if (score <= 0) return;
      if (score > bestScore || (score === bestScore && best && (rec.last || 0) < (items[best].last || 0))) {
        best = key;
        bestScore = score;
      }
    });
    return best;
  }

  function summary(playerId) {
    const snapshot = state(playerId);
    const right = snapshot.totals.r || 0;
    const wrong = snapshot.totals.w || 0;
    const answered = right + wrong;
    return {
      stars: snapshot.stars || 0,
      right,
      wrong,
      answered,
      accuracy: answered ? Math.round((right / answered) * 100) : 0,
      items: Object.keys(snapshot.items).length
    };
  }

  // What he gets wrong most, worst first.
  function weakItems(playerId, limit) {
    const snapshot = state(playerId);
    const list = Object.keys(snapshot.items)
      .map((key) => {
        const rec = snapshot.items[key];
        return {
          key,
          label: rec.l || key,
          category: rec.c || '',
          right: rec.r || 0,
          wrong: rec.w || 0,
          box: rec.box || 0
        };
      })
      .filter((rec) => rec.wrong > 0)
      .sort((a, b) => (b.wrong - b.right) - (a.wrong - a.right) || b.wrong - a.wrong || a.right - b.right);
    return limit ? list.slice(0, limit) : list;
  }

  window.GameProgress = {
    loadPlayers,
    activePlayer,
    activePlayerId,
    setActive,
    addPlayer,
    deletePlayer,
    stars,
    addStar,
    record,
    weightOf,
    pickWeighted,
    dueKey,
    summary,
    weakItems
  };
})();
