(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.EduCADTutorialKeys = factory();
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var VERSION = '1.0.0-educad';

  var EXTENDED_OPS = [
    'setup', 'note', 'place', 'select', 'typed-offset', 'project', 'plot',
    'polar', 'anchor', 'lock', 'type', 'rename', 'bank', 'bank-action',
    'restyle', 'move', 'check',
    'project-start', 'project-type', 'plot-start', 'plot-type',
    'polar-bank', 'polar-base', 'polar-angle', 'polar-dist',
    'bank-add', 'bank-bis', 'bank-key',
    'restyle-select', 'restyle-key', 'rename-open', 'rename-type'
  ];

  var BIS_CODES = ['A', 'B', 'E', 'G', 'K'];

  var BANK_ACTIONS = [
    'line', 'circle2', 'circle3', 'arc3', 'curve', 'curve-closed',
    'polygon', 'polyline', 'dim', 'delete'
  ];

  var BANK_ACTION_LABELS = {
    'line': 'Line',
    'circle2': 'Circle',
    'circle3': 'Circle',
    'arc3': 'Arc',
    'curve': 'Curve',
    'curve-closed': 'Closed',
    'polygon': 'Poly',
    'polyline': 'Chain',
    'dim': 'Dim',
    'delete': 'Del'
  };

  var BANK_ACTION_KEYS = {
    'line': 'L',
    'circle2': 'C',
    'circle3': 'C',
    'arc3': 'R',
    'curve': 'S',
    'curve-closed': 'U',
    'polygon': 'O',
    'polyline': 'N',
    'dim': 'D',
    'delete': 'Delete'
  };

  var DIR_ARROWS = {
    'right': '→', '+x': '→', 'arrowright': '→', '→': '→',
    'left': '←', '-x': '←', 'arrowleft': '←', '←': '←',
    'up': '↑', '+y': '↑', 'arrowup': '↑', '↑': '↑',
    'down': '↓', '-y': '↓', 'arrowdown': '↓', '↓': '↓'
  };

  function isFiniteNum(v) {
    return typeof v === 'number' && !Number.isNaN(v) && Number.isFinite(v);
  }

  function isNonEmptyStr(v) {
    return typeof v === 'string' && v.replace(/^\s+|\s+$/g, '') !== '';
  }

  function isRef(s) {
    return typeof s === 'string' && /^@[1-9][0-9]*$/.test(s);
  }

  function defaultLabelForKind(kind) {
    if (kind === 'lmb') return 'Left Click';
    if (kind === 'dbl-lmb') return 'Double Left Click';
    if (kind === 'lmb-drag') return 'Left Drag';
    return '';
  }

  function token(kind, label, down, sep) {
    var k = (kind === 'lmb' || kind === 'dbl-lmb' || kind === 'lmb-drag' || kind === 'key') ? kind : 'key';
    var lbl = (label === undefined || label === null) ? defaultLabelForKind(k) : String(label);
    return { kind: k, label: lbl, down: !!down, sep: sep };
  }

  function lmb(label, down, sep) {
    return token('lmb', label === undefined ? 'Left Click' : label, down, sep);
  }

  function dblLmb(label, down, sep) {
    return token('dbl-lmb', label === undefined ? 'Double Left Click' : label, down, sep);
  }

  function lmbDrag(label, down, sep) {
    return token('lmb-drag', label === undefined ? 'Left Drag' : label, down, sep);
  }

  function keyTok(label, down, sep) {
    return token('key', label, down, sep);
  }

  function resolveAction(step) {
    if (!step || typeof step !== 'object') return null;
    if (step.do && typeof step.do === 'object') return step.do;
    return step;
  }

  function resolveDirArrow(a, ctx) {
    if (ctx && typeof ctx.dirArrow === 'string' && ctx.dirArrow !== '') return ctx.dirArrow;
    if (a && typeof a.dir === 'string') {
      var mapped = DIR_ARROWS[a.dir.toLowerCase()];
      if (mapped) return mapped;
    }
    if (a && typeof a.axis === 'string') {
      var ax = a.axis.toLowerCase();
      var sign = a.sign !== undefined ? a.sign : (a.dist !== undefined ? a.dist : 1);
      if (ax === 'x') return sign < 0 ? '←' : '→';
      if (ax === 'y') return sign < 0 ? '↓' : '↑';
    }
    if (a && isFiniteNum(a.dx) && a.dx !== 0) return a.dx < 0 ? '←' : '→';
    if (a && isFiniteNum(a.dy) && a.dy !== 0) return a.dy < 0 ? '↓' : '↑';
    return '→';
  }

  function resolveDist(a, ctx) {
    if (a && a.dist !== undefined) return a.dist;
    if (a && a.distance !== undefined) return a.distance;
    if (a && a.value !== undefined) return a.value;
    if (ctx && ctx.dist !== undefined) return ctx.dist;
    return undefined;
  }

  function resolveAngle(a, ctx) {
    if (a && a.angle !== undefined) return a.angle;
    if (a && a.theta !== undefined) return a.theta;
    if (a && a.deg !== undefined) return a.deg;
    if (ctx && ctx.angle !== undefined) return ctx.angle;
    return 0;
  }

  function resolveBankCount(a, ctx) {
    if (a && Array.isArray(a.refs)) return a.refs.length;
    if (a && isFiniteNum(a.count)) return a.count;
    if (ctx && isFiniteNum(ctx.bankCount)) return ctx.bankCount;
    return 1;
  }

  function resolveActionLabel(a) {
    var act = a && a.action ? String(a.action) : '';
    return BANK_ACTION_LABELS[act] || act;
  }

  function isProjectAuto(a, ctx) {
    if (ctx && (ctx.sideViewAuto || ctx.auto)) return true;
    if (a && (a.auto || a.sideView)) return true;
    return resolveDist(a, ctx) === undefined && (!a || a.y === undefined);
  }

  function previewForStep(step, ctx) {
    var a = resolveAction(step);
    var c = ctx || {};
    if (!a || !a.op) return null;
    var op = a.op;

    if (op === 'setup' || op === 'note') return null;

    if (op === 'place') {
      var onXY = !!(c.onXY || a.onXY);
      return {
        tokens: [lmb('Left Click', false)],
        note: onXY ? 'Left Click ×2 on XY' : ('Place point (' + a.x + ', ' + a.y + ')')
      };
    }

    if (op === 'select') {
      return {
        tokens: [lmb('Left Click', false)],
        note: 'Select point'
      };
    }

    if (op === 'typed-offset') {
      var arrow = resolveDirArrow(a, c);
      var offDist = resolveDist(a, c);
      var offStr = offDist === undefined ? '0' : String(offDist);
      return {
        tokens: [keyTok(arrow, false), keyTok(offStr, false), keyTok('Enter', false)],
        typed: offStr,
        note: 'Offset ΔX/ΔY'
      };
    }

    if (op === 'project') {
      if (isProjectAuto(a, c)) {
        return {
          tokens: [keyTok('P', false)],
          note: 'Project across XY'
        };
      }
      var pjDist = resolveDist(a, c);
      var pjStr = pjDist !== undefined ? String(pjDist) : String(a.y);
      return {
        tokens: [keyTok('P', false), keyTok(pjStr, false), keyTok('Enter', false)],
        typed: pjStr,
        note: 'Project across XY'
      };
    }

    if (op === 'plot') {
      var plDist = resolveDist(a, c);
      var plStr = plDist === undefined ? '0' : String(plDist);
      var lineRef = a.lineRef !== undefined ? a.lineRef : (a.line !== undefined ? a.line : c.lineRef);
      var plTokens = lineRef === 'XY'
        ? [keyTok('Alt', false), lmb('Left Click', false), keyTok(plStr, false), keyTok('Enter', false)]
        : [lmb('Left Click', false), keyTok(plStr, false), keyTok('Enter', false)];
      return {
        tokens: plTokens,
        typed: plStr,
        note: '⊥ Plot ' + plStr + ' mm'
      };
    }

    if (op === 'polar') {
      var ang = resolveAngle(a, c);
      var polDist = resolveDist(a, c);
      var polStr = polDist === undefined ? '0' : String(polDist);
      return {
        tokens: [
          keyTok('Ctrl', false),
          lmb('Left Click', false),
          lmb('Left Click', false),
          keyTok(String(ang) + '°', false),
          keyTok(polStr + ' mm', false),
          keyTok('Enter', false)
        ],
        note: 'Polar ∠ / r'
      };
    }

    if (op === 'anchor') {
      var ancNote = a.member ? ('Anchor ' + a.member) : 'Anchor dot';
      return {
        tokens: [keyTok('Ctrl', false), lmb('Left Click', false)],
        note: ancNote
      };
    }

    if (op === 'lock') {
      return {
        tokens: [lmb('Left Click', false)],
        note: 'Lock endpoint'
      };
    }

    if (op === 'type') {
      var tb = String(a.bis || 'A');
      return {
        tokens: [keyTok(tb, false)],
        note: 'Type ' + tb + ' line'
      };
    }

    if (op === 'project-start') {
      return { tokens: [keyTok('P', false)], note: 'Start projection' };
    }
    if (op === 'project-type') {
      var pjt = String(resolveDist(a, c) || 0);
      return { tokens: [keyTok(pjt, false), keyTok('Enter', false)], typed: pjt, note: 'Project ' + pjt + ' mm' };
    }
    if (op === 'plot-start') {
      var psXY = a.lineRef === 'XY';
      return {
        tokens: psXY ? [keyTok('Alt', false), lmb('Left Click', false)] : [lmb('Left Click', false)],
        note: psXY ? 'Grab XY line' : 'Pick baseline'
      };
    }
    if (op === 'plot-type') {
      var plt = String(resolveDist(a, c) || 0);
      return { tokens: [keyTok(plt, false), keyTok('Enter', false)], typed: plt, note: '⊥ Plot ' + plt + ' mm' };
    }
    if (op === 'polar-bank') {
      return { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: 'Bank polar origin' };
    }
    if (op === 'polar-base') {
      return { tokens: [lmb('Left Click', false)], note: 'Pick polar baseline' };
    }
    if (op === 'polar-angle') {
      var pa = String(resolveAngle(a, c));
      return { tokens: [keyTok(pa, false), keyTok('Enter', false)], typed: pa + '°', note: 'Lock angle ' + pa + '°' };
    }
    if (op === 'polar-dist') {
      var pd = String(resolveDist(a, c) || 0);
      return { tokens: [keyTok(pd, false), keyTok('Enter', false)], typed: pd, note: 'Polar dist ' + pd + ' mm' };
    }
    if (op === 'bank-add') {
      var bn = (a.index && a.total) ? ('Bank point ' + a.index + '/' + a.total) : 'Bank point';
      return { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: bn };
    }
    if (op === 'bank-bis') {
      var bb = String(a.bis || 'A');
      return { tokens: [keyTok(bb, false)], note: 'Set Type ' + bb };
    }
    if (op === 'bank-key') {
      var bk = String(a.key || BANK_ACTION_KEYS[a.action] || '');
      return { tokens: [keyTok(bk, false)], note: resolveActionLabel(a) + ' shortcut' };
    }
    if (op === 'restyle-select') {
      return { tokens: [keyTok('Alt', false), lmb('Left Click', false)], note: 'Select entity' };
    }
    if (op === 'restyle-key') {
      var rk = String(a.bis || 'A');
      return { tokens: [keyTok(rk, false)], note: 'Restyle Type ' + rk };
    }
    if (op === 'rename-open') {
      return { tokens: [dblLmb('Double Left Click', false)], note: 'Open label editor' };
    }
    if (op === 'rename-type') {
      var rt = String(a.name || '');
      return { tokens: [keyTok(rt, false), keyTok('Enter', false)], typed: rt, note: 'Type & commit label' };
    }

    if (op === 'rename') {
      var rName = String(a.name || '');
      return {
        tokens: [dblLmb('Double Left Click', false), keyTok(rName, false), keyTok('Enter', false)],
        typed: rName,
        note: 'Rename station'
      };
    }

    if (op === 'bank') {
      var bCount = resolveBankCount(a, c);
      return {
        tokens: [keyTok('Ctrl', false), lmb('Left Click', false)],
        note: 'Bank ' + bCount + (bCount === 1 ? ' point' : ' points')
      };
    }

    if (op === 'bank-action') {
      return {
        tokens: [lmb('Left Click', false)],
        note: 'Bank → ' + resolveActionLabel(a)
      };
    }

    if (op === 'restyle') {
      var rBis = String(a.bis || '');
      return {
        tokens: [keyTok('Alt', false), lmb('Left Click', false), keyTok(rBis, false)],
        note: 'Restyle Type ' + rBis
      };
    }

    if (op === 'move') {
      var mx = a.x !== undefined ? a.x : a.toX;
      var my = a.y !== undefined ? a.y : a.toY;
      return {
        tokens: [lmbDrag('Left Drag', false)],
        note: 'Drag point to (' + mx + ', ' + my + ')'
      };
    }

    if (op === 'check') {
      return {
        tokens: [lmb('Left Click', false)],
        note: 'Check hidden'
      };
    }

    return null;
  }

  function framesForTyping(text, currentText, modeLabel) {
    var target = (text === undefined || text === null) ? '' : String(text);
    var cur = (currentText === undefined || currentText === null) ? '' : String(currentText);
    var prefix = modeLabel ? (String(modeLabel) + ' · ') : '';
    var frames = [];
    var buf = cur;

    while (buf.length > 0) {
      buf = buf.slice(0, -1);
      var bsNote = prefix + 'Clear';
      frames.push({
        op: 'backspace',
        key: 'Backspace',
        typed: buf,
        idle: { tokens: [keyTok('Backspace', false)], typed: buf, note: bsNote },
        down: { tokens: [keyTok('Backspace', true)], typed: buf, note: bsNote }
      });
    }

    for (var i = 0; i < target.length; i++) {
      var ch = target.charAt(i);
      buf += ch;
      var chNote = prefix + 'Type';
      frames.push({
        op: 'char',
        key: ch,
        typed: buf,
        idle: { tokens: [keyTok(ch, false)], typed: buf, note: chNote },
        down: { tokens: [keyTok(ch, true)], typed: buf, note: chNote }
      });
    }

    var entNote = prefix + 'Commit';
    frames.push({
      op: 'enter',
      key: 'Enter',
      typed: buf,
      idle: { tokens: [keyTok('Enter', false)], typed: buf, note: entNote },
      down: { tokens: [keyTok('Enter', true)], typed: buf, note: entNote }
    });

    return frames;
  }

  function framesForStep(step, ctx) {
    var a = resolveAction(step);
    var c = ctx || {};
    if (!a || !a.op) return null;
    var op = a.op;

    if (op === 'setup' || op === 'note') return null;

    if (op === 'place') {
      var placeNote = 'Place point (' + a.x + ', ' + a.y + ')';
      return {
        approach: { tokens: [lmb('Left Click', false)], note: placeNote },
        down: { tokens: [lmb('Left Click', true)], note: placeNote },
        up: { tokens: [lmb('Left Click', false)], note: placeNote },
        xyApproach: { tokens: [lmb('Left Click', false)], note: 'Place on XY (2nd click)' },
        xyDown: { tokens: [lmb('Left Click', true)], note: 'Place on XY' },
        xyUp: { tokens: [lmb('Left Click', false)], note: placeNote }
      };
    }

    if (op === 'select') {
      return {
        approach: { tokens: [lmb('Left Click', false)], note: 'Select point' },
        down: { tokens: [lmb('Left Click', true)], note: 'Select point' },
        up: { tokens: [lmb('Left Click', false)], note: 'Select point' }
      };
    }

    if (op === 'typed-offset') {
      var arrow = resolveDirArrow(a, c);
      var offDist = resolveDist(a, c);
      var offStr = offDist === undefined ? '0' : String(offDist);
      return {
        approach: { tokens: [keyTok(arrow, false)], note: 'Offset ' + arrow },
        typing: framesForTyping(offStr, '', 'Offset ' + arrow),
        done: { tokens: [keyTok('Enter', false)], typed: offStr, note: 'Offset ' + arrow + ' ' + offStr + ' mm' }
      };
    }

    if (op === 'project') {
      var autoProj = isProjectAuto(a, c);
      var pjDist = resolveDist(a, c);
      var pjStr = pjDist !== undefined ? String(pjDist) : (a.y !== undefined ? String(a.y) : '');
      return {
        selectApproach: { tokens: [lmb('Left Click', false)], note: 'Select point to project' },
        selectDown: { tokens: [lmb('Left Click', true)], note: 'Select point to project' },
        pressPDown: { tokens: [keyTok('P', true)], note: 'Project across XY' },
        pressPUp: { tokens: [keyTok('P', false)], note: 'Project across XY' },
        typing: autoProj ? [] : framesForTyping(pjStr, '', 'Project'),
        done: autoProj
          ? { tokens: [keyTok('P', false)], note: 'Project across XY' }
          : { tokens: [keyTok('Enter', false)], typed: pjStr, note: 'Project ' + pjStr + ' mm' }
      };
    }

    if (op === 'plot') {
      var plDist = resolveDist(a, c);
      var plStr = plDist === undefined ? '0' : String(plDist);
      var lineRef = a.lineRef !== undefined ? a.lineRef : (a.line !== undefined ? a.line : c.lineRef);
      var isXY = lineRef === 'XY';
      return {
        baselineApproach: {
          tokens: isXY ? [keyTok('Alt', false), lmb('Left Click', false)] : [lmb('Left Click', false)],
          note: isXY ? 'Grab XY ground line' : 'Pick baseline'
        },
        baselineDown: {
          tokens: isXY ? [keyTok('Alt', true), lmb('Left Click', true)] : [lmb('Left Click', true)],
          note: isXY ? 'Grab XY ground line' : 'Pick baseline'
        },
        baselineUp: {
          tokens: isXY ? [keyTok('Alt', false), lmb('Left Click', false)] : [lmb('Left Click', false)],
          note: isXY ? 'Grab XY ground line' : 'Pick baseline'
        },
        sideApproach: { tokens: [lmb('Left Click', false)], note: 'Choose side for ⊥ Plot' },
        typing: framesForTyping(plStr, '', 'Plot'),
        done: { tokens: [keyTok('Enter', false)], typed: plStr, note: '⊥ Plot ' + plStr + ' mm' }
      };
    }

    if (op === 'polar') {
      var ang = resolveAngle(a, c);
      var polDist = resolveDist(a, c);
      var polStr = polDist === undefined ? '0' : String(polDist);
      return {
        bankApproach: { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: 'Bank polar origin' },
        bankDown: { tokens: [keyTok('Ctrl', true), lmb('Left Click', true)], note: 'Bank polar origin' },
        bankUp: { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: 'Bank polar origin' },
        baseApproach: { tokens: [lmb('Left Click', false)], note: 'Pick polar baseline' },
        baseDown: { tokens: [lmb('Left Click', true)], note: 'Pick polar baseline' },
        baseUp: { tokens: [lmb('Left Click', false)], note: 'Pick polar baseline' },
        angleApproach: { tokens: [lmb('Left Click', false)], note: 'Aim side for ∠' },
        angleTyping: framesForTyping(String(ang), '', 'Polar ∠'),
        distTyping: framesForTyping(polStr, '', 'Polar r'),
        done: { tokens: [keyTok('Enter', false)], typed: String(ang) + '° / ' + polStr + ' mm', note: 'Polar ∠ / r' }
      };
    }

    if (op === 'anchor') {
      var ancNote = a.member ? ('Anchor ' + a.member) : 'Anchor dot';
      var pickNote = 'Pick member ' + (a.member || '');
      return {
        approach: { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: ancNote },
        down: { tokens: [keyTok('Ctrl', true), lmb('Left Click', true)], note: ancNote },
        up: { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: ancNote },
        menuApproach: { tokens: [lmb('Left Click', false)], note: pickNote },
        menuDown: { tokens: [lmb('Left Click', true)], note: pickNote },
        menuUp: { tokens: [lmb('Left Click', false)], note: pickNote }
      };
    }

    if (op === 'lock') {
      return {
        approach: { tokens: [lmb('Left Click', false)], note: 'Lock endpoint' },
        down: { tokens: [lmb('Left Click', true)], note: 'Lock endpoint' },
        up: { tokens: [lmb('Left Click', false)], note: 'Lock endpoint' },
        menuApproach: { tokens: [lmb('Left Click', false)], note: 'Pick destination' },
        menuDown: { tokens: [lmb('Left Click', true)], note: 'Pick destination' },
        menuUp: { tokens: [lmb('Left Click', false)], note: 'Pick destination' }
      };
    }

    if (op === 'type') {
      var tCode = String(a.bis || 'A');
      var typeNote = 'Type ' + tCode + ' line';
      return {
        approach: { tokens: [keyTok(tCode, false)], note: typeNote },
        down: { tokens: [keyTok(tCode, true)], note: typeNote },
        up: { tokens: [keyTok(tCode, false)], note: typeNote }
      };
    }

    if (op === 'project-start') {
      return {
        approach: { tokens: [keyTok('P', false)], note: 'Start projection' },
        down: { tokens: [keyTok('P', true)], note: 'Start projection' },
        up: { tokens: [keyTok('P', false)], note: 'Start projection' }
      };
    }
    if (op === 'project-type') {
      var pjtStr = String(resolveDist(a, c) || 0);
      return {
        approach: { tokens: [keyTok(pjtStr, false)], note: 'Project ' + pjtStr + ' mm' },
        typing: framesForTyping(pjtStr, '', 'Project'),
        done: { tokens: [keyTok('Enter', false)], typed: pjtStr, note: 'Projected ' + pjtStr + ' mm' }
      };
    }
    if (op === 'plot-start') {
      var pXY = a.lineRef === 'XY';
      return {
        approach: { tokens: pXY ? [keyTok('Alt', false), lmb('Left Click', false)] : [lmb('Left Click', false)], note: pXY ? 'Grab XY line' : 'Pick baseline' },
        down: { tokens: pXY ? [keyTok('Alt', true), lmb('Left Click', true)] : [lmb('Left Click', true)], note: pXY ? 'Grab XY line' : 'Pick baseline' },
        up: { tokens: pXY ? [keyTok('Alt', false), lmb('Left Click', false)] : [lmb('Left Click', false)], note: pXY ? 'Grab XY line' : 'Pick baseline' }
      };
    }
    if (op === 'plot-type') {
      var pltStr = String(resolveDist(a, c) || 0);
      return {
        approach: { tokens: [keyTok(pltStr, false)], note: 'Aim side · ⊥ ' + pltStr + ' mm' },
        typing: framesForTyping(pltStr, '', 'Plot'),
        done: { tokens: [keyTok('Enter', false)], typed: pltStr, note: '⊥ Plot ' + pltStr + ' mm' }
      };
    }
    if (op === 'polar-bank') {
      return {
        approach: { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: 'Bank polar origin' },
        down: { tokens: [keyTok('Ctrl', true), lmb('Left Click', true)], note: 'Bank polar origin' },
        up: { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: 'Bank polar origin' }
      };
    }
    if (op === 'polar-base') {
      return {
        approach: { tokens: [lmb('Left Click', false)], note: 'Pick polar baseline' },
        down: { tokens: [lmb('Left Click', true)], note: 'Pick polar baseline' },
        up: { tokens: [lmb('Left Click', false)], note: 'Pick polar baseline' }
      };
    }
    if (op === 'polar-angle') {
      var paStr = String(resolveAngle(a, c));
      return {
        approach: { tokens: [keyTok(paStr, false)], note: 'Aim side · ∠ ' + paStr + '°' },
        typing: framesForTyping(paStr, '', 'Polar ∠'),
        done: { tokens: [keyTok('Enter', false)], typed: paStr + '°', note: 'Angle ' + paStr + '° locked' }
      };
    }
    if (op === 'polar-dist') {
      var pdStr = String(resolveDist(a, c) || 0);
      return {
        approach: { tokens: [keyTok(pdStr, false)], note: 'Polar r = ' + pdStr + ' mm' },
        typing: framesForTyping(pdStr, '', 'Polar r'),
        done: { tokens: [keyTok('Enter', false)], typed: pdStr + ' mm', note: 'Polar point placed' }
      };
    }
    if (op === 'bank-add') {
      var bNote = (a.index && a.total) ? ('Bank point ' + a.index + '/' + a.total) : 'Bank point';
      return {
        approach: { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: bNote },
        down: { tokens: [keyTok('Ctrl', true), lmb('Left Click', true)], note: bNote },
        up: { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: bNote }
      };
    }
    if (op === 'bank-bis') {
      var bbCode = String(a.bis || 'A');
      return {
        approach: { tokens: [keyTok(bbCode, false)], note: 'Set Type ' + bbCode },
        down: { tokens: [keyTok(bbCode, true)], note: 'Set Type ' + bbCode },
        up: { tokens: [keyTok(bbCode, false)], note: 'Type ' + bbCode + ' active' }
      };
    }
    if (op === 'bank-key') {
      var bkCode = String(a.key || BANK_ACTION_KEYS[a.action] || '');
      var bkNote = resolveActionLabel(a) + ' (' + bkCode + ')';
      return {
        approach: { tokens: [keyTok(bkCode, false)], note: bkNote },
        down: { tokens: [keyTok(bkCode, true)], note: bkNote },
        up: { tokens: [keyTok(bkCode, false)], note: bkNote }
      };
    }
    if (op === 'restyle-select') {
      return {
        approach: { tokens: [keyTok('Alt', false), lmb('Left Click', false)], note: 'Select entity' },
        down: { tokens: [keyTok('Alt', true), lmb('Left Click', true)], note: 'Select entity' },
        up: { tokens: [keyTok('Alt', false), lmb('Left Click', false)], note: 'Entity selected' }
      };
    }
    if (op === 'restyle-key') {
      var rkCode = String(a.bis || 'A');
      return {
        approach: { tokens: [keyTok(rkCode, false)], note: 'Restyle Type ' + rkCode },
        down: { tokens: [keyTok(rkCode, true)], note: 'Restyle Type ' + rkCode },
        up: { tokens: [keyTok(rkCode, false)], note: 'Type ' + rkCode }
      };
    }
    if (op === 'rename-open') {
      return {
        approach: { tokens: [dblLmb('Double Left Click', false)], note: 'Open label editor' },
        down: { tokens: [dblLmb('Double Left Click', true)], note: 'Open label editor' },
        up: { tokens: [dblLmb('Double Left Click', false)], note: 'Editing label' }
      };
    }
    if (op === 'rename-type') {
      var rtName = String(a.name || '');
      return {
        typing: framesForTyping(rtName, c.currentLabel || '', 'Rename'),
        done: { tokens: [keyTok('Enter', false)], typed: rtName, note: 'Renamed → ' + rtName }
      };
    }

    if (op === 'rename') {
      var rName = String(a.name || '');
      var renNote = 'Rename → ' + rName;
      return {
        approach: { tokens: [dblLmb('Double Left Click', false)], note: renNote },
        down: { tokens: [dblLmb('Double Left Click', true)], note: renNote },
        typing: framesForTyping(rName, c.currentLabel || '', 'Rename'),
        done: { tokens: [keyTok('Enter', false)], typed: rName, note: 'Renamed' }
      };
    }

    if (op === 'bank') {
      var bCount = resolveBankCount(a, c);
      var bankNote = 'Bank ' + bCount + (bCount === 1 ? ' point' : ' points');
      return {
        approach: { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: bankNote },
        down: { tokens: [keyTok('Ctrl', true), lmb('Left Click', true)], note: bankNote },
        up: { tokens: [keyTok('Ctrl', false), lmb('Left Click', false)], note: bankNote }
      };
    }

    if (op === 'bank-action') {
      var cycNote = a.bis ? ('Cycle → Type ' + a.bis) : 'Cycle line type';
      var actNote = 'Bank → ' + resolveActionLabel(a);
      return {
        cycleApproach: { tokens: [lmb('Left Click', false)], note: cycNote },
        cycleDown: { tokens: [lmb('Left Click', true)], note: cycNote },
        cycleUp: { tokens: [lmb('Left Click', false)], note: cycNote },
        actionApproach: { tokens: [lmb('Left Click', false)], note: actNote },
        actionDown: { tokens: [lmb('Left Click', true)], note: actNote },
        actionUp: { tokens: [lmb('Left Click', false)], note: actNote }
      };
    }

    if (op === 'restyle') {
      var rsBis = String(a.bis || '');
      var rsNote = 'Restyle Type ' + rsBis;
      return {
        selectApproach: { tokens: [keyTok('Alt', false), lmb('Left Click', false)], note: 'Select entity' },
        selectDown: { tokens: [keyTok('Alt', true), lmb('Left Click', true)], note: 'Select entity' },
        selectUp: { tokens: [keyTok('Alt', false), lmb('Left Click', false)], note: 'Select entity' },
        keyDown: { tokens: [keyTok(rsBis, true)], note: rsNote },
        keyUp: { tokens: [keyTok(rsBis, false)], note: rsNote }
      };
    }

    if (op === 'move') {
      var mx = a.x !== undefined ? a.x : a.toX;
      var my = a.y !== undefined ? a.y : a.toY;
      var mvNote = 'Drag point to (' + mx + ', ' + my + ')';
      return {
        approach: { tokens: [lmbDrag('Left Drag', false)], note: mvNote },
        dragDown: { tokens: [lmbDrag('Left Drag', true)], note: mvNote },
        dragging: { tokens: [lmbDrag('Left Drag', true)], note: mvNote },
        dragUp: { tokens: [lmbDrag('Left Drag', false)], note: mvNote }
      };
    }

    if (op === 'check') {
      return {
        approach: { tokens: [lmb('Left Click', false)], note: 'Check hidden' },
        down: { tokens: [lmb('Left Click', true)], note: 'Check hidden' },
        up: { tokens: [lmb('Left Click', false)], note: 'Check hidden' }
      };
    }

    return null;
  }

  function validateRef(errors, tag, ref, placed, label) {
    if (!isRef(ref)) {
      errors.push(tag + ': ' + label + ' needs a @N ref');
      return false;
    }
    if (Number(ref.slice(1)) > placed) {
      errors.push(tag + ': ' + label + ' ref before its place');
      return false;
    }
    return true;
  }

  function validateScript(script) {
    var errors = [];
    if (!Array.isArray(script)) return { ok: false, errors: ['script must be an array'] };
    var placed = 0;

    for (var i = 0; i < script.length; i++) {
      var tag = 'step ' + (i + 1);
      var st = script[i];
      if (!st || typeof st !== 'object') {
        errors.push(tag + ': not an object');
        continue;
      }
      if (!isNonEmptyStr(st.say)) {
        errors.push(tag + ': empty saying');
      }
      var a = st.do;
      if (!a || typeof a !== 'object') {
        errors.push(tag + ': missing action');
        continue;
      }
      if (EXTENDED_OPS.indexOf(a.op) === -1) {
        errors.push(tag + ': unknown op ' + String(a.op));
        continue;
      }

      if (a.op === 'place') {
        placed++;
        if (!isFiniteNum(a.x) || !isFiniteNum(a.y)) {
          errors.push(tag + ': place needs finite x/y');
        }
      } else if (a.op === 'select') {
        if (a.target !== undefined) {
          if (!isNonEmptyStr(a.target)) errors.push(tag + ': select target must be a non-empty string');
        } else {
          validateRef(errors, tag, a.ref, placed, 'select');
        }
      } else if (a.op === 'typed-offset') {
        if (a.ref !== undefined) validateRef(errors, tag, a.ref, placed, 'typed-offset');
        var offDist = a.dist !== undefined ? a.dist : a.distance;
        if (!isFiniteNum(offDist)) {
          errors.push(tag + ': typed-offset needs finite dist');
        }
        if (a.dir !== undefined && (typeof a.dir !== 'string' || !DIR_ARROWS[a.dir.toLowerCase()])) {
          errors.push(tag + ': unknown typed-offset dir ' + String(a.dir));
        }
        placed++;
      } else if (a.op === 'project') {
        if (a.ref !== undefined) validateRef(errors, tag, a.ref, placed, 'project');
        var pjDist = a.dist !== undefined ? a.dist : a.distance;
        if (pjDist !== undefined && !isFiniteNum(pjDist)) {
          errors.push(tag + ': project dist must be finite');
        }
        if (a.y !== undefined && !isFiniteNum(a.y)) {
          errors.push(tag + ': project y must be finite');
        }
        placed++;
      } else if (a.op === 'plot') {
        var plDist = a.dist !== undefined ? a.dist : a.distance;
        if (!isFiniteNum(plDist)) {
          errors.push(tag + ': plot needs finite dist');
        }
        if (a.lineRef !== undefined && a.lineRef !== 'XY') {
          if (a.lineRef && typeof a.lineRef === 'object') {
            validateRef(errors, tag, a.lineRef.p1, placed, 'plot lineRef.p1');
            validateRef(errors, tag, a.lineRef.p2, placed, 'plot lineRef.p2');
          } else if (isRef(a.lineRef)) {
            validateRef(errors, tag, a.lineRef, placed, 'plot lineRef');
          } else if (!isNonEmptyStr(a.lineRef)) {
            errors.push(tag + ': plot lineRef must be valid');
          }
        }
        if (a.p1 !== undefined) validateRef(errors, tag, a.p1, placed, 'plot p1');
        if (a.p2 !== undefined) validateRef(errors, tag, a.p2, placed, 'plot p2');
        placed++;
      } else if (a.op === 'polar') {
        if (a.ref !== undefined) validateRef(errors, tag, a.ref, placed, 'polar');
        if (a.origin !== undefined) validateRef(errors, tag, a.origin, placed, 'polar origin');
        if (a.lineRef && typeof a.lineRef === 'object') {
          validateRef(errors, tag, a.lineRef.p1, placed, 'polar lineRef.p1');
          validateRef(errors, tag, a.lineRef.p2, placed, 'polar lineRef.p2');
        }
        if (a.baseRef !== undefined && isRef(a.baseRef)) {
          validateRef(errors, tag, a.baseRef, placed, 'polar baseRef');
        }
        var polAng = a.angle !== undefined ? a.angle : (a.theta !== undefined ? a.theta : a.deg);
        var polDist = a.dist !== undefined ? a.dist : a.distance;
        if (!isFiniteNum(polAng)) errors.push(tag + ': polar needs finite angle');
        if (!isFiniteNum(polDist)) errors.push(tag + ': polar needs finite dist');
        placed++;
      } else if (a.op === 'anchor') {
        validateRef(errors, tag, a.ref, placed, 'anchor');
        if (a.member !== null && a.member !== undefined && typeof a.member !== 'string') {
          errors.push(tag + ': member must be a string or null');
        }
      } else if (a.op === 'lock') {
        validateRef(errors, tag, a.ref, placed, 'lock');
      } else if (a.op === 'type') {
        if (BIS_CODES.indexOf(a.bis) === -1) {
          errors.push(tag + ': unknown BIS ' + String(a.bis));
        }
      } else if (a.op === 'rename') {
        if (a.target !== undefined) {
          if (!isNonEmptyStr(a.target)) errors.push(tag + ': rename target must name a station');
        } else {
          validateRef(errors, tag, a.ref, placed, 'rename');
        }
        if (!isNonEmptyStr(a.name)) errors.push(tag + ': rename needs a name');
      } else if (a.op === 'bank') {
        if (Array.isArray(a.refs)) {
          if (a.refs.length === 0) errors.push(tag + ': bank refs must not be empty');
          for (var j = 0; j < a.refs.length; j++) {
            validateRef(errors, tag, a.refs[j], placed, 'bank');
          }
        } else if (a.ref !== undefined) {
          validateRef(errors, tag, a.ref, placed, 'bank');
        } else {
          errors.push(tag + ': bank needs refs array');
        }
      } else if (a.op === 'bank-action') {
        if (BANK_ACTIONS.indexOf(a.action) === -1) {
          errors.push(tag + ': unknown bank action ' + String(a.action));
        }
        if (a.bis !== undefined && a.bis !== null && BIS_CODES.indexOf(a.bis) === -1) {
          errors.push(tag + ': unknown BIS ' + String(a.bis));
        }
      } else if (a.op === 'restyle') {
        if (BIS_CODES.indexOf(a.bis) === -1) {
          errors.push(tag + ': unknown BIS ' + String(a.bis));
        }
        if (a.ref !== undefined) validateRef(errors, tag, a.ref, placed, 'restyle');
        if (Array.isArray(a.refs)) {
          for (var k = 0; k < a.refs.length; k++) {
            validateRef(errors, tag, a.refs[k], placed, 'restyle');
          }
        }
        if (a.target !== undefined) {
          if (a.target && typeof a.target === 'object') {
            if (a.target.kind === 'last') {
            } else if (a.target.p1 !== undefined || a.target.p2 !== undefined) {
              validateRef(errors, tag, a.target.p1, placed, 'restyle target.p1');
              validateRef(errors, tag, a.target.p2, placed, 'restyle target.p2');
            } else {
              errors.push(tag + ': restyle target object must specify kind or p1/p2');
            }
          } else if (!isNonEmptyStr(a.target)) {
            errors.push(tag + ': restyle target must be valid');
          }
        }
      } else if (a.op === 'move') {
        if (a.target !== undefined) {
          if (!isNonEmptyStr(a.target)) errors.push(tag + ': move target must be non-empty string');
        } else {
          validateRef(errors, tag, a.ref, placed, 'move');
        }
        var mx = a.x !== undefined ? a.x : a.toX;
        var my = a.y !== undefined ? a.y : a.toY;
        if (!isFiniteNum(mx) || !isFiniteNum(my)) {
          errors.push(tag + ': move needs finite x/y');
        }
      } else if (a.op === 'project-type' || a.op === 'plot-type' || a.op === 'polar-dist') {
        placed++;
      }
    }

    return { ok: errors.length === 0, errors: errors };
  }

  function validateLesson(lesson) {
    var errors = [];
    if (!lesson || typeof lesson !== 'object') {
      return { ok: false, errors: ['lesson must be an object'] };
    }
    if (!isNonEmptyStr(lesson.id)) errors.push('lesson.id must be a non-empty string');
    if (!isNonEmptyStr(lesson.category)) errors.push('lesson.category must be a non-empty string');
    if (!isNonEmptyStr(lesson.title)) errors.push('lesson.title must be a non-empty string');
    if (!isNonEmptyStr(lesson.subtitle)) errors.push('lesson.subtitle must be a non-empty string');
    if (!Array.isArray(lesson.badges)) {
      errors.push('lesson.badges must be an array');
    } else {
      for (var i = 0; i < lesson.badges.length; i++) {
        if (!isNonEmptyStr(lesson.badges[i])) {
          errors.push('lesson.badges[' + i + '] must be a non-empty string');
        }
      }
    }
    var sv = validateScript(lesson.script);
    if (!sv.ok) {
      for (var j = 0; j < sv.errors.length; j++) {
        errors.push(sv.errors[j]);
      }
    }
    return { ok: errors.length === 0, errors: errors };
  }

  function expandScript(script) {
    if (!Array.isArray(script)) return [];
    var out = [];
    var curBis = 'A';
    var selectedRef = null;
    for (var i = 0; i < script.length; i++) {
      var st = script[i];
      if (!st || !st.do) continue;
      var a = st.do;
      if (a.op === 'setup') {
        curBis = 'A';
        selectedRef = null;
        out.push(st);
      } else if (a.op === 'select') {
        selectedRef = a.ref || null;
        out.push(st);
      } else if (a.op === 'project') {
        if (a.ref && selectedRef !== a.ref) {
          out.push({
            say: 'Left Click ' + a.ref + ' to select the point to project.',
            do: { op: 'select', ref: a.ref }
          });
          selectedRef = a.ref;
        }
        out.push({
          say: 'Press P to start orthographic projection across XY.',
          do: { op: 'project-start', ref: a.ref }
        });
        if (a.dist !== undefined) {
          out.push({
            say: st.say,
            do: { op: 'project-type', ref: a.ref, dist: a.dist }
          });
        }
        selectedRef = null;
      } else if (a.op === 'plot') {
        var isXY = a.lineRef === 'XY';
        out.push({
          say: isXY ? 'Alt + Left Click XY to start perpendicular ⊥ Plot from the ground line.' :
            'Left Click the baseline segment to start perpendicular ⊥ Plot.',
          do: { op: 'plot-start', lineRef: a.lineRef, x: a.x }
        });
        out.push({
          say: st.say,
          do: { op: 'plot-type', lineRef: a.lineRef, side: a.side, dist: a.dist, x: a.x }
        });
        selectedRef = null;
      } else if (a.op === 'polar') {
        out.push({
          say: 'Ctrl + Left Click ' + a.ref + ' to bank the polar origin.',
          do: { op: 'polar-bank', ref: a.ref }
        });
        out.push({
          say: 'Left Click the baseline segment to enter Polar angle mode.',
          do: { op: 'polar-base', lineRef: a.lineRef }
        });
        out.push({
          say: 'Aim ' + (a.side === 'cw' ? 'clockwise' : 'counter-clockwise') +
            ', type ' + a.angle + ' and press Enter to lock ∠ ' + a.angle + '°.',
          do: { op: 'polar-angle', ref: a.ref, angle: a.angle, side: a.side }
        });
        out.push({
          say: st.say,
          do: { op: 'polar-dist', dist: a.dist }
        });
        selectedRef = null;
      } else if (a.op === 'bank' && Array.isArray(a.refs)) {
        for (var b = 0; b < a.refs.length; b++) {
          var isLast = b === a.refs.length - 1;
          out.push({
            say: isLast ? st.say : ('Ctrl + Left Click ' + a.refs[b] + ' to bank point ' + (b + 1) + ' of ' + a.refs.length + '.'),
            do: { op: 'bank-add', ref: a.refs[b], index: b + 1, total: a.refs.length }
          });
        }
        selectedRef = null;
      } else if (a.op === 'bank-action') {
        var actKey = BANK_ACTION_KEYS[a.action] || '';
        if (a.action === 'line') {
          var lineBis = a.bis || curBis || 'A';
          out.push({
            say: 'Press ' + actKey + ' to lock the two banked points as a line.',
            do: { op: 'bank-key', action: 'line', key: actKey }
          });
          out.push({
            say: 'Press ' + lineBis + ' — ' + st.say.replace(/^(?:Pick Type [ABEGK] and )?(?:Click|Press) [^ ]+ (?:in [^ ]+ )?(?:to )?/i, ''),
            do: { op: 'type', bis: lineBis }
          });
          curBis = lineBis;
        } else {
          if (a.bis && a.bis !== curBis) {
            out.push({
              say: 'Press ' + a.bis + ' to switch the active line style to Type ' + a.bis + '.',
              do: { op: 'bank-bis', bis: a.bis }
            });
            curBis = a.bis;
          }
          out.push({
            say: 'Press ' + actKey + ' — ' + st.say.replace(/^(?:Pick Type [ABEGK] and )?(?:Click|Press) [^ ]+ (?:in [^ ]+ )?(?:to )?/i, ''),
            do: { op: 'bank-key', action: a.action, key: actKey }
          });
        }
        selectedRef = null;
      } else if (a.op === 'restyle') {
        out.push({
          say: 'Alt + Left Click the edge or curve to select it.',
          do: { op: 'restyle-select', target: a.target }
        });
        out.push({
          say: 'Press ' + a.bis + ' — ' + st.say,
          do: { op: 'restyle-key', bis: a.bis }
        });
        curBis = a.bis;
        selectedRef = null;
      } else if (a.op === 'rename') {
        out.push({
          say: 'Double Left Click the dot to open inline renaming.',
          do: { op: 'rename-open', ref: a.ref, target: a.target }
        });
        out.push({
          say: st.say,
          do: { op: 'rename-type', ref: a.ref, target: a.target, name: a.name }
        });
        selectedRef = a.ref || null;
      } else if (a.op === 'type') {
        curBis = a.bis || curBis;
        out.push({
          say: 'Press ' + a.bis + ' — ' + st.say.replace(/^Pick Type [ABEGK][:.\s-]*/i, ''),
          do: { op: 'type', bis: a.bis }
        });
        selectedRef = null;
      } else {
        if (a.op === 'place' || a.op === 'typed-offset' || a.op === 'anchor' || a.op === 'lock') {
          selectedRef = null;
        }
        out.push(st);
      }
    }
    return out;
  }

  return {
    VERSION: VERSION,
    EXTENDED_OPS: EXTENDED_OPS,
    BIS_CODES: BIS_CODES,
    BANK_ACTIONS: BANK_ACTIONS,
    BANK_ACTION_KEYS: BANK_ACTION_KEYS,
    token: token,
    previewForStep: previewForStep,
    framesForTyping: framesForTyping,
    framesForStep: framesForStep,
    expandScript: expandScript,
    validateScript: validateScript,
    validateLesson: validateLesson
  };
});
