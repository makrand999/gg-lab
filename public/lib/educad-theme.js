(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory(typeof globalThis !== 'undefined' ? globalThis : null);
  } else {
    root.EduCADTheme = factory(root);
  }
})(typeof window !== 'undefined' ? window : globalThis, function (root) {
  'use strict';

  var STORAGE_KEY = 'educad_appearance_v1';
  var doc = root && root.document ? root.document : null;
  var documentElement = doc ? doc.documentElement : null;
  var value = 'light';
  var listeners = [];

  var LIGHT = {
    ink: '#0f172a',
    inkSoft: '#1e293b',
    strong: '#334155',
    construction: '#475569',
    muted: '#64748b',
    faint: '#94a3b8',
    grid: '#e2e8f0',
    sampleLine: '#e2e8f0',
    accent: '#0284c7',
    accentAlt: '#06b6d4',
    select: '#f59e0b',
    warm: '#b45309',
    warmStrong: '#b7793a',
    draftingLine: '#58738c',
    viewMuted: '#7d8997',
    viewInspect: '#415c74',
    viewGuide: '#8a9dad',
    viewFrame: '#a8b8c7',
    spatialHpLabel: '#817a6c',
    spatialVpLabel: '#718399',
    spatialHpGuide: '#9a8c72',
    spatialVpGuide: '#7a91ab',
    spatialMarkFill: '#f8fafc',
    spatialHpFill: 'rgba(160, 147, 120, 0.065)',
    spatialHpStroke: 'rgba(142, 132, 110, 0.22)',
    spatialVpFill: 'rgba(120, 148, 175, 0.065)',
    spatialVpStroke: 'rgba(116, 140, 162, 0.22)',
    spatialFrame: 'rgba(90, 105, 123, 0.5)',
    spatialLeader: 'rgba(138, 157, 173, 0.45)',
    spatialLabelBg: 'rgba(248, 250, 252, 0.96)',
    viewLabelBg: 'rgba(248, 250, 252, 0.97)',
    labelHalo: 'rgba(248, 250, 252, 0.95)',
    labelFill: '#0f172a',
    labelLeader: '#475569',
    solidLine: '#1e293b',
    solidVertex: '#0f172a',
    solidSection: '#a64d0f'
  };

  var DARK = {
    ink: '#f1f1f3',
    inkSoft: '#e4e4e7',
    strong: '#d4d4d8',
    construction: '#a1a1aa',
    muted: '#8b8b96',
    faint: '#71717a',
    grid: '#202025',
    sampleLine: '#e4e4e7',
    accent: '#93c5fd',
    accentAlt: '#5eead4',
    select: '#fbbf24',
    warm: '#f0c36d',
    warmStrong: '#d9a452',
    draftingLine: '#a1b5cc',
    viewMuted: '#a1a1aa',
    viewInspect: '#e4e4e7',
    viewGuide: '#7e8694',
    viewFrame: '#323238',
    spatialHpLabel: '#d4c39a',
    spatialVpLabel: '#a1b8d4',
    spatialHpGuide: '#bfa97e',
    spatialVpGuide: '#8ea8c6',
    spatialMarkFill: '#18181b',
    spatialHpFill: 'rgba(212, 195, 154, 0.065)',
    spatialHpStroke: 'rgba(212, 195, 154, 0.24)',
    spatialVpFill: 'rgba(161, 184, 212, 0.065)',
    spatialVpStroke: 'rgba(161, 184, 212, 0.24)',
    spatialFrame: 'rgba(255, 255, 255, 0.22)',
    spatialLeader: 'rgba(161, 161, 170, 0.45)',
    spatialLabelBg: 'rgba(22, 22, 25, 0.94)',
    viewLabelBg: 'rgba(22, 22, 25, 0.94)',
    labelHalo: 'rgba(17, 17, 19, 0.92)',
    labelFill: '#f4f4f6',
    labelLeader: '#a1a1aa',
    solidLine: '#e4e4e7',
    solidVertex: '#f4f4f6',
    solidSection: '#f6ad6d'
  };

  var LIGHT_FACES = { hue: 349, sat: 46, base: 82, range: 13 };
  var DARK_FACES = { hue: 220, sat: 10, base: 20, range: 16 };

  function normalize(next) {
    return next === 'dark' ? 'dark' : 'light';
  }

  function palette() {
    return value === 'dark' ? DARK : LIGHT;
  }

  function color(name, fallback) {
    var table = palette();
    if (Object.prototype.hasOwnProperty.call(table, name)) return table[name];
    return fallback === undefined ? name : fallback;
  }

  function faceShading() {
    return value === 'dark' ? DARK_FACES : LIGHT_FACES;
  }

  function onChange(fn) {
    if (typeof fn !== 'function') return function () {};
    listeners.push(fn);
    return function () {
      var index = listeners.indexOf(fn);
      if (index !== -1) listeners.splice(index, 1);
    };
  }

  function notify(previous) {
    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i](value, previous);
      } catch (err) {}
    }
  }

  function readPreference() {
    try {
      return normalize(root.localStorage.getItem(STORAGE_KEY));
    } catch (err) {
      return 'light';
    }
  }

  function syncControls() {
    if (!doc) return;
    var group = doc.getElementById('settings-appearance');
    if (!group) return;
    var buttons = group.querySelectorAll('[data-appearance]');
    for (var i = 0; i < buttons.length; i++) {
      var pressed = buttons[i].getAttribute('data-appearance') === value;
      buttons[i].setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
  }

  function apply(next, persist) {
    var previous = value;
    value = normalize(next);
    if (documentElement) {
      documentElement.setAttribute('data-educad-theme', value);
    }
    if (persist) {
      try {
        root.localStorage.setItem(STORAGE_KEY, value);
      } catch (err) {}
    }
    syncControls();
    if (previous !== value) {
      notify(previous);
    }
    return value;
  }

  function init() {
    if (!doc) return;
    var group = doc.getElementById('settings-appearance');
    if (group) {
      group.addEventListener('click', function (event) {
        var target = event.target;
        var button = target && typeof target.closest === 'function' ?
          target.closest('[data-appearance]') : null;
        if (!button || !group.contains(button)) return;
        apply(button.getAttribute('data-appearance'), true);
      });
    }
    var reset = doc.getElementById('settings-reset');
    if (reset) reset.addEventListener('click', function () {
      apply('light', true);
    });
    syncControls();
  }

  apply(readPreference(), false);

  if (root && typeof root.addEventListener === 'function') {
    root.addEventListener('storage', function (event) {
      if (event.key === STORAGE_KEY) apply(normalize(event.newValue), false);
    });
  }

  if (doc && doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return {
    color: color,
    faceShading: faceShading,
    onChange: onChange
  };
});
