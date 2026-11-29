(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.EduCADTutorialLessonsB = factory();
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var STEPPED_BLOCK_SCRIPT = [
    {
      say: 'Set up the sheet with the XY datum for a 60 x 40 x 40 mm stepped notch block.',
      do: { op: 'setup', bounds: { x0: -45, x1: 45, y0: -68, y1: 62 }, datum: { x1: -42, x2: 42 } }
    },
    {
      say: 'In Plan (below XY), place the back-left corner at (-30, -15).',
      do: { op: 'place', x: -30, y: -15 }
    },
    {
      say: 'Place the back-right corner at (30, -15).',
      do: { op: 'place', x: 30, y: -15 }
    },
    {
      say: 'Place the front-right corner at (30, -55).',
      do: { op: 'place', x: 30, y: -55 }
    },
    {
      say: 'Place the front-left corner at (-30, -55).',
      do: { op: 'place', x: -30, y: -55 }
    },
    {
      say: 'Place the back mid-step station at (0, -15) before drawing the outline.',
      do: { op: 'place', x: 0, y: -15 }
    },
    {
      say: 'Place the front mid-step station at (0, -55).',
      do: { op: 'place', x: 0, y: -55 }
    },
    {
      say: 'Ctrl+click the four outer Plan corners in order.',
      do: { op: 'bank', refs: ['@1', '@2', '@3', '@4'] }
    },
    {
      say: 'Close the 60 x 40 mm Plan footprint as a Type A polygon.',
      do: { op: 'bank-action', action: 'polygon', bis: 'A' }
    },
    {
      say: 'Ctrl+click the two mid-step stations at X = 0.',
      do: { op: 'bank', refs: ['@5', '@6'] }
    },
    {
      say: 'Draw the visible step seam across the Plan as Type A.',
      do: { op: 'bank-action', action: 'line', bis: 'A' }
    },
    {
      say: 'In Elevation (above XY), place the bottom-left corner at (-30, 10).',
      do: { op: 'place', x: -30, y: 10 }
    },
    {
      say: 'Place the bottom-right corner at (30, 10).',
      do: { op: 'place', x: 30, y: 10 }
    },
    {
      say: 'Place the step right-top corner at (30, 30) — 20 mm above the base.',
      do: { op: 'place', x: 30, y: 30 }
    },
    {
      say: 'Place the inner step corner at (0, 30).',
      do: { op: 'place', x: 0, y: 30 }
    },
    {
      say: 'Select the inner step corner to step upward by 20 mm.',
      do: { op: 'select', ref: '@10' }
    },
    {
      say: 'Type 20 upward to place the upper plateau corner at (0, 50).',
      do: { op: 'typed-offset', dir: 'up', dist: 20 }
    },
    {
      say: 'Place the top-left corner at (-30, 50).',
      do: { op: 'place', x: -30, y: 50 }
    },
    {
      say: 'Ctrl+click all six Elevation L-silhouette corners in order.',
      do: { op: 'bank', refs: ['@7', '@8', '@9', '@10', '@11', '@12'] }
    },
    {
      say: 'Close the L-shaped Elevation silhouette as a Type A polygon.',
      do: { op: 'bank-action', action: 'polygon', bis: 'A' }
    },
    {
      say: 'Name the Plan back-left station g,(a) so top and bottom corners pair across views.',
      do: { op: 'rename', ref: '@1', name: 'g,(a)' }
    },
    {
      say: 'Name the Plan back-right station i,(c).',
      do: { op: 'rename', ref: '@2', name: 'i,(c)' }
    },
    {
      say: 'Name the Plan front-right station l,(f).',
      do: { op: 'rename', ref: '@3', name: 'l,(f)' }
    },
    {
      say: 'Name the Plan front-left station j,(d).',
      do: { op: 'rename', ref: '@4', name: 'j,(d)' }
    },
    {
      say: 'Name the Plan back step station m,(h).',
      do: { op: 'rename', ref: '@5', name: 'm,(h)' }
    },
    {
      say: 'Name the Plan front step station n,(k).',
      do: { op: 'rename', ref: '@6', name: 'n,(k)' }
    },
    {
      say: "Name the Elevation bottom-left station d',(a').",
      do: { op: 'rename', ref: '@7', name: "d',(a')" }
    },
    {
      say: "Name the Elevation bottom-right station f',(c').",
      do: { op: 'rename', ref: '@8', name: "f',(c')" }
    },
    {
      say: "Name the Elevation step-right station l',(i').",
      do: { op: 'rename', ref: '@9', name: "l',(i')" }
    },
    {
      say: "Name the Elevation inner step station k',(h').",
      do: { op: 'rename', ref: '@10', name: "k',(h')" }
    },
    {
      say: "Name the Elevation upper step station n',(m').",
      do: { op: 'rename', ref: '@11', name: "n',(m')" }
    },
    {
      say: "Name the Elevation top-left station j',(g') to complete 3D reconstruction.",
      do: { op: 'rename', ref: '@12', name: "j',(g')" }
    }
  ];

  var THROUGH_HOLE_SCRIPT = [
    {
      say: 'Set up the sheet for an 80 x 60 x 40 mm block with a centered 30 x 30 mm through-hole.',
      do: { op: 'setup', bounds: { x0: -55, x1: 55, y0: -88, y1: 62 }, datum: { x1: -50, x2: 50 } }
    },
    {
      say: 'Place the Plan outer back-left corner at (-40, -15).',
      do: { op: 'place', x: -40, y: -15 }
    },
    {
      say: 'Place the Plan outer back-right corner at (40, -15).',
      do: { op: 'place', x: 40, y: -15 }
    },
    {
      say: 'Place the Plan outer front-right corner at (40, -75).',
      do: { op: 'place', x: 40, y: -75 }
    },
    {
      say: 'Place the Plan outer front-left corner at (-40, -75).',
      do: { op: 'place', x: -40, y: -75 }
    },
    {
      say: 'Ctrl+click the four outer Plan corners.',
      do: { op: 'bank', refs: ['@1', '@2', '@3', '@4'] }
    },
    {
      say: 'Close the outer 80 x 60 mm Plan loop as a Type A polygon.',
      do: { op: 'bank-action', action: 'polygon', bis: 'A' }
    },
    {
      say: 'Place the Plan inner hole back-left corner at (-15, -30).',
      do: { op: 'place', x: -15, y: -30 }
    },
    {
      say: 'Place the Plan inner hole back-right corner at (15, -30).',
      do: { op: 'place', x: 15, y: -30 }
    },
    {
      say: 'Place the Plan inner hole front-right corner at (15, -60).',
      do: { op: 'place', x: 15, y: -60 }
    },
    {
      say: 'Place the Plan inner hole front-left corner at (-15, -60).',
      do: { op: 'place', x: -15, y: -60 }
    },
    {
      say: 'Ctrl+click the four inner hole corners.',
      do: { op: 'bank', refs: ['@5', '@6', '@7', '@8'] }
    },
    {
      say: 'Close the 30 x 30 mm inner hole loop as a Type A polygon.',
      do: { op: 'bank-action', action: 'polygon', bis: 'A' }
    },
    {
      say: 'In Elevation, place the outer bottom-left corner at (-40, 10).',
      do: { op: 'place', x: -40, y: 10 }
    },
    {
      say: 'Place the outer bottom-right corner at (40, 10).',
      do: { op: 'place', x: 40, y: 10 }
    },
    {
      say: 'Place the outer top-right corner at (40, 50).',
      do: { op: 'place', x: 40, y: 50 }
    },
    {
      say: 'Place the outer top-left corner at (-40, 50).',
      do: { op: 'place', x: -40, y: 50 }
    },
    {
      say: 'Place the left bore bottom station at (-15, 10) before drawing the Elevation outline.',
      do: { op: 'place', x: -15, y: 10 }
    },
    {
      say: 'Place the left bore top station at (-15, 50).',
      do: { op: 'place', x: -15, y: 50 }
    },
    {
      say: 'Place the right bore bottom station at (15, 10).',
      do: { op: 'place', x: 15, y: 10 }
    },
    {
      say: 'Place the right bore top station at (15, 50).',
      do: { op: 'place', x: 15, y: 50 }
    },
    {
      say: 'Ctrl+click the four outer Elevation corners.',
      do: { op: 'bank', refs: ['@9', '@10', '@11', '@12'] }
    },
    {
      say: 'Close the 80 x 40 mm Elevation silhouette as Type A.',
      do: { op: 'bank-action', action: 'polygon', bis: 'A' }
    },
    {
      say: 'Ctrl+click the left bore wall stations at X = -15.',
      do: { op: 'bank', refs: ['@13', '@14'] }
    },
    {
      say: 'Draw the hidden left bore wall as dashed Type E.',
      do: { op: 'bank-action', action: 'line', bis: 'E' }
    },
    {
      say: 'Ctrl+click the right bore wall stations at X = 15.',
      do: { op: 'bank', refs: ['@15', '@16'] }
    },
    {
      say: 'Draw the hidden right bore wall as dashed Type E.',
      do: { op: 'bank-action', action: 'line', bis: 'E' }
    },
    {
      say: 'Name Plan outer back-left station e,(a).',
      do: { op: 'rename', ref: '@1', name: 'e,(a)' }
    },
    {
      say: 'Name Plan outer back-right station f,(b).',
      do: { op: 'rename', ref: '@2', name: 'f,(b)' }
    },
    {
      say: 'Name Plan outer front-right station g,(c).',
      do: { op: 'rename', ref: '@3', name: 'g,(c)' }
    },
    {
      say: 'Name Plan outer front-left station h,(d).',
      do: { op: 'rename', ref: '@4', name: 'h,(d)' }
    },
    {
      say: 'Name Plan hole back-left station m,(i).',
      do: { op: 'rename', ref: '@5', name: 'm,(i)' }
    },
    {
      say: 'Name Plan hole back-right station n,(j).',
      do: { op: 'rename', ref: '@6', name: 'n,(j)' }
    },
    {
      say: 'Name Plan hole front-right station o,(k).',
      do: { op: 'rename', ref: '@7', name: 'o,(k)' }
    },
    {
      say: 'Name Plan hole front-left station p,(l).',
      do: { op: 'rename', ref: '@8', name: 'p,(l)' }
    },
    {
      say: "Name Elevation outer bottom-left station d',(a').",
      do: { op: 'rename', ref: '@9', name: "d',(a')" }
    },
    {
      say: "Name Elevation outer bottom-right station c',(b').",
      do: { op: 'rename', ref: '@10', name: "c',(b')" }
    },
    {
      say: "Name Elevation outer top-right station g',(f').",
      do: { op: 'rename', ref: '@11', name: "g',(f')" }
    },
    {
      say: "Name Elevation outer top-left station h',(e').",
      do: { op: 'rename', ref: '@12', name: "h',(e')" }
    },
    {
      say: "Name Elevation left-bore bottom station l',(i').",
      do: { op: 'rename', ref: '@13', name: "l',(i')" }
    },
    {
      say: "Name Elevation left-bore top station p',(m').",
      do: { op: 'rename', ref: '@14', name: "p',(m')" }
    },
    {
      say: "Name Elevation right-bore bottom station k',(j').",
      do: { op: 'rename', ref: '@15', name: "k',(j')" }
    },
    {
      say: "Name Elevation right-bore top station o',(n') to reconstruct the through-hole solid.",
      do: { op: 'rename', ref: '@16', name: "o',(n')" }
    }
  ];

  var CYLINDER_SCRIPT = [
    {
      say: 'Set up the sheet with XY for a 44 mm diameter cylinder, 50 mm tall.',
      do: { op: 'setup', bounds: { x0: -38, x1: 38, y0: -68, y1: 72 }, datum: { x1: -35, x2: 35 } }
    },
    {
      say: 'In Plan, place the circle center at (0, -35).',
      do: { op: 'place', x: 0, y: -35 }
    },
    {
      say: 'Place the right rim point at (22, -35) for radius 22 mm.',
      do: { op: 'place', x: 22, y: -35 }
    },
    {
      say: 'Ctrl+click center and right rim.',
      do: { op: 'bank', refs: ['@1', '@2'] }
    },
    {
      say: 'Construct the Plan circle from center and rim (circle2, Type A).',
      do: { op: 'bank-action', action: 'circle2', bis: 'A' }
    },
    {
      say: 'Place the left rim point at (-22, -35).',
      do: { op: 'place', x: -22, y: -35 }
    },
    {
      say: 'Project the left rim upward to Y = 10 in Elevation.',
      do: { op: 'project', ref: '@3', dist: 10 }
    },
    {
      say: 'Project the right rim upward to Y = 10 in Elevation.',
      do: { op: 'project', ref: '@2', dist: 10 }
    },
    {
      say: 'Select the Elevation bottom-right corner to step up 50 mm.',
      do: { op: 'select', ref: '@5' }
    },
    {
      say: 'Type 50 upward to place the top-right corner at (22, 60).',
      do: { op: 'typed-offset', dir: 'up', dist: 50 }
    },
    {
      say: 'Select the Elevation bottom-left corner to step up 50 mm.',
      do: { op: 'select', ref: '@4' }
    },
    {
      say: 'Type 50 upward to place the top-left corner at (-22, 60).',
      do: { op: 'typed-offset', dir: 'up', dist: 50 }
    },
    {
      say: 'Ctrl+click the four outer Elevation corners.',
      do: { op: 'bank', refs: ['@4', '@5', '@6', '@7'] }
    },
    {
      say: 'Close the Elevation cylinder rectangle as a Type A polygon.',
      do: { op: 'bank-action', action: 'polygon', bis: 'A' }
    },
    {
      say: 'Plan circle + Elevation rectangle reconstruct the 3D right circular cylinder live.',
      do: { op: 'note' }
    }
  ];

  var CONE_SCRIPT = [
    {
      say: 'Set up the sheet with XY for a 44 mm diameter cone, 55 mm tall.',
      do: { op: 'setup', bounds: { x0: -38, x1: 38, y0: -68, y1: 76 }, datum: { x1: -35, x2: 35 } }
    },
    {
      say: 'In Plan, place the circular base center at (0, -35).',
      do: { op: 'place', x: 0, y: -35 }
    },
    {
      say: 'Place the right rim point at (22, -35) for radius 22 mm.',
      do: { op: 'place', x: 22, y: -35 }
    },
    {
      say: 'Ctrl+click center and right rim.',
      do: { op: 'bank', refs: ['@1', '@2'] }
    },
    {
      say: 'Construct the Plan base circle (circle2, Type A).',
      do: { op: 'bank-action', action: 'circle2', bis: 'A' }
    },
    {
      say: 'Place the left rim point at (-22, -35).',
      do: { op: 'place', x: -22, y: -35 }
    },
    {
      say: 'Project the left rim upward to Y = 10 in Elevation.',
      do: { op: 'project', ref: '@3', dist: 10 }
    },
    {
      say: 'Project the right rim upward to Y = 10 in Elevation.',
      do: { op: 'project', ref: '@2', dist: 10 }
    },
    {
      say: 'Select the Elevation base-left corner to step right to the axis.',
      do: { op: 'select', ref: '@4' }
    },
    {
      say: 'Type 22 right to place the axis base at (0, 10).',
      do: { op: 'typed-offset', dir: 'right', dist: 22 }
    },
    {
      say: 'Select the axis base to rise to the cone apex.',
      do: { op: 'select', ref: '@6' }
    },
    {
      say: 'Type 55 upward to place the apex at (0, 65).',
      do: { op: 'typed-offset', dir: 'up', dist: 55 }
    },
    {
      say: 'Ctrl+click the two base corners and the apex in Elevation.',
      do: { op: 'bank', refs: ['@4', '@5', '@7'] }
    },
    {
      say: 'Close the Elevation triangle (base and slant generators) as Type A.',
      do: { op: 'bank-action', action: 'polygon', bis: 'A' }
    },
    {
      say: 'Plan circular base + Elevation triangle reconstruct the 3D right circular cone live.',
      do: { op: 'note' }
    }
  ];

  var LESSONS = [
    {
      id: 'topo-stepped-block',
      category: 'Solid Topologies',
      title: 'Stepped Notch Block',
      subtitle: 'Build an L-stepped block in Plan and Elevation with an inner step edge so 3D reconstructs live',
      badges: ['Plan+Elev', 'Polygon', 'Project'],
      script: STEPPED_BLOCK_SCRIPT
    },
    {
      id: 'topo-through-hole',
      category: 'Solid Topologies',
      title: 'Through-Hole Block (Inner Loop)',
      subtitle: 'Draw an outer block loop plus an inner hole loop in Plan and dashed bore walls in Elevation',
      badges: ['Inner Loop', 'Type E', 'Cavity'],
      script: THROUGH_HOLE_SCRIPT
    },
    {
      id: 'topo-cylinder',
      category: 'Solid Topologies',
      title: 'Right Circular Cylinder',
      subtitle: 'Draw a 2-point circle in Plan and project its outer generators into an Elevation rectangle',
      badges: ['Circle', 'Generators', 'Curved 3D'],
      script: CYLINDER_SCRIPT
    },
    {
      id: 'topo-cone',
      category: 'Solid Topologies',
      title: 'Right Circular Cone',
      subtitle: 'Combine a circular base in Plan with a projected apex and slant generators in Elevation',
      badges: ['Circle', 'Apex', 'Cone 3D'],
      script: CONE_SCRIPT
    }
  ];

  return { LESSONS: LESSONS };
});
