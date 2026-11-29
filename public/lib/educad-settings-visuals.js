(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.EduCADSettingsVisuals = factory();
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  var INSPECTION_3D_DESCRIPTIONS = {
    coordinates: 'Show (x, y, z) coordinates of 3D points',
    planeDistances: 'Height above the Horizontal Plane (HP) and depth in front of the Vertical Plane (VP)',
    lengths: 'True 3D length of an edge in space, not its foreshortened view',
    inclinations: 'True angles \u03b8 (to HP floor) and \u03c6 (to VP wall) of a 3D edge',
    planes: 'Show the translucent HP (floor) and VP (back wall) reference planes',
    guides: 'Drop dashed projector lines from 3D points onto HP and VP',
    labels: 'Show numeric measurement callouts directly on the 3D preview',
    overlay: 'Choose whether measurements appear on the selected item, pinned items, or every item',
    precision: 'Number of digits shown after the decimal point',
    textSize: 'Font size of measurement labels on the 3D preview'
  };

  var SHEET_INSPECTION_DESCRIPTIONS = {
    overlay: 'Choose whether dimensions appear on the selected item, pinned items, or all items',
    view: 'Limit sheet measurements to one orthographic view or show all views',
    precision: 'Number of digits shown after the decimal point',
    textSize: 'Font size of measurement callouts on the 2D sheet',
    points: 'Measure individual points on the drawing sheet',
    lines: 'Measure straight segments and dimension lines',
    curves: 'Measure circles and circular arcs',
    construction: 'Include thin helper, centre, and construction lines in inspection',
    coordinates: 'Show (x, y) sheet coordinates of points and endpoints',
    offsets: 'Distance from the XY ground line and X\u2081Y\u2081 side fold line',
    lengths: 'Projected 2D length of a segment in the active view',
    angles: 'Line angle relative to XY and angular sweep of an arc',
    radii: 'Show radius (R) and diameter (\u00d8) for circles and arcs',
    curveProperties: 'Show circumference (C), area (A), and arc length (s)',
    comparisonDimensions: 'Keep each item\u2019s own size visible alongside the gap between two items',
    components: 'Split a sloped span into its horizontal (\u0394x) and vertical (\u0394y) legs',
    dimensions: 'Draw extension lines and arrows for measured spans',
    links: 'Highlight matching projections of the same point or edge across Front, Top, and Side',
    labels: 'Show numeric measurement tags directly on the 2D sheet'
  };

  var DRAFTING_CAPTIONS = {
    default: 'First-angle layout: Front sits above XY, Top directly below it, and Side folds across X\u2081Y\u2081.',
    view: 'Draw in chooses which orthographic view new strokes belong to, or Auto to detect from cursor position.',
    style: 'Line style follows BIS conventions: thick for visible edges, dashed for hidden, chain for centres.',
    layout: '3 views adds the Side (Profile) projection beside Front, folded across the vertical X\u2081Y\u2081 line.',
    side: 'First-angle side placement: Left side view sits to the right of Front; Right side view sits to the left.'
  };

  var COMMAND_CAPTIONS = {
    default: 'Press / on the sheet to type commands with live geometry preview, suggestions, and history.',
    commandPreview: 'Shows the interpreted geometry live before you press Enter.',
    commandSuggestions: 'Lists matching commands and BIS line-style patterns as you type.',
    commandHistory: 'Use the Up and Down arrow keys to recall and edit earlier commands.'
  };

  function el(tag, attrs, text) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (attrs[key] !== undefined && attrs[key] !== null) {
          node.setAttribute(key, String(attrs[key]));
        }
      });
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function fmt(num, precision) {
    var p = typeof precision === 'number' ? precision : 2;
    return Number(num).toFixed(p);
  }

  function fontScale(textSize) {
    if (textSize >= 15) return 10.6;
    if (textSize >= 13) return 9.6;
    return 8.6;
  }

  function createFigure(className, svgEl, defaultCaption, ariaLabel) {
    var wrap = document.createElement('div');
    wrap.className = 'settings-visual-box ' + className;
    svgEl.setAttribute('role', 'img');
    svgEl.setAttribute('aria-label', ariaLabel);
    svgEl.classList.add('settings-visual-svg');
    var caption = document.createElement('p');
    caption.className = 'settings-visual-caption';
    caption.textContent = defaultCaption;
    wrap.append(svgEl, caption);
    return {
      el: wrap,
      svg: svgEl,
      caption: caption,
      setFocus: function (key, text) {
        if (key) {
          wrap.setAttribute('data-focus', key);
          caption.textContent = text || defaultCaption;
        } else {
          wrap.removeAttribute('data-focus');
          caption.textContent = defaultCaption;
        }
      }
    };
  }

  function createWorkspaceThumb(key) {
    var svg = el('svg', { viewBox: '0 0 76 48', class: 'settings-thumb-svg', 'aria-hidden': 'true' });
    svg.appendChild(el('rect', { x: 1, y: 1, width: 74, height: 46, rx: 6, class: 'sv-bg' }));

    if (key === 'solidPreview') {
      svg.appendChild(el('line', { x1: 7, y1: 24, x2: 37, y2: 24, class: 'sv-axis' }));
      svg.appendChild(el('rect', { x: 11, y: 11, width: 20, height: 9, rx: 1, class: 'sv-shape-dim' }));
      svg.appendChild(el('rect', { x: 11, y: 28, width: 20, height: 9, rx: 1, class: 'sv-shape-dim' }));
      var g = el('g', { class: 'sv-feature' });
      g.appendChild(el('polygon', { points: '56,9 68,16 56,23 44,16', class: 'sv-cube-top' }));
      g.appendChild(el('polygon', { points: '44,16 56,23 56,37 44,30', class: 'sv-cube-left' }));
      g.appendChild(el('polygon', { points: '68,16 56,23 56,37 68,30', class: 'sv-cube-right' }));
      svg.appendChild(g);
    } else if (key === 'sidePanels') {
      svg.appendChild(el('line', { x1: 31, y1: 24, x2: 69, y2: 24, class: 'sv-axis' }));
      svg.appendChild(el('rect', { x: 38, y: 12, width: 22, height: 9, rx: 1, class: 'sv-shape-dim' }));
      svg.appendChild(el('rect', { x: 38, y: 28, width: 22, height: 9, rx: 1, class: 'sv-shape-dim' }));
      var panel = el('g', { class: 'sv-feature' });
      panel.appendChild(el('rect', { x: 5, y: 5, width: 21, height: 38, rx: 3, class: 'sv-accent-fill' }));
      panel.appendChild(el('line', { x1: 9, y1: 13, x2: 22, y2: 13, class: 'sv-accent-stroke' }));
      panel.appendChild(el('line', { x1: 9, y1: 20, x2: 19, y2: 20, class: 'sv-accent-stroke' }));
      panel.appendChild(el('line', { x1: 9, y1: 27, x2: 22, y2: 27, class: 'sv-accent-stroke' }));
      panel.appendChild(el('circle', { cx: 17, cy: 34, r: 2.2, class: 'sv-accent-dot' }));
      panel.appendChild(el('line', { x1: 9, y1: 34, x2: 22, y2: 34, class: 'sv-accent-stroke' }));
      svg.appendChild(panel);
    } else if (key === 'projectionGuides') {
      svg.appendChild(el('line', { x1: 7, y1: 24, x2: 69, y2: 24, class: 'sv-axis' }));
      svg.appendChild(el('text', { x: 10, y: 21, class: 'sv-micro' }, 'XY'));
      var guides = el('g', { class: 'sv-feature' });
      guides.appendChild(el('line', { x1: 32, y1: 11, x2: 32, y2: 37, class: 'sv-guide-accent' }));
      guides.appendChild(el('line', { x1: 54, y1: 11, x2: 54, y2: 37, class: 'sv-guide-accent' }));
      guides.appendChild(el('path', { d: 'M32,20 h4 v4', class: 'sv-tick' }));
      svg.appendChild(guides);
      svg.appendChild(el('line', { x1: 32, y1: 11, x2: 54, y2: 11, class: 'sv-edge-strong' }));
      svg.appendChild(el('line', { x1: 32, y1: 37, x2: 54, y2: 37, class: 'sv-edge-strong' }));
      svg.appendChild(el('circle', { cx: 32, cy: 11, r: 2.2, class: 'sv-dot' }));
      svg.appendChild(el('circle', { cx: 32, cy: 37, r: 2.2, class: 'sv-dot' }));
      svg.appendChild(el('text', { x: 23, y: 12, class: 'sv-micro' }, 'a\u2032'));
      svg.appendChild(el('text', { x: 24, y: 40, class: 'sv-micro' }, 'a'));
    } else if (key === 'showLocusLines') {
      svg.appendChild(el('line', { x1: 7, y1: 35, x2: 69, y2: 35, class: 'sv-axis' }));
      svg.appendChild(el('text', { x: 10, y: 32, class: 'sv-micro' }, 'XY'));
      var locus = el('g', { class: 'sv-feature' });
      locus.appendChild(el('line', { x1: 9, y1: 15, x2: 67, y2: 15, class: 'sv-locus' }));
      locus.appendChild(el('text', { x: 60, y: 12, class: 'sv-micro-accent' }, 'L'));
      svg.appendChild(locus);
      svg.appendChild(el('line', { x1: 20, y1: 28, x2: 46, y2: 15, class: 'sv-edge-strong' }));
      svg.appendChild(el('circle', { cx: 46, cy: 15, r: 2.5, class: 'sv-accent-dot' }));
      svg.appendChild(el('text', { x: 43, y: 11, class: 'sv-micro' }, 'a\u2032'));
    } else if (key === 'coordsHud') {
      svg.appendChild(el('line', { x1: 7, y1: 22, x2: 69, y2: 22, class: 'sv-axis' }));
      svg.appendChild(el('path', { d: 'M22,12 v10 M17,17 h10', class: 'sv-tick' }));
      var hud = el('g', { class: 'sv-feature' });
      hud.appendChild(el('rect', { x: 26, y: 29, width: 44, height: 13, rx: 3, class: 'sv-accent-fill' }));
      hud.appendChild(el('text', { x: 30.5, y: 38.2, class: 'sv-micro-accent' }, 'X 40  Y 25'));
      svg.appendChild(hud);
    } else if (key === 'showDemos') {
      var demos = el('g', { class: 'sv-feature' });
      demos.appendChild(el('rect', { x: 8, y: 8, width: 26, height: 32, rx: 3, class: 'sv-accent-fill' }));
      demos.appendChild(el('polygon', { points: '21,14 29,18.5 21,23 13,18.5', class: 'sv-cube-top' }));
      demos.appendChild(el('polygon', { points: '13,18.5 21,23 21,33 13,28.5', class: 'sv-cube-left' }));
      demos.appendChild(el('polygon', { points: '29,18.5 21,23 21,33 29,28.5', class: 'sv-cube-right' }));
      demos.appendChild(el('line', { x1: 40, y1: 15, x2: 66, y2: 15, class: 'sv-accent-stroke' }));
      demos.appendChild(el('line', { x1: 40, y1: 24, x2: 62, y2: 24, class: 'sv-axis' }));
      demos.appendChild(el('line', { x1: 40, y1: 33, x2: 58, y2: 33, class: 'sv-axis' }));
      svg.appendChild(demos);
    } else if (key === 'showTutorials') {
      var tuts = el('g', { class: 'sv-feature' });
      tuts.appendChild(el('circle', { cx: 18, cy: 16, r: 5.5, class: 'sv-accent-fill' }));
      tuts.appendChild(el('text', { x: 16, y: 18.8, class: 'sv-micro-accent' }, '1'));
      tuts.appendChild(el('line', { x1: 26, y1: 16, x2: 42, y2: 16, class: 'sv-guide-accent' }));
      tuts.appendChild(el('circle', { cx: 50, cy: 16, r: 5.5, class: 'sv-shape-dim' }));
      tuts.appendChild(el('text', { x: 48, y: 18.8, class: 'sv-micro' }, '2'));
      tuts.appendChild(el('rect', { x: 12, y: 28, width: 52, height: 12, rx: 3, class: 'sv-accent-fill' }));
      tuts.appendChild(el('polygon', { points: '35,31 42,34 35,37', class: 'sv-accent-dot' }));
      svg.appendChild(tuts);
    }

    return svg;
  }

  function createDraftingVisual() {
    var svg = el('svg', { viewBox: '0 0 436 138' });
    var fig = createFigure('is-drafting', svg, DRAFTING_CAPTIONS.default, 'Orthographic view layout and BIS line styles preview');

    var STYLES = [
      { code: 'A', name: 'Visible', width: 2.5, dash: '' },
      { code: 'B', name: 'Thin', width: 1.1, dash: '' },
      { code: 'E', name: 'Hidden', width: 1.5, dash: '5 3' },
      { code: 'G', name: 'Centre', width: 1.2, dash: '10 2.5 2 2.5' },
      { code: 'K', name: 'Constr.', width: 1.1, dash: '8 2.5 2 2 2 2.5' }
    ];

    function render(state) {
      svg.replaceChildren();
      var role = state.role || 'AUTO';
      var style = state.style || 'A';
      var three = !!state.three;
      var side = state.side === 'right' ? 'right' : 'left';
      var sideOnLeft = side === 'right';

      svg.appendChild(el('rect', { x: 1, y: 1, width: 434, height: 136, rx: 8, class: 'sv-bg' }));

      var fx = sideOnLeft ? 136 : 24;
      var sx = sideOnLeft ? 22 : 164;
      var foldX = sideOnLeft ? 118 : 146;
      var xyY = 74;

      var layoutG = el('g', { 'data-part': 'layout' });
      layoutG.appendChild(el('line', { x1: 12, y1: xyY, x2: 266, y2: xyY, class: 'sv-axis-strong' }));
      layoutG.appendChild(el('text', { x: 14, y: xyY - 4, class: 'sv-label-muted' }, 'X'));
      layoutG.appendChild(el('text', { x: 257, y: xyY - 4, class: 'sv-label-muted' }, 'Y'));

      var viewG = el('g', { 'data-part': 'view' });
      var frontActive = role === 'ELEVATION' || role === 'AUTO';
      var topActive = role === 'PLAN' || role === 'AUTO';
      var sideActive = three && (role === 'PROFILE' || role === 'AUTO');

      viewG.appendChild(el('rect', {
        x: fx, y: 14, width: 96, height: 52, rx: 4,
        class: frontActive ? 'sv-zone-active' : 'sv-zone'
      }));
      viewG.appendChild(el('text', { x: fx + 6, y: 25, class: frontActive ? 'sv-zone-title-active' : 'sv-zone-title' }, 'Front'));

      viewG.appendChild(el('rect', {
        x: fx, y: 82, width: 96, height: 42, rx: 4,
        class: topActive ? 'sv-zone-active' : 'sv-zone'
      }));
      viewG.appendChild(el('text', { x: fx + 6, y: 93, class: topActive ? 'sv-zone-title-active' : 'sv-zone-title' }, 'Top'));

      layoutG.appendChild(el('line', { x1: fx + 22, y1: 60, x2: fx + 22, y2: 96, class: 'sv-projector' }));
      layoutG.appendChild(el('line', { x1: fx + 74, y1: 60, x2: fx + 74, y2: 96, class: 'sv-projector' }));

      var sideG = el('g', { 'data-part': 'side', class: three ? '' : 'sv-off' });
      sideG.appendChild(el('line', { x1: foldX, y1: 10, x2: foldX, y2: 128, class: three ? 'sv-fold' : 'sv-fold-off' }));
      sideG.appendChild(el('text', { x: foldX + 3, y: 19, class: 'sv-micro' }, 'X\u2081'));
      sideG.appendChild(el('text', { x: foldX + 3, y: 126, class: 'sv-micro' }, 'Y\u2081'));

      sideG.appendChild(el('rect', {
        x: sx, y: 14, width: 82, height: 52, rx: 4,
        class: !three ? 'sv-zone-off' : (sideActive ? 'sv-zone-active' : 'sv-zone')
      }));
      sideG.appendChild(el('text', {
        x: sx + 6, y: 25,
        class: !three ? 'sv-zone-title' : (sideActive ? 'sv-zone-title-active' : 'sv-zone-title')
      }, !three ? 'Side (off)' : (side === 'left' ? 'Left side' : 'Right side')));

      if (three) {
        var dir = sideOnLeft ? -1 : 1;
        sideG.appendChild(el('line', { x1: foldX, y1: xyY, x2: foldX + dir * 42, y2: xyY + 42, class: 'sv-projector' }));
        var midTopY = 106;
        var mitreX = foldX + dir * (midTopY - xyY);
        var topAnchorX = sideOnLeft ? fx + 22 : fx + 74;
        sideG.appendChild(el('line', { x1: topAnchorX, y1: midTopY, x2: mitreX, y2: midTopY, class: 'sv-projector' }));
        sideG.appendChild(el('line', { x1: mitreX, y1: midTopY, x2: mitreX, y2: 58, class: 'sv-projector' }));
        sideG.appendChild(el('rect', { x: sx + 20, y: 33, width: 42, height: 27, class: 'sv-part-outline' }));
        sideG.appendChild(el('line', { x1: sx + 20, y1: 45, x2: sx + 62, y2: 45, class: 'sv-part-hidden' }));
      }

      viewG.appendChild(el('path', {
        d: 'M' + (fx + 22) + ',60 V33 H' + (fx + 52) + ' V45 H' + (fx + 74) + ' V60 Z',
        class: 'sv-part-outline'
      }));
      viewG.appendChild(el('rect', { x: fx + 22, y: 96, width: 52, height: 20, class: 'sv-part-outline' }));
      viewG.appendChild(el('line', { x1: fx + 52, y1: 96, x2: fx + 52, y2: 116, class: 'sv-part-thin' }));

      var activeStyle = STYLES[0];
      for (var i = 0; i < STYLES.length; i++) {
        if (STYLES[i].code === style) { activeStyle = STYLES[i]; break; }
      }
      var sampleStroke = el('line', {
        x1: fx + 22, y1: 52, x2: fx + 74, y2: 52,
        class: 'sv-live-stroke',
        'stroke-width': activeStyle.width,
        'stroke-dasharray': activeStyle.dash || null,
        'data-part': 'style'
      });

      svg.append(layoutG, viewG, sideG, sampleStroke);

      svg.appendChild(el('line', { x1: 276, y1: 12, x2: 276, y2: 126, class: 'sv-divider' }));
      var styleG = el('g', { 'data-part': 'style' });
      styleG.appendChild(el('text', { x: 288, y: 23, class: 'sv-kicker' }, 'BIS LINE STYLES'));
      STYLES.forEach(function (st, idx) {
        var ry = 39 + idx * 20;
        var active = st.code === style;
        if (active) {
          styleG.appendChild(el('rect', { x: 284, y: ry - 11, width: 140, height: 17, rx: 4, class: 'sv-pill-active' }));
        }
        styleG.appendChild(el('text', {
          x: 290, y: ry + 1,
          class: active ? 'sv-style-name-active' : 'sv-style-name'
        }, st.name));
        styleG.appendChild(el('line', {
          x1: 346, y1: ry - 2.5, x2: 416, y2: ry - 2.5,
          class: active ? 'sv-style-line-active' : 'sv-style-line',
          'stroke-width': st.width,
          'stroke-dasharray': st.dash || null
        }));
      });
      svg.appendChild(styleG);
    }

    return {
      el: fig.el,
      render: render,
      setFocus: function (key) {
        fig.setFocus(key, DRAFTING_CAPTIONS[key] || DRAFTING_CAPTIONS.default);
      }
    };
  }

  function createCommandVisual() {
    var svg = el('svg', { viewBox: '0 0 436 90' });
    var fig = createFigure('is-command', svg, COMMAND_CAPTIONS.default, 'Command line preview, suggestions, and history');

    function render(state) {
      svg.replaceChildren();
      svg.appendChild(el('rect', { x: 1, y: 1, width: 434, height: 88, rx: 8, class: 'sv-bg' }));

      var prev = el('g', { 'data-part': 'commandPreview', class: state.commandPreview ? '' : 'sv-off' });
      prev.appendChild(el('rect', { x: 14, y: 9, width: 408, height: 19, rx: 4, class: 'sv-cmd-preview' }));
      prev.appendChild(el('text', { x: 22, y: 21.5, class: 'sv-mono-muted' }, 'Preview: dashed hidden line a\u2032 \u2192 b\u2032 (Type E)'));
      prev.appendChild(el('line', { x1: 350, y1: 18.5, x2: 412, y2: 18.5, class: 'sv-live-stroke', 'stroke-width': 1.6, 'stroke-dasharray': '5 3' }));
      svg.appendChild(prev);

      var sug = el('g', { 'data-part': 'commandSuggestions', class: state.commandSuggestions ? '' : 'sv-off' });
      sug.appendChild(el('rect', { x: 14, y: 32, width: 408, height: 20, rx: 4, class: 'sv-cmd-suggest' }));
      sug.appendChild(el('text', { x: 22, y: 45, class: 'sv-mono-accent' }, '/line a\u2032 b\u2032 type E'));
      sug.appendChild(el('text', { x: 258, y: 45, class: 'sv-label-muted' }, 'Hidden (BIS E)'));
      sug.appendChild(el('line', { x1: 350, y1: 42, x2: 412, y2: 42, class: 'sv-style-line', 'stroke-width': 1.4, 'stroke-dasharray': '5 3' }));
      svg.appendChild(sug);

      svg.appendChild(el('rect', { x: 14, y: 56, width: 408, height: 24, rx: 6, class: 'sv-cmd-input' }));
      svg.appendChild(el('text', { x: 24, y: 71.5, class: 'sv-mono' }, '/line a\u2032 b\u2032 type E'));

      var hist = el('g', { 'data-part': 'commandHistory', class: state.commandHistory ? '' : 'sv-off' });
      hist.appendChild(el('rect', { x: 340, y: 60, width: 74, height: 16, rx: 4, class: 'sv-pill-active' }));
      hist.appendChild(el('text', { x: 348, y: 71, class: 'sv-micro-accent' }, '\u2191 \u2193 History'));
      svg.appendChild(hist);
    }

    return {
      el: fig.el,
      render: render,
      setFocus: function (key) {
        fig.setFocus(key, COMMAND_CAPTIONS[key] || COMMAND_CAPTIONS.default);
      }
    };
  }

  function create3DVisual() {
    var svg = el('svg', { viewBox: '0 0 470 206' });
    var fig = createFigure(
      'is-3d',
      svg,
      'Hover or toggle any option below to see what it displays on the 3D HP / VP space.',
      'Interactive 3D reference planes and measurements diagram'
    );

    function proj(x, y, z) {
      return {
        x: 152 + 0.90 * x - 0.62 * y,
        y: 120 + 0.10 * x + 0.40 * y - z
      };
    }

    function render(prefs) {
      svg.replaceChildren();
      var prec = typeof prefs.precision === 'number' ? prefs.precision : 2;
      var fs = fontScale(prefs.textSize);
      var lblCls = prefs.labels ? '' : ' sv-off';
      var overlay = prefs.overlay || 'selected';

      svg.appendChild(el('rect', { x: 1, y: 1, width: 468, height: 204, rx: 8, class: 'sv-bg' }));

      var o = proj(0, 0, 0);
      var xEnd = proj(252, 0, 0);
      var vpTopL = proj(0, 0, 96);
      var vpTopR = proj(252, 0, 96);
      var hpFrL = proj(0, 110, 0);
      var hpFrR = proj(252, 110, 0);

      var planesG = el('g', { 'data-part': 'planes', class: prefs.planes ? '' : 'sv-off' });
      planesG.appendChild(el('polygon', {
        points: [o, xEnd, vpTopR, vpTopL].map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' '),
        class: 'sv-plane-vp'
      }));
      planesG.appendChild(el('polygon', {
        points: [o, xEnd, hpFrR, hpFrL].map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' '),
        class: 'sv-plane-hp'
      }));
      planesG.appendChild(el('line', { x1: o.x, y1: o.y, x2: xEnd.x, y2: xEnd.y, class: 'sv-axis-strong' }));
      planesG.appendChild(el('text', { x: vpTopL.x + 8, y: vpTopL.y + 15, class: 'sv-plane-tag-vp' }, 'VP (Vertical Plane)'));
      planesG.appendChild(el('text', { x: hpFrL.x + 8, y: hpFrL.y + 16, class: 'sv-plane-tag-hp' }, 'HP (Horizontal Plane)'));
      planesG.appendChild(el('text', { x: o.x - 12, y: o.y + 3, class: 'sv-label-muted' }, 'X'));
      planesG.appendChild(el('text', { x: xEnd.x + 5, y: xEnd.y + 3, class: 'sv-label-muted' }, 'Y'));
      svg.appendChild(planesG);

      var A = proj(44, 48, 28), aVP = proj(44, 0, 28), aHP = proj(44, 48, 0), aXY = proj(44, 0, 0);
      var B = proj(160, 82, 74), bVP = proj(160, 0, 74), bHP = proj(160, 82, 0), bXY = proj(160, 0, 0);
      var C = proj(220, 38, 28);

      var guidesG = el('g', { 'data-part': 'guides', class: prefs.guides ? '' : 'sv-off' });
      [
        [A, aHP], [A, aVP], [aVP, aXY], [aXY, aHP],
        [B, bHP], [B, bVP], [bVP, bXY], [bXY, bHP]
      ].forEach(function (pair) {
        guidesG.appendChild(el('line', { x1: pair[0].x, y1: pair[0].y, x2: pair[1].x, y2: pair[1].y, class: 'sv-guide' }));
      });
      guidesG.appendChild(el('line', { x1: aVP.x, y1: aVP.y, x2: bVP.x, y2: bVP.y, class: 'sv-proj-vp' }));
      guidesG.appendChild(el('line', { x1: aHP.x, y1: aHP.y, x2: bHP.x, y2: bHP.y, class: 'sv-proj-hp' }));
      guidesG.appendChild(el('circle', { cx: aVP.x, cy: aVP.y, r: 2.2, class: 'sv-dot-muted' }));
      guidesG.appendChild(el('circle', { cx: bVP.x, cy: bVP.y, r: 2.2, class: 'sv-dot-muted' }));
      guidesG.appendChild(el('circle', { cx: aHP.x, cy: aHP.y, r: 2.2, class: 'sv-dot-muted' }));
      guidesG.appendChild(el('circle', { cx: bHP.x, cy: bHP.y, r: 2.2, class: 'sv-dot-muted' }));
      guidesG.appendChild(el('text', { x: aVP.x - 11, y: aVP.y - 3, class: 'sv-micro' }, 'a\u2032'));
      guidesG.appendChild(el('text', { x: bVP.x + 5, y: bVP.y + 3, class: 'sv-micro' }, 'b\u2032'));
      guidesG.appendChild(el('text', { x: aHP.x - 10, y: aHP.y + 8, class: 'sv-micro' }, 'a'));
      guidesG.appendChild(el('text', { x: bHP.x + 5, y: bHP.y + 6, class: 'sv-micro' }, 'b'));
      svg.appendChild(guidesG);

      var secondG = el('g', { 'data-part': 'overlay' });
      secondG.appendChild(el('line', { x1: B.x, y1: B.y, x2: C.x, y2: C.y, class: overlay === 'all' ? 'sv-edge-secondary-on' : 'sv-edge-secondary' }));
      secondG.appendChild(el('circle', { cx: C.x, cy: C.y, r: 2.5, class: 'sv-dot-muted' }));
      if (overlay === 'all' && prefs.lengths) {
        secondG.appendChild(el('text', {
          x: C.x + 6, y: C.y - 2,
          class: 'sv-tag-muted' + lblCls, 'font-size': fs, 'data-part': 'labels'
        }, 'TL ' + fmt(38.42, prec)));
      }
      if (overlay === 'pinned') {
        secondG.appendChild(el('circle', { cx: A.x, cy: A.y, r: 6.5, class: 'sv-pin-ring' }));
        secondG.appendChild(el('text', { x: A.x - 36, y: A.y + 18, class: 'sv-micro-accent' }, 'Pinned'));
      }
      svg.appendChild(secondG);

      svg.appendChild(el('line', { x1: A.x, y1: A.y, x2: B.x, y2: B.y, class: 'sv-edge-hero' }));
      svg.appendChild(el('circle', { cx: A.x, cy: A.y, r: 3.4, class: 'sv-accent-dot' }));
      svg.appendChild(el('circle', { cx: B.x, cy: B.y, r: 3.4, class: 'sv-accent-dot' }));
      svg.appendChild(el('text', { x: A.x - 12, y: A.y + 4, class: 'sv-point-name' }, 'A'));
      svg.appendChild(el('text', { x: B.x - 3, y: B.y - 9, class: 'sv-point-name' }, 'B'));

      var distG = el('g', { 'data-part': 'planeDistances', class: prefs.planeDistances ? '' : 'sv-off' });
      distG.appendChild(el('line', { x1: B.x, y1: B.y, x2: bHP.x, y2: bHP.y, class: 'sv-dist-hp' }));
      distG.appendChild(el('line', { x1: B.x, y1: B.y, x2: bVP.x, y2: bVP.y, class: 'sv-dist-vp' }));
      distG.appendChild(el('text', {
        x: B.x + 7, y: bHP.y - 20,
        class: 'sv-tag-hp' + lblCls, 'font-size': fs, 'data-part': 'labels'
      }, 'HP ' + fmt(37, prec)));
      distG.appendChild(el('text', {
        x: bVP.x - 18, y: bVP.y - 10,
        class: 'sv-tag-vp' + lblCls, 'font-size': fs, 'data-part': 'labels'
      }, 'VP ' + fmt(43, prec)));
      svg.appendChild(distG);

      var lenG = el('g', { 'data-part': 'lengths', class: prefs.lengths ? '' : 'sv-off' });
      var dx = B.x - A.x, dy = B.y - A.y, dl = Math.hypot(dx, dy) || 1;
      var nx = -dy / dl * 13, ny = dx / dl * 13;
      lenG.appendChild(el('line', { x1: A.x + nx, y1: A.y + ny, x2: B.x + nx, y2: B.y + ny, class: 'sv-dim-line' }));
      lenG.appendChild(el('line', { x1: A.x, y1: A.y, x2: A.x + nx * 1.15, y2: A.y + ny * 1.15, class: 'sv-dim-ext' }));
      lenG.appendChild(el('line', { x1: B.x, y1: B.y, x2: B.x + nx * 1.15, y2: B.y + ny * 1.15, class: 'sv-dim-ext' }));
      lenG.appendChild(el('text', {
        x: (A.x + B.x) / 2 + nx - 34, y: (A.y + B.y) / 2 + ny - 8,
        class: 'sv-tag-accent' + lblCls, 'font-size': fs, 'data-part': 'labels'
      }, 'TL ' + fmt(64.81, prec)));
      svg.appendChild(lenG);

      var incG = el('g', { 'data-part': 'inclinations', class: prefs.inclinations ? '' : 'sv-off' });
      var hpRef = proj(104, 68, 28);
      incG.appendChild(el('line', { x1: A.x, y1: A.y, x2: hpRef.x, y2: hpRef.y, class: 'sv-angle-ref' }));
      incG.appendChild(el('path', {
        d: 'M ' + (A.x + 24).toFixed(1) + ',' + (A.y + 6.5).toFixed(1) + ' A 25 25 0 0 0 ' + (A.x + 24).toFixed(1) + ',' + (A.y - 6.0).toFixed(1),
        class: 'sv-angle-arc'
      }));
      incG.appendChild(el('text', {
        x: A.x + 27, y: A.y + 5,
        class: 'sv-tag-warm' + lblCls, 'font-size': Math.min(fs, 9.5), 'data-part': 'labels'
      }, '\u03b8 ' + fmt(28.4, prec) + '\u00b0'));
      incG.appendChild(el('text', {
        x: A.x + 27, y: A.y + 17,
        class: 'sv-tag-warm' + lblCls, 'font-size': Math.min(fs, 9.5), 'data-part': 'labels'
      }, '\u03c6 ' + fmt(19.2, prec) + '\u00b0'));
      svg.appendChild(incG);

      var coordText = '(' + fmt(23, prec) + ', ' + fmt(24, prec) + ', ' + fmt(14, prec) + ')';
      var coordFs = Math.min(fs, prec >= 3 ? 8.0 : 8.8);
      var coordW = Math.min(124, Math.max(82, Math.round(coordText.length * coordFs * 0.56 + 12)));
      var coordG = el('g', { 'data-part': 'coordinates', class: prefs.coordinates ? '' : 'sv-off' });
      coordG.appendChild(el('line', { x1: 12 + coordW, y1: 86, x2: A.x - 4, y2: A.y - 2, class: 'sv-dim-ext' }));
      var coordPill = el('g', { 'data-part': 'labels', class: prefs.labels ? '' : 'sv-off' });
      coordPill.appendChild(el('rect', { x: 12, y: 74, width: coordW, height: 20, rx: 4, class: 'sv-callout-bg' }));
      coordPill.appendChild(el('text', {
        x: 12 + coordW / 2, y: 87.5, 'text-anchor': 'middle',
        class: 'sv-tag', 'font-size': coordFs
      }, coordText));
      coordG.appendChild(coordPill);
      svg.appendChild(coordG);

      var badgeText = overlay === 'all' ? 'Overlay: All items' : overlay === 'pinned' ? 'Overlay: Pinned' : 'Overlay: Selected';
      var overlayBadge = el('g', { 'data-part': 'overlay' });
      overlayBadge.appendChild(el('rect', { x: 350, y: 10, width: 108, height: 19, rx: 5, class: 'sv-callout-bg' }));
      overlayBadge.appendChild(el('text', { x: 404, y: 22.5, 'text-anchor': 'middle', class: 'sv-micro' }, badgeText));
      svg.appendChild(overlayBadge);
    }

    return {
      el: fig.el,
      render: render,
      setFocus: function (key) {
        var focusKey = key === 'precision' || key === 'textSize' ? 'labels' : key;
        fig.setFocus(focusKey, INSPECTION_3D_DESCRIPTIONS[key] || '');
      }
    };
  }

  function create2DVisual() {
    var svg = el('svg', { viewBox: '0 0 470 212' });
    var fig = createFigure(
      'is-2d',
      svg,
      'Hover or toggle any option below to see what it measures on the orthographic sheet.',
      'Interactive 2D orthographic sheet measurements diagram'
    );

    function render(prefs) {
      svg.replaceChildren();
      var prec = typeof prefs.precision === 'number' ? prefs.precision : 2;
      var fs = fontScale(prefs.textSize);
      var lblCls = prefs.labels ? '' : ' sv-off';
      var view = prefs.view || 'all';
      var overlay = prefs.overlay || 'selected';

      svg.appendChild(el('rect', { x: 1, y: 1, width: 468, height: 210, rx: 8, class: 'sv-bg' }));

      var xyY = 114;
      var foldX = 310;
      svg.appendChild(el('line', { x1: 12, y1: xyY, x2: 458, y2: xyY, class: 'sv-axis-strong' }));
      svg.appendChild(el('line', { x1: foldX, y1: 10, x2: foldX, y2: 202, class: 'sv-fold' }));
      svg.appendChild(el('text', { x: 15, y: xyY - 4, class: 'sv-label-muted' }, 'XY'));
      svg.appendChild(el('text', { x: foldX + 5, y: 19, class: 'sv-label-muted' }, 'X\u2081Y\u2081'));

      var frontOn = view === 'all' || view === 'elevation';
      var topOn = view === 'all' || view === 'plan';
      var sideOn = view === 'all' || view === 'profile';

      var frontZone = el('g', { 'data-part': 'view', class: frontOn ? '' : 'sv-view-dim' });
      var topZone = el('g', { 'data-part': 'view', class: topOn ? '' : 'sv-view-dim' });
      var sideZone = el('g', { 'data-part': 'view', class: sideOn ? '' : 'sv-view-dim' });

      frontZone.appendChild(el('text', { x: 16, y: 21, class: 'sv-zone-title' }, 'Front'));
      topZone.appendChild(el('text', { x: 16, y: 130, class: 'sv-zone-title' }, 'Top'));
      sideZone.appendChild(el('text', { x: 428, y: 21, class: 'sv-zone-title' }, 'Side'));

      var ax = 86, ay = 78, bx = 160, by = 40;
      var tax = 86, tay = 156, tbx = 160, tby = 174;
      var sax = 358, say = 78, sbx = 412, sby = 40;
      var cx = 250, cy = 58, cr = 20;

      var constG = el('g', { 'data-part': 'construction', class: prefs.construction ? '' : 'sv-off' });
      constG.appendChild(el('line', { x1: cx - 26, y1: cy, x2: cx + 26, y2: cy, class: 'sv-construction' }));
      constG.appendChild(el('line', { x1: cx, y1: cy - 25, x2: cx, y2: cy + 25, class: 'sv-construction' }));
      constG.appendChild(el('line', { x1: bx, y1: by, x2: sbx, y2: sby, class: 'sv-construction' }));
      frontZone.appendChild(constG);

      var linksG = el('g', { 'data-part': 'links', class: prefs.links ? '' : 'sv-off' });
      linksG.appendChild(el('line', { x1: ax, y1: ay, x2: tax, y2: tay, class: 'sv-link-line' }));
      linksG.appendChild(el('line', { x1: ax, y1: ay, x2: sax, y2: say, class: 'sv-link-line' }));
      linksG.appendChild(el('circle', { cx: ax, cy: ay, r: 6.5, class: 'sv-link-halo' }));
      linksG.appendChild(el('circle', { cx: tax, cy: tay, r: 6.5, class: 'sv-link-halo' }));
      linksG.appendChild(el('circle', { cx: sax, cy: say, r: 6.5, class: 'sv-link-halo' }));
      svg.appendChild(linksG);

      var linesFront = el('g', { 'data-part': 'lines', class: prefs.lines ? '' : 'sv-off' });
      linesFront.appendChild(el('line', { x1: ax, y1: ay, x2: bx, y2: by, class: 'sv-edge-hero' }));
      frontZone.appendChild(linesFront);

      var linesTop = el('g', { 'data-part': 'lines', class: prefs.lines ? '' : 'sv-off' });
      linesTop.appendChild(el('line', { x1: tax, y1: tay, x2: tbx, y2: tby, class: 'sv-edge-hero' }));
      linesTop.appendChild(el('line', { x1: 214, y1: 162, x2: 274, y2: 162, class: overlay === 'all' || prefs.comparisonDimensions ? 'sv-edge-secondary-on' : 'sv-edge-secondary' }));
      topZone.appendChild(linesTop);

      var linesSide = el('g', { 'data-part': 'lines', class: prefs.lines ? '' : 'sv-off' });
      linesSide.appendChild(el('line', { x1: sax, y1: say, x2: sbx, y2: sby, class: 'sv-edge-hero' }));
      sideZone.appendChild(linesSide);

      var curvesG = el('g', { 'data-part': 'curves', class: prefs.curves ? '' : 'sv-off' });
      curvesG.appendChild(el('circle', { cx: cx, cy: cy, r: cr, class: 'sv-circle' }));
      curvesG.appendChild(el('path', {
        d: 'M ' + (cx + cr) + ',' + cy + ' A ' + cr + ' ' + cr + ' 0 0 0 ' + (cx - cr * 0.5).toFixed(1) + ',' + (cy - cr * 0.866).toFixed(1),
        class: 'sv-arc-accent'
      }));
      frontZone.appendChild(curvesG);

      var ptsFront = el('g', { 'data-part': 'points', class: prefs.points ? '' : 'sv-off' });
      ptsFront.appendChild(el('circle', { cx: ax, cy: ay, r: 3.1, class: 'sv-accent-dot' }));
      ptsFront.appendChild(el('circle', { cx: bx, cy: by, r: 3.1, class: 'sv-accent-dot' }));
      ptsFront.appendChild(el('text', { x: ax - 13, y: ay + 3, class: 'sv-point-name' }, 'a\u2032'));
      ptsFront.appendChild(el('text', { x: bx + 5, y: by + 2, class: 'sv-point-name' }, 'b\u2032'));
      frontZone.appendChild(ptsFront);

      var ptsTop = el('g', { 'data-part': 'points', class: prefs.points ? '' : 'sv-off' });
      ptsTop.appendChild(el('circle', { cx: tax, cy: tay, r: 3.1, class: 'sv-accent-dot' }));
      ptsTop.appendChild(el('circle', { cx: tbx, cy: tby, r: 3.1, class: 'sv-accent-dot' }));
      ptsTop.appendChild(el('text', { x: tax - 11, y: tay + 4, class: 'sv-point-name' }, 'a'));
      ptsTop.appendChild(el('text', { x: tbx + 4, y: tby + 9, class: 'sv-point-name' }, 'b'));
      topZone.appendChild(ptsTop);

      var ptsSide = el('g', { 'data-part': 'points', class: prefs.points ? '' : 'sv-off' });
      ptsSide.appendChild(el('circle', { cx: sax, cy: say, r: 3.1, class: 'sv-accent-dot' }));
      ptsSide.appendChild(el('circle', { cx: sbx, cy: sby, r: 3.1, class: 'sv-accent-dot' }));
      ptsSide.appendChild(el('text', { x: sax + 5, y: say + 10, class: 'sv-point-name' }, 'a\u2033'));
      sideZone.appendChild(ptsSide);

      var coordText = '(' + fmt(20, Math.min(prec, 1)) + ', ' + fmt(15, Math.min(prec, 1)) + ')';
      var coordFs = Math.min(fs, 8.6);
      var coordW = Math.min(68, Math.max(50, Math.round(coordText.length * coordFs * 0.56 + 10)));
      var coordG = el('g', { 'data-part': 'coordinates', class: prefs.coordinates ? '' : 'sv-off' });
      coordG.appendChild(el('line', { x1: 14 + coordW * 0.65, y1: 54, x2: ax - 3, y2: ay - 3, class: 'sv-dim-ext' }));
      var coordPill = el('g', { 'data-part': 'labels', class: prefs.labels ? '' : 'sv-off' });
      coordPill.appendChild(el('rect', { x: 14, y: 36, width: coordW, height: 18, rx: 4, class: 'sv-callout-bg' }));
      coordPill.appendChild(el('text', { x: 14 + coordW / 2, y: 48, 'text-anchor': 'middle', class: 'sv-tag', 'font-size': coordFs }, coordText));
      coordG.appendChild(coordPill);
      frontZone.appendChild(coordG);

      var offG = el('g', { 'data-part': 'offsets', class: prefs.offsets ? '' : 'sv-off' });
      offG.appendChild(el('line', { x1: 68, y1: xyY, x2: 68, y2: ay, class: 'sv-dist-hp' }));
      offG.appendChild(el('line', { x1: 65, y1: ay, x2: ax - 3, y2: ay, class: 'sv-dim-ext' }));
      offG.appendChild(el('text', {
        x: 63, y: 100, 'text-anchor': 'end',
        class: 'sv-tag-hp' + lblCls, 'font-size': Math.min(fs, 9.2), 'data-part': 'labels'
      }, 'XY ' + fmt(15, prec)));
      frontZone.appendChild(offG);

      var offSideG = el('g', { 'data-part': 'offsets', class: prefs.offsets ? '' : 'sv-off' });
      offSideG.appendChild(el('line', { x1: foldX, y1: 92, x2: sax, y2: 92, class: 'sv-dist-vp' }));
      offSideG.appendChild(el('line', { x1: sax, y1: say + 3, x2: sax, y2: 95, class: 'sv-dim-ext' }));
      offSideG.appendChild(el('text', {
        x: 316, y: 105,
        class: 'sv-tag-vp' + lblCls, 'font-size': Math.min(fs, 9.2), 'data-part': 'labels'
      }, 'X\u2081Y\u2081 ' + fmt(24, prec)));
      sideZone.appendChild(offSideG);

      var dimG = el('g', { 'data-part': 'dimensions', class: prefs.dimensions ? '' : 'sv-off' });
      var dx = bx - ax, dy = by - ay, dl = Math.hypot(dx, dy) || 1;
      var nx = -dy / dl * 12, ny = dx / dl * 12;
      dimG.appendChild(el('line', { x1: ax + nx, y1: ay + ny, x2: bx + nx, y2: by + ny, class: 'sv-dim-line' }));
      dimG.appendChild(el('line', { x1: ax, y1: ay, x2: ax + nx * 1.15, y2: ay + ny * 1.15, class: 'sv-dim-ext' }));
      dimG.appendChild(el('line', { x1: bx, y1: by, x2: bx + nx * 1.15, y2: by + ny * 1.15, class: 'sv-dim-ext' }));
      frontZone.appendChild(dimG);

      var lenG = el('g', { 'data-part': 'lengths', class: prefs.lengths ? '' : 'sv-off' });
      lenG.appendChild(el('text', {
        x: (ax + bx) / 2 + nx - 20, y: (ay + by) / 2 + ny - 6,
        class: 'sv-tag-accent' + lblCls, 'font-size': fs, 'data-part': 'labels'
      }, 'L ' + fmt(48.12, prec)));
      frontZone.appendChild(lenG);

      var compG = el('g', { 'data-part': 'components', class: prefs.components ? '' : 'sv-off' });
      compG.appendChild(el('line', { x1: ax, y1: ay, x2: bx, y2: ay, class: 'sv-comp-line' }));
      compG.appendChild(el('line', { x1: bx, y1: ay, x2: bx, y2: by, class: 'sv-comp-line' }));
      compG.appendChild(el('text', {
        x: (ax + bx) / 2, y: ay + 12, 'text-anchor': 'middle',
        class: 'sv-tag-warm' + lblCls, 'font-size': Math.min(fs, 9.2), 'data-part': 'labels'
      }, '\u0394x ' + fmt(44, prec)));
      compG.appendChild(el('text', {
        x: bx + 5, y: 63,
        class: 'sv-tag-warm' + lblCls, 'font-size': Math.min(fs, 9.2), 'data-part': 'labels'
      }, '\u0394y ' + fmt(19, prec)));
      frontZone.appendChild(compG);

      var angG = el('g', { 'data-part': 'angles', class: prefs.angles ? '' : 'sv-off' });
      angG.appendChild(el('path', { d: 'M 109,78 A 23 23 0 0 0 107,67', class: 'sv-angle-arc' }));
      angG.appendChild(el('text', {
        x: 113, y: 74,
        class: 'sv-tag-warm' + lblCls, 'font-size': Math.min(fs, 8.8), 'data-part': 'labels'
      }, '27\u00b0'));
      angG.appendChild(el('text', {
        x: cx, y: 26, 'text-anchor': 'middle',
        class: 'sv-tag-warm' + lblCls, 'font-size': Math.min(fs, 9.0), 'data-part': 'labels'
      }, '\u0394\u03b8 120\u00b0'));
      frontZone.appendChild(angG);

      var radG = el('g', { 'data-part': 'radii', class: prefs.radii ? '' : 'sv-off' });
      radG.appendChild(el('line', { x1: cx, y1: cy, x2: cx + 14, y2: cy - 14, class: 'sv-dim-line' }));
      radG.appendChild(el('circle', { cx: cx, cy: cy, r: 2, class: 'sv-accent-dot' }));
      radG.appendChild(el('text', {
        x: cx + 24, y: cy - 7,
        class: 'sv-tag-accent' + lblCls, 'font-size': Math.min(fs, 9.2), 'data-part': 'labels'
      }, 'R ' + fmt(12, prec)));
      frontZone.appendChild(radG);

      var cpText = 'C ' + fmt(75.4, Math.min(prec, 1)) + ' \u00b7 A 452';
      var curvePropsG = el('g', { 'data-part': 'curveProperties', class: prefs.curveProperties ? '' : 'sv-off' });
      var cpPill = el('g', { 'data-part': 'labels', class: prefs.labels ? '' : 'sv-off' });
      cpPill.appendChild(el('rect', { x: 202, y: 88, width: 98, height: 18, rx: 4, class: 'sv-callout-bg' }));
      cpPill.appendChild(el('text', { x: 251, y: 100, 'text-anchor': 'middle', class: 'sv-tag', 'font-size': Math.min(fs, 8.4) }, cpText));
      curvePropsG.appendChild(cpPill);
      frontZone.appendChild(curvePropsG);

      topZone.appendChild(el('line', { x1: tbx, y1: 162, x2: 214, y2: 162, class: 'sv-dim-line' }));
      topZone.appendChild(el('text', {
        x: 187, y: 155, 'text-anchor': 'middle',
        class: 'sv-tag-accent' + lblCls, 'font-size': Math.min(fs, 9.0), 'data-part': 'labels'
      }, '\u0394 ' + fmt(22, prec)));

      var cmpG = el('g', { 'data-part': 'comparisonDimensions', class: prefs.comparisonDimensions ? '' : 'sv-off' });
      cmpG.appendChild(el('text', {
        x: 118, y: 192, 'text-anchor': 'middle',
        class: 'sv-tag-muted' + lblCls, 'font-size': Math.min(fs, 9.0), 'data-part': 'labels'
      }, 'L\u2081 ' + fmt(45, prec)));
      cmpG.appendChild(el('text', {
        x: 244, y: 178, 'text-anchor': 'middle',
        class: 'sv-tag-muted' + lblCls, 'font-size': Math.min(fs, 9.0), 'data-part': 'labels'
      }, 'L\u2082 ' + fmt(28, prec)));
      topZone.appendChild(cmpG);

      var overlayG = el('g', { 'data-part': 'overlay' });
      if (overlay === 'pinned') {
        overlayG.appendChild(el('circle', { cx: tax, cy: tay, r: 5.5, class: 'sv-pin-ring' }));
        overlayG.appendChild(el('text', { x: tax - 18, y: tay + 17, class: 'sv-micro-accent' }, 'Pinned'));
      }
      if (overlay === 'all') {
        overlayG.appendChild(el('text', {
          x: (sax + sbx) / 2 - 4, y: (say + sby) / 2 - 9, 'text-anchor': 'middle',
          class: 'sv-tag-muted' + lblCls, 'font-size': Math.min(fs, 9.0), 'data-part': 'labels'
        }, 'L ' + fmt(34.6, prec)));
      }
      svg.append(frontZone, topZone, sideZone, overlayG);

      var overlayBadge = el('g', { 'data-part': 'overlay' });
      overlayBadge.appendChild(el('rect', { x: 322, y: 128, width: 134, height: 64, rx: 6, class: 'sv-callout-bg' }));
      overlayBadge.appendChild(el('text', { x: 332, y: 144, class: 'sv-kicker' }, 'SHEET INSPECT'));
      overlayBadge.appendChild(el('text', { x: 332, y: 159, class: 'sv-micro' }, 'Scope: ' + overlay));
      overlayBadge.appendChild(el('text', { x: 332, y: 172, class: 'sv-micro' }, 'View: ' + ({ all: 'All views', elevation: 'Front', plan: 'Top', profile: 'Side' }[view] || view)));
      overlayBadge.appendChild(el('text', { x: 332, y: 185, class: 'sv-micro' }, 'Format: ' + fmt(12.345, prec)));
      svg.appendChild(overlayBadge);
    }

    return {
      el: fig.el,
      render: render,
      setFocus: function (key) {
        var focusKey = key === 'precision' || key === 'textSize' ? 'labels' : key;
        fig.setFocus(focusKey, SHEET_INSPECTION_DESCRIPTIONS[key] || '');
      }
    };
  }

  return {
    INSPECTION_3D_DESCRIPTIONS: INSPECTION_3D_DESCRIPTIONS,
    SHEET_INSPECTION_DESCRIPTIONS: SHEET_INSPECTION_DESCRIPTIONS,
    createWorkspaceThumb: createWorkspaceThumb,
    createDraftingVisual: createDraftingVisual,
    createCommandVisual: createCommandVisual,
    create3DVisual: create3DVisual,
    create2DVisual: create2DVisual
  };
});
