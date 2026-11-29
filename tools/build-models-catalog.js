#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SCRIPTS_DIR = path.join(ROOT, 'tools', 'scripts');
const OUT_FILE = path.join(ROOT, 'public', 'lib', 'educad-models.js');

const SQUARE_EDU = [
  '/datum -40 40',
  '/point "b\',(a\')" 0 40 elevation',
  '/point "c\',(d\')" 0 0 elevation',
  '/point "a,(d)" 0 -8 plan',
  '/point "b,(c)" 0 -48 plan',
  '/line "b\',(a\')" "c\',(d\')" A elevation',
  '/line "a,(d)" "b,(c)" A plan'
].join('\n');

const LINE_EDU = [
  '/datum -50 50',
  '/point a -30 -20 plan',
  '/point b 10 -76.568542 plan',
  '/point "a\'" -30 25 elevation',
  '/point "b\'" 10 65 elevation',
  '/line a b A plan',
  '/line "a\'" "b\'" A elevation'
].join('\n');

const POINTS_EDU = [
  '/datum -60 60',
  '/point a -35 -25 plan',
  '/point "a\'" -35 35 elevation',
  '/point b 35 -45 plan',
  '/point "b\'" 35 20 elevation'
].join('\n');

const SPEC = [
  { id: '3view', category: 'Polyhedra & Blocks', title: '3-View Hexagonal Prism', subtitle: 'Plan, elevation & side profile', badge: '3-View', source: 'tutorial-three-view-prism.edu' },
  { id: 'three-view-pyramid', category: 'Polyhedra & Blocks', title: 'Square Pyramid', subtitle: 'Apex + hidden rear slants', badge: '3-View', source: 'tutorial-three-view-pyramid.edu' },
  { id: 'stepped-notch', category: 'Polyhedra & Blocks', title: 'Stepped Notch Block', subtitle: 'L-step terrace + dashed inner wall', badge: 'Notch', source: 'tutorial-three-view-stepped-notch.edu' },
  { id: 'inclined-block', category: 'Polyhedra & Blocks', title: 'Inclined Ramp Block', subtitle: 'Sloped face + flat tread', badge: 'Ramp', source: 'tutorial-three-view-inclined-block.edu' },
  { id: 'square', category: 'Polyhedra & Blocks', title: 'Profile Square', subtitle: 'Coincident stations & hidden verdicts', badge: 'Hidden', inline: SQUARE_EDU },

  { id: 'through-hole', category: 'Holes & Cavities', title: 'Through-Hole Block', subtitle: 'Outer prism with inner square bore', badge: 'Hole', source: 'through-hole.edu' },
  { id: 'blind-recess', category: 'Holes & Cavities', title: 'Blind Cylindrical Recess', subtitle: 'Flat-bottomed circular cavity', badge: 'Recess', source: 'cylindrical-recess-elevation-plan.edu' },
  { id: 'opposed-recesses', category: 'Holes & Cavities', title: 'Opposed Coaxial Recesses', subtitle: 'Two opposing blind holes', badge: 'Coaxial', source: 'cylindrical-recess-opposed-clearance.edu' },
  { id: 'perp-recesses', category: 'Holes & Cavities', title: 'Perpendicular Cavities', subtitle: 'Intersecting blind cylinders', badge: 'Boolean', source: 'cylindrical-recess-interaction-perpendicular.edu' },

  { id: 'cylinder', category: 'Curved Solids & Conics', title: 'Right Circular Cylinder', subtitle: 'Plan rim + curved generators', badge: 'Cylinder', source: 'tutorial-three-view-cylinder.edu' },
  { id: 'cone', category: 'Curved Solids & Conics', title: 'Right Circular Cone', subtitle: 'Circular base + projected apex', badge: 'Cone', source: 'cone.edu' },
  { id: 'sphere', category: 'Curved Solids & Conics', title: 'Sphere', subtitle: 'Twin orthographic silhouettes', badge: 'Sphere', source: 'sphere.edu' },
  { id: 'torus', category: 'Curved Solids & Conics', title: 'Torus', subtitle: 'Revolved circular cross-section', badge: 'Torus', source: 'torus-from-views.edu' },
  { id: 'frustum', category: 'Curved Solids & Conics', title: 'Inclined Frustum', subtitle: 'Homothetic top & base circles', badge: 'Frustum', source: 'frustum-inclined-homothetic.edu' },
  { id: 'elliptic-frustum', category: 'Curved Solids & Conics', title: 'Elliptic Frustum', subtitle: 'Rotated conic cross-sections', badge: 'Conic', source: 'conic-rotated-basis-elliptic-frustum.edu', shiftQ1: { elevDy: 25, planDy: -20 } },
  { id: 'oblique-cone', category: 'Curved Solids & Conics', title: 'Oblique Cone', subtitle: 'Off-axis apex generators', badge: 'Oblique', source: 'cone-oblique-plan.edu' },

  { id: 'aux-face', category: 'Curves, Aux & Projections', title: 'Auxiliary View Face', subtitle: 'True shape on inclined plane', badge: 'Aux', source: 'aux-frame-face.edu' },
  { id: 'spline', category: 'Curves, Aux & Projections', title: '3D Spline Curve', subtitle: 'Paired orthographic splines', badge: 'Spline', source: 'spline-through.edu' },
  { id: 'circle-through', category: 'Curves, Aux & Projections', title: '3-Point Circle', subtitle: 'Analytic circle from 3 stations', badge: 'Circle', source: 'circle-through.edu' },
  { id: 'line', category: 'Curves, Aux & Projections', title: 'Line Rotation (TL)', subtitle: 'True length 80 mm, θ=30°, φ=45°', badge: 'Line', inline: LINE_EDU },
  { id: 'points', category: 'Curves, Aux & Projections', title: 'First-Angle Point Pair', subtitle: 'Two stations in 1st quadrant (HP & VP)', badge: 'Points', inline: POINTS_EDU }
];

function cleanEdu(text, shiftQ1) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      if (!shiftQ1) return line;
      const parts = line.split(/\s+/);
      const cmd = parts[0];
      const view = parts[parts.length - 1];
      const dy = view === 'elevation' ? (shiftQ1.elevDy || 0) : (view === 'plan' ? (shiftQ1.planDy || 0) : 0);
      if (!dy) return line;
      if (cmd === '/conic') {
        parts[2] = String(Number((Number(parts[2]) + dy).toFixed(10)));
        return parts.join(' ');
      }
      if (cmd === '/point') {
        parts[3] = String(Number((Number(parts[3]) + dy).toFixed(10)));
        return parts.join(' ');
      }
      return line;
    })
    .join('\n');
}

const models = SPEC.map((item) => {
  const out = {
    id: item.id,
    category: item.category,
    title: item.title,
    subtitle: item.subtitle,
    badge: item.badge
  };
  if (item.inline) {
    out.script = cleanEdu(item.inline);
  } else if (item.builtin) {
    out.builtin = item.builtin;
  } else {
    const filePath = path.join(SCRIPTS_DIR, item.source);
    if (!fs.existsSync(filePath)) {
      throw new Error('Missing EDU source: ' + filePath);
    }
    out.source = item.source;
    out.script = cleanEdu(fs.readFileSync(filePath, 'utf8'), item.shiftQ1);
  }
  return out;
});

const js = `(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.EduCADModels = factory();
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var VERSION = '1.0.0-educad';
  var MODELS = ${JSON.stringify(models, null, 2)};

  function byId(id) {
    for (var i = 0; i < MODELS.length; i++) {
      if (MODELS[i].id === id) return MODELS[i];
    }
    return null;
  }

  function categories() {
    var seen = Object.create(null);
    var out = [];
    for (var i = 0; i < MODELS.length; i++) {
      var c = MODELS[i].category;
      if (!seen[c]) {
        seen[c] = { name: c, items: [] };
        out.push(seen[c]);
      }
      seen[c].items.push(MODELS[i]);
    }
    return out;
  }

  return {
    VERSION: VERSION,
    MODELS: MODELS,
    byId: byId,
    categories: categories
  };
});
`;

fs.writeFileSync(OUT_FILE, js, 'utf8');
console.log('Wrote ' + models.length + ' models to ' + path.relative(ROOT, OUT_FILE));
