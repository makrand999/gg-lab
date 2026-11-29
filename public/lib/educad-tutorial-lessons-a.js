(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.EduCADTutorialLessonsA = factory();
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var ORTHO_PROJECT_SCRIPT = [
    {
      say: 'Fresh sheet with the XY ground line. Above XY is Elevation (VP); below XY is Plan (HP).',
      do: { op: 'setup', bounds: { x0: -60, x1: 60, y0: -50, y1: 60 }, datum: { x1: -60, x2: 60 } }
    },
    {
      say: "Place the front-left corner a' in Elevation at X −20, Y 30.",
      do: { op: 'place', x: -20, y: 30 }
    },
    {
      say: "Double-click @1 and name it a' (prime marks identify Elevation points).",
      do: { op: 'rename', ref: '@1', name: "a'" }
    },
    {
      say: "Press P with a' selected and type 25: it projects straight across XY to depth 25 mm in Plan.",
      do: { op: 'project', ref: '@1', dist: 25 }
    },
    {
      say: "Click a' again so we can step horizontally by an exact typed distance.",
      do: { op: 'select', ref: '@1' }
    },
    {
      say: "Move right along the horizontal lock, type 40, and press Enter to place b' 40 mm away.",
      do: { op: 'typed-offset', dir: 'right', dist: 40 }
    },
    {
      say: "Double-click the new corner and name it b'.",
      do: { op: 'rename', ref: '@3', name: "b'" }
    },
    {
      say: "Project b' across XY with P and depth 25 to create its matching Plan corner b.",
      do: { op: 'project', ref: '@3', dist: 25 }
    },
    {
      say: "Ctrl+click a' and b' to bank both Elevation endpoints.",
      do: { op: 'bank', refs: ['@1', '@3'] }
    },
    {
      say: "Draw the visible front-view edge a'b' as Type A.",
      do: { op: 'bank-action', action: 'line', bis: 'A' }
    },
    {
      say: 'Ctrl+click Plan corners a and b to bank the top-view endpoints.',
      do: { op: 'bank', refs: ['@2', '@4'] }
    },
    {
      say: 'Draw the matching Plan edge ab as Type A.',
      do: { op: 'bank-action', action: 'line', bis: 'A' }
    },
    {
      say: "Ctrl+click a' and b' once more to measure the front edge.",
      do: { op: 'bank', refs: ['@1', '@3'] }
    },
    {
      say: 'Attach a live 40 mm dimension to the front edge.',
      do: { op: 'bank-action', action: 'dim' }
    },
    {
      say: "Drag b' to X 32, Y 42: its Plan mate b glides sideways on the projector, and edges and dimension update live.",
      do: { op: 'move', ref: '@3', x: 32, y: 42 }
    },
    {
      say: 'Every Elevation point and its Plan mate share one vertical projector, preserving orthographic alignment during edits.',
      do: { op: 'note' }
    }
  ];

  var CONSTRAINTS_PLOT_POLAR_SCRIPT = [
    {
      say: 'Fresh sheet with the XY ground line. Construct exact baselines, polar angles, and perpendicular offsets.',
      do: { op: 'setup', bounds: { x0: -60, x1: 65, y0: -45, y1: 75 }, datum: { x1: -60, x2: 60 } }
    },
    {
      say: 'Place start point @1 in Elevation at X −30, Y 15.',
      do: { op: 'place', x: -30, y: 15 }
    },
    {
      say: 'Select @1 so we can offset horizontally to the right.',
      do: { op: 'select', ref: '@1' }
    },
    {
      say: 'Move right along the axis lock, type 60, and press Enter to place @2 at X 30, Y 15.',
      do: { op: 'typed-offset', dir: 'right', dist: 60 }
    },
    {
      say: 'Ctrl+click @1 to anchor the 60 mm reference baseline.',
      do: { op: 'anchor', ref: '@1', member: null }
    },
    {
      say: 'Click @2 to lock the segment endpoints.',
      do: { op: 'lock', ref: '@2' }
    },
    {
      say: 'Draw the reference baseline as Type B (thin continuous).',
      do: { op: 'type', bis: 'B' }
    },
    {
      say: 'Ctrl+click @1, click the baseline, type 35° counter-clockwise and 50 mm to construct polar point @3.',
      do: { op: 'polar', ref: '@1', lineRef: { p1: '@1', p2: '@2' }, angle: 35, side: 'ccw', dist: 50 }
    },
    {
      say: 'Ctrl+click @1 to start the inclined visible edge.',
      do: { op: 'anchor', ref: '@1', member: null }
    },
    {
      say: 'Click @3 to lock the 35° inclined edge.',
      do: { op: 'lock', ref: '@3' }
    },
    {
      say: 'Draw the 50 mm inclined edge as Type A (thick continuous).',
      do: { op: 'type', bis: 'A' }
    },
    {
      say: 'Click the baseline, move to its upper side, and type 35 to plot @4 exactly 35 mm perpendicular above it.',
      do: { op: 'plot', lineRef: { p1: '@1', p2: '@2' }, side: 'up', dist: 35 }
    },
    {
      say: 'Alt+click the XY datum, move below it, and type 25 to plot @5 at depth 25 mm in Plan.',
      do: { op: 'plot', lineRef: 'XY', side: 'down', dist: 25 }
    },
    {
      say: 'Ctrl+click @1 and @3 to verify the inclined edge length.',
      do: { op: 'bank', refs: ['@1', '@3'] }
    },
    {
      say: 'Place a 50 mm dimension on the inclined edge.',
      do: { op: 'bank-action', action: 'dim' }
    },
    {
      say: 'Typed axis offsets, perpendicular Plot offsets, and Polar angle shots keep every construction exact to the millimeter.',
      do: { op: 'note' }
    }
  ];

  var CURVES_BANKING_SCRIPT = [
    {
      say: 'Fresh sheet framed for Plan and Elevation curves. Ctrl+click banks multiple points for circles, arcs, and splines.',
      do: { op: 'setup', bounds: { x0: -75, x1: 75, y0: -55, y1: 65 }, datum: { x1: -75, x2: 75 } }
    },
    {
      say: 'In Plan below XY, place the circle center @1 at X −35, Y −25.',
      do: { op: 'place', x: -35, y: -25 }
    },
    {
      say: 'Place a rim point @2 at X −15, Y −25 to set a 20 mm radius.',
      do: { op: 'place', x: -15, y: -25 }
    },
    {
      say: 'Ctrl+click center @1 and rim @2 into the selection bank.',
      do: { op: 'bank', refs: ['@1', '@2'] }
    },
    {
      say: 'Construct the 40 mm diameter circle (Type A).',
      do: { op: 'bank-action', action: 'circle2', bis: 'A' }
    },
    {
      say: 'In Plan right, place the arc start point @3 at X 10, Y −35.',
      do: { op: 'place', x: 10, y: -35 }
    },
    {
      say: 'Place the arc mid-point @4 at X 28, Y −15.',
      do: { op: 'place', x: 28, y: -15 }
    },
    {
      say: 'Place the arc end point @5 at X 46, Y −35.',
      do: { op: 'place', x: 46, y: -35 }
    },
    {
      say: 'Ctrl+click all three arc points (@3, @4, @5) in sequence.',
      do: { op: 'bank', refs: ['@3', '@4', '@5'] }
    },
    {
      say: 'Sweep a circular arc (Type A) through all three points.',
      do: { op: 'bank-action', action: 'arc3', bis: 'A' }
    },
    {
      say: 'In Elevation above XY, place four spline control points starting with @6 at X −45, Y 18.',
      do: { op: 'place', x: -45, y: 18 }
    },
    {
      say: 'Place spline control point @7 at X −15, Y 45.',
      do: { op: 'place', x: -15, y: 45 }
    },
    {
      say: 'Place spline control point @8 at X 15, Y 20.',
      do: { op: 'place', x: 15, y: 20 }
    },
    {
      say: 'Place the final spline point @9 at X 45, Y 48.',
      do: { op: 'place', x: 45, y: 48 }
    },
    {
      say: 'Ctrl+click @6 through @9 to bank the four control points.',
      do: { op: 'bank', refs: ['@6', '@7', '@8', '@9'] }
    },
    {
      say: 'Fit a smooth Type A spline through the banked points.',
      do: { op: 'bank-action', action: 'curve', bis: 'A' }
    },
    {
      say: 'Drag control point @7 to X −12, Y 55: the spline updates parametrically in real time.',
      do: { op: 'move', ref: '@7', x: -12, y: 55 }
    },
    {
      say: 'Alt+click the curve and press E to restyle it as a dashed hidden curve.',
      do: { op: 'restyle', target: { kind: 'last' }, bis: 'E' }
    },
    {
      say: 'Alt+click it again and press A to restore it to a thick visible Type A curve.',
      do: { op: 'restyle', target: { kind: 'last' }, bis: 'A' }
    },
    {
      say: 'Ctrl+click banking builds circles, arcs, splines, and polygons; Alt+click plus a BIS key restyles any entity.',
      do: { op: 'note' }
    }
  ];

  var VISIBILITY_RESTYLE_SCRIPT = [
    {
      say: 'Fresh sheet with the XY ground line. Build a stepped L-profile, mark overlap, and restyle hidden and axis lines.',
      do: { op: 'setup', bounds: { x0: -70, x1: 70, y0: -50, y1: 65 }, datum: { x1: -70, x2: 70 } }
    },
    {
      say: 'Place the bottom-left corner @1 of the L-profile at X −40, Y 10.',
      do: { op: 'place', x: -40, y: 10 }
    },
    {
      say: 'Place the bottom-right corner @2 at X 30, Y 10.',
      do: { op: 'place', x: 30, y: 10 }
    },
    {
      say: 'Place the step outer-right corner @3 at X 30, Y 30.',
      do: { op: 'place', x: 30, y: 30 }
    },
    {
      say: 'Place the inner step corner @4 at X −10, Y 30.',
      do: { op: 'place', x: -10, y: 30 }
    },
    {
      say: 'Place the top-right corner @5 of the vertical leg at X −10, Y 55.',
      do: { op: 'place', x: -10, y: 55 }
    },
    {
      say: 'Place the top-left corner @6 at X −40, Y 55.',
      do: { op: 'place', x: -40, y: 55 }
    },
    {
      say: 'Place @7 at X −10, Y 10 directly below the inner step before closing the bottom edge.',
      do: { op: 'place', x: -10, y: 10 }
    },
    {
      say: 'Ctrl+click all six outer corners (@1 through @6) in perimeter order.',
      do: { op: 'bank', refs: ['@1', '@2', '@3', '@4', '@5', '@6'] }
    },
    {
      say: 'Close the visible L-profile as a Type A polygon.',
      do: { op: 'bank-action', action: 'polygon', bis: 'A' }
    },
    {
      say: 'Ctrl+click @4 and @7 to bank the internal step segment.',
      do: { op: 'bank', refs: ['@4', '@7'] }
    },
    {
      say: 'Draw it as Type A first so we can practice restyling an existing edge.',
      do: { op: 'bank-action', action: 'line', bis: 'A' }
    },
    {
      say: 'Alt+click the internal edge @4–@7 and press E to convert it to a dashed Type E hidden line.',
      do: { op: 'restyle', target: { p1: '@4', p2: '@7' }, bis: 'E' }
    },
    {
      say: "Double-click @4 and label it b',(a') — the unobstructed front corner leads, and the hidden rear corner sits in parentheses.",
      do: { op: 'rename', ref: '@4', name: "b',(a')" }
    },
    {
      say: 'Place Plan centerline endpoint @8 at X −40, Y −25.',
      do: { op: 'place', x: -40, y: -25 }
    },
    {
      say: 'Place Plan centerline endpoint @9 at X 30, Y −25.',
      do: { op: 'place', x: 30, y: -25 }
    },
    {
      say: 'Ctrl+click @8 to anchor the centerline.',
      do: { op: 'anchor', ref: '@8', member: null }
    },
    {
      say: 'Click @9 to lock the centerline endpoints.',
      do: { op: 'lock', ref: '@9' }
    },
    {
      say: 'Draw the centerline axis as Type G (chain-thin).',
      do: { op: 'type', bis: 'G' }
    },
    {
      say: 'Use Type A for visible outlines, Type E for hidden edges, Type G for axes, and parentheses to mark hidden coincident corners.',
      do: { op: 'note' }
    }
  ];

  var LESSONS = [
    {
      id: 'ortho-project',
      category: 'Foundations',
      title: 'Orthographic Projection & Linked Move',
      subtitle: 'Place a point, project across XY with P, dimension it, and drag-move with live alignment',
      badges: ['P', 'Dim', 'Drag'],
      script: ORTHO_PROJECT_SCRIPT
    },
    {
      id: 'constraints-plot-polar',
      category: 'Foundations',
      title: 'Perpendicular Plot & Polar Angles',
      subtitle: 'Construct exact perpendicular offsets from XY/edges and inclined lines by angle + length',
      badges: ['⊥ Plot', 'Polar ∠', 'Δ mm'],
      script: CONSTRAINTS_PLOT_POLAR_SCRIPT
    },
    {
      id: 'curves-banking',
      category: 'Curves & Features',
      title: 'Circles, Arcs & Splines (Banking)',
      subtitle: 'Ctrl+Click multiple points to create circles, 3-point arcs, smooth splines, and polygons',
      badges: ['Ctrl+Click', 'Circle', 'Arc', 'Spline'],
      script: CURVES_BANKING_SCRIPT
    },
    {
      id: 'visibility-restyle',
      category: 'Visibility & Overlap',
      title: 'Hidden Lines, Overlap & Verdicts',
      subtitle: 'Build a stepped L-profile polygon, label coincident corners, restyle hidden edges to E, and add a Type G axis',
      badges: ["b',(a')", 'Polygon', 'Type E', 'Type G'],
      script: VISIBILITY_RESTYLE_SCRIPT
    }
  ];

  return {
    LESSONS: LESSONS
  };
});
