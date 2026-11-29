(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.EduCADModels = factory();
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var VERSION = '1.0.0-educad';
  var MODELS = [
  {
    "id": "3view",
    "category": "Polyhedra & Blocks",
    "title": "3-View Hexagonal Prism",
    "subtitle": "Plan, elevation & side profile",
    "badge": "3-View",
    "source": "tutorial-three-view-prism.edu",
    "script": "/datum -40 95\n/profile 47.5 10.344555 1\n/point \"g,a\" 17.5 -25.5 plan\n/point \"h,b\" 8.75 -10.344555 plan\n/point \"i,c\" -8.75 -10.344555 plan\n/point \"j,d\" -17.5 -25.5 plan\n/point \"k,e\" -8.75 -40.655445 plan\n/point \"l,f\" 8.75 -40.655445 plan\n/line \"g,a\" \"h,b\" A plan\n/line \"h,b\" \"i,c\" A plan\n/line \"i,c\" \"j,d\" A plan\n/line \"j,d\" \"k,e\" A plan\n/line \"k,e\" \"l,f\" A plan\n/line \"l,f\" \"g,a\" A plan\n/point \"a'\" 17.5 0 elevation\n/point \"g'\" 17.5 70 elevation\n/point \"d'\" -17.5 0 elevation\n/point \"j'\" -17.5 70 elevation\n/point \"f',b'\" 8.75 0 elevation\n/point \"l',h'\" 8.75 70 elevation\n/point \"e',c'\" -8.75 0 elevation\n/point \"k',i'\" -8.75 70 elevation\n/line \"a'\" \"d'\" A elevation\n/line \"d'\" \"j'\" A elevation\n/line \"j'\" \"g'\" A elevation\n/line \"g'\" \"a'\" A elevation\n/line \"e',c'\" \"k',i'\" A elevation\n/line \"f',b'\" \"l',h'\" A elevation\n/point pa 47.5 0 profile\n/point pb 77.81088913245534 0 profile\n/point pc 77.81088913245534 70 profile\n/point pd 47.5 70 profile\n/line pa pb A profile\n/line pb pc A profile\n/line pc pd A profile\n/line pd pa A profile"
  },
  {
    "id": "three-view-pyramid",
    "category": "Polyhedra & Blocks",
    "title": "Square Pyramid",
    "subtitle": "Apex + hidden rear slants",
    "badge": "3-View",
    "source": "tutorial-three-view-pyramid.edu",
    "script": "/datum -40 95\n/profile 47.5 8 1\n/point b1 -17.5 -8 plan\n/point b2 17.5 -8 plan\n/point b3 17.5 -43 plan\n/point b4 -17.5 -43 plan\n/point s 0 -25.5 plan\n/line b1 b2 A plan\n/line b2 b3 A plan\n/line b3 b4 A plan\n/line b4 b1 A plan\n/line b1 s B plan\n/line b2 s B plan\n/line b3 s E plan\n/line b4 s E plan\n/point \"b1'\" -17.5 0 elevation\n/point \"b2'\" 17.5 0 elevation\n/point \"b4'\" -17.5 0 elevation\n/point \"b3'\" 17.5 0 elevation\n/point \"s'\" 0 70 elevation\n/line \"b1'\" \"b2'\" A elevation\n/line \"b1'\" \"s'\" A elevation\n/line \"b2'\" \"s'\" A elevation\n/point pb1 47.5 0 profile\n/point pb2 82.5 0 profile\n/point ps 65 70 profile\n/line pb1 pb2 A profile\n/line pb1 ps A profile\n/line pb2 ps A profile"
  },
  {
    "id": "stepped-notch",
    "category": "Polyhedra & Blocks",
    "title": "Stepped Notch Block",
    "subtitle": "L-step terrace + dashed inner wall",
    "badge": "Notch",
    "source": "tutorial-three-view-stepped-notch.edu",
    "script": "/datum -40 170\n/profile 100 0 1\n/point \"p0\" 0 0 plan\n/point \"p1\" 70 0 plan\n/point \"p2\" 70 -50 plan\n/point \"p3\" 0 -50 plan\n/point \"p4\" 0 0 plan\n/point \"p5\" 40 0 plan\n/point \"p6\" 40 -20 plan\n/point \"p7\" 70 -20 plan\n/point \"p8\" 70 -50 plan\n/point \"p9\" 0 -50 plan\n/point \"p10\" 40 0 plan\n/point \"p11\" 70 0 plan\n/point \"p12\" 70 -20 plan\n/point \"p13\" 40 -20 plan\n/point \"p0'\" 0 0 elevation\n/point \"p1'\" 70 0 elevation\n/point \"p2'\" 70 0 elevation\n/point \"p3'\" 0 0 elevation\n/point \"p4'\" 0 30 elevation\n/point \"p5'\" 40 30 elevation\n/point \"p6'\" 40 30 elevation\n/point \"p7'\" 70 30 elevation\n/point \"p8'\" 70 30 elevation\n/point \"p9'\" 0 30 elevation\n/point \"p10'\" 40 15 elevation\n/point \"p11'\" 70 15 elevation\n/point \"p12'\" 70 15 elevation\n/point \"p13'\" 40 15 elevation\n/point \"p0''\" 100 0 profile\n/point \"p1''\" 100 0 profile\n/point \"p2''\" 150 0 profile\n/point \"p3''\" 150 0 profile\n/point \"p4''\" 100 30 profile\n/point \"p5''\" 100 30 profile\n/point \"p6''\" 120 30 profile\n/point \"p7''\" 120 30 profile\n/point \"p8''\" 150 30 profile\n/point \"p9''\" 150 30 profile\n/point \"p10''\" 100 15 profile\n/point \"p11''\" 100 15 profile\n/point \"p12''\" 120 15 profile\n/point \"p13''\" 120 15 profile\n/line \"p0\" \"p1\" E plan\n/line \"p2\" \"p1\" E plan\n/line \"p8\" \"p9\" A plan\n/line \"p9\" \"p4\" A plan\n/line \"p4\" \"p5\" A plan\n/line \"p5\" \"p6\" A plan\n/line \"p6\" \"p7\" A plan\n/line \"p7\" \"p8\" A plan\n/line \"p10\" \"p11\" A plan\n/line \"p11\" \"p12\" A plan\n/line \"p2'\" \"p3'\" A elevation\n/line \"p4'\" \"p5'\" E elevation\n/line \"p6'\" \"p7'\" E elevation\n/line \"p8'\" \"p9'\" A elevation\n/line \"p10'\" \"p11'\" E elevation\n/line \"p13'\" \"p12'\" E elevation\n/line \"p3'\" \"p9'\" A elevation\n/line \"p2'\" \"p8'\" A elevation\n/line \"p1'\" \"p11'\" E elevation\n/line \"p10'\" \"p5'\" E elevation\n/line \"p13'\" \"p6'\" E elevation\n/line \"p12'\" \"p7'\" E elevation\n/line \"p3''\" \"p0''\" A profile\n/line \"p5''\" \"p6''\" E profile\n/line \"p7''\" \"p8''\" E profile\n/line \"p9''\" \"p4''\" A profile\n/line \"p11''\" \"p12''\" E profile\n/line \"p10''\" \"p13''\" E profile\n/line \"p0''\" \"p4''\" A profile\n/line \"p3''\" \"p9''\" A profile\n/line \"p1''\" \"p11''\" E profile\n/line \"p10''\" \"p5''\" E profile\n/line \"p13''\" \"p6''\" E profile\n/line \"p12''\" \"p7''\" E profile"
  },
  {
    "id": "inclined-block",
    "category": "Polyhedra & Blocks",
    "title": "Inclined Ramp Block",
    "subtitle": "Sloped face + flat tread",
    "badge": "Ramp",
    "source": "tutorial-three-view-inclined-block.edu",
    "script": "/datum -40 170\n/profile 100 0 1\n/point \"p0\" 0 0 plan\n/point \"p1\" 70 0 plan\n/point \"p2\" 70 -50 plan\n/point \"p3\" 0 -50 plan\n/point \"p4\" 0 0 plan\n/point \"p5\" 45 0 plan\n/point \"p6\" 70 0 plan\n/point \"p7\" 0 -30 plan\n/point \"p8\" 45 -30 plan\n/point \"p9\" 70 -30 plan\n/point \"p10\" 0 -30 plan\n/point \"p11\" 70 -30 plan\n/point \"p12\" 0 -50 plan\n/point \"p13\" 70 -50 plan\n/point \"p0'\" 0 0 elevation\n/point \"p1'\" 70 0 elevation\n/point \"p2'\" 70 0 elevation\n/point \"p3'\" 0 0 elevation\n/point \"p4'\" 0 34 elevation\n/point \"p5'\" 45 18 elevation\n/point \"p6'\" 70 18 elevation\n/point \"p7'\" 0 34 elevation\n/point \"p8'\" 45 18 elevation\n/point \"p9'\" 70 18 elevation\n/point \"p10'\" 0 40 elevation\n/point \"p11'\" 70 40 elevation\n/point \"p12'\" 0 40 elevation\n/point \"p13'\" 70 40 elevation\n/point \"p0''\" 100 0 profile\n/point \"p1''\" 100 0 profile\n/point \"p2''\" 150 0 profile\n/point \"p3''\" 150 0 profile\n/point \"p4''\" 100 34 profile\n/point \"p5''\" 100 18 profile\n/point \"p6''\" 100 18 profile\n/point \"p7''\" 130 34 profile\n/point \"p8''\" 130 18 profile\n/point \"p9''\" 130 18 profile\n/point \"p10''\" 130 40 profile\n/point \"p11''\" 130 40 profile\n/point \"p12''\" 150 40 profile\n/point \"p13''\" 150 40 profile\n/line \"p0\" \"p1\" E plan\n/line \"p2\" \"p1\" E plan\n/line \"p12\" \"p13\" A plan\n/line \"p3\" \"p0\" E plan\n/line \"p4\" \"p5\" A plan\n/line \"p5\" \"p6\" A plan\n/line \"p10\" \"p11\" A plan\n/line \"p8\" \"p9\" E plan\n/line \"p7\" \"p8\" E plan\n/line \"p4\" \"p7\" A plan\n/line \"p5\" \"p8\" A plan\n/line \"p6\" \"p9\" A plan\n/line \"p10\" \"p12\" A plan\n/line \"p11\" \"p13\" A plan\n/line \"p2'\" \"p3'\" A elevation\n/line \"p0'\" \"p4'\" E elevation\n/line \"p1'\" \"p6'\" E elevation\n/line \"p2'\" \"p13'\" A elevation\n/line \"p3'\" \"p12'\" A elevation\n/line \"p4'\" \"p5'\" E elevation\n/line \"p7'\" \"p8'\" E elevation\n/line \"p5'\" \"p6'\" E elevation\n/line \"p8'\" \"p9'\" E elevation\n/line \"p12'\" \"p13'\" A elevation\n/line \"p7'\" \"p10'\" E elevation\n/line \"p9'\" \"p11'\" E elevation\n/line \"p3''\" \"p0''\" A profile\n/line \"p0''\" \"p4''\" A profile\n/line \"p1''\" \"p6''\" E profile\n/line \"p3''\" \"p12''\" A profile\n/line \"p5''\" \"p4''\" E profile\n/line \"p7''\" \"p10''\" A profile\n/line \"p9''\" \"p11''\" E profile\n/line \"p8''\" \"p7''\" E profile\n/line \"p4''\" \"p7''\" A profile\n/line \"p5''\" \"p8''\" E profile\n/line \"p6''\" \"p9''\" E profile\n/line \"p10''\" \"p12''\" A profile\n/line \"p11''\" \"p13''\" A profile"
  },
  {
    "id": "square",
    "category": "Polyhedra & Blocks",
    "title": "Profile Square",
    "subtitle": "Coincident stations & hidden verdicts",
    "badge": "Hidden",
    "script": "/datum -40 40\n/point \"b',(a')\" 0 40 elevation\n/point \"c',(d')\" 0 0 elevation\n/point \"a,(d)\" 0 -8 plan\n/point \"b,(c)\" 0 -48 plan\n/line \"b',(a')\" \"c',(d')\" A elevation\n/line \"a,(d)\" \"b,(c)\" A plan"
  },
  {
    "id": "through-hole",
    "category": "Holes & Cavities",
    "title": "Through-Hole Block",
    "subtitle": "Outer prism with inner square bore",
    "badge": "Hole",
    "source": "through-hole.edu",
    "script": "/datum -100 400\n/point v0 0 -10 plan\n/point \"v0'\" 0 20 elevation\n/point v1 80 -10 plan\n/point \"v1'\" 80 20 elevation\n/point v2 80 -90 plan\n/point \"v2'\" 80 20 elevation\n/point v3 0 -90 plan\n/point \"v3'\" 0 20 elevation\n/point v4 20 -30 plan\n/point \"v4'\" 20 20 elevation\n/point v5 60 -30 plan\n/point \"v5'\" 60 20 elevation\n/point v6 60 -70 plan\n/point \"v6'\" 60 20 elevation\n/point v7 20 -70 plan\n/point \"v7'\" 20 20 elevation\n/point v8 0 -10 plan\n/point \"v8'\" 0 60 elevation\n/point v9 80 -10 plan\n/point \"v9'\" 80 60 elevation\n/point v10 80 -90 plan\n/point \"v10'\" 80 60 elevation\n/point v11 0 -90 plan\n/point \"v11'\" 0 60 elevation\n/point v12 20 -30 plan\n/point \"v12'\" 20 60 elevation\n/point v13 60 -30 plan\n/point \"v13'\" 60 60 elevation\n/point v14 60 -70 plan\n/point \"v14'\" 60 60 elevation\n/point v15 20 -70 plan\n/point \"v15'\" 20 60 elevation\n/line v0 v1 A plan\n/line \"v0'\" \"v1'\" A elevation\n/line v1 v2 A plan\n/line v2 v3 A plan\n/line \"v2'\" \"v3'\" A elevation\n/line v3 v0 A plan\n/line v4 v5 A plan\n/line \"v4'\" \"v5'\" A elevation\n/line v5 v6 A plan\n/line v6 v7 A plan\n/line \"v6'\" \"v7'\" A elevation\n/line v7 v4 A plan\n/line v8 v9 A plan\n/line \"v8'\" \"v9'\" A elevation\n/line v9 v10 A plan\n/line v10 v11 A plan\n/line \"v10'\" \"v11'\" A elevation\n/line v11 v8 A plan\n/line v12 v13 A plan\n/line \"v12'\" \"v13'\" A elevation\n/line v13 v14 A plan\n/line v14 v15 A plan\n/line \"v14'\" \"v15'\" A elevation\n/line v15 v12 A plan\n/line \"v0'\" \"v8'\" A elevation\n/line \"v1'\" \"v9'\" A elevation\n/line \"v2'\" \"v10'\" A elevation\n/line \"v3'\" \"v11'\" A elevation\n/line \"v4'\" \"v12'\" A elevation\n/line \"v5'\" \"v13'\" A elevation\n/line \"v6'\" \"v14'\" A elevation\n/line \"v7'\" \"v15'\" A elevation\n/section A-A elevation 0 40 80 40 positive retain\n/section-boundary A-A plan 0 -10 80 -10 80 -90 0 -90\n/section-boundary A-A plan 20 -30 60 -30 60 -70 20 -70\n/profile 110 10 1\n/section B-B plan 40 -90 40 -10 positive retain\n/section-boundary B-B profile 110 20 130 20 130 60 110 60\n/section-boundary B-B profile 170 20 190 20 190 60 170 60"
  },
  {
    "id": "blind-recess",
    "category": "Holes & Cavities",
    "title": "Blind Cylindrical Recess",
    "subtitle": "Flat-bottomed circular cavity",
    "badge": "Recess",
    "source": "cylindrical-recess-elevation-plan.edu",
    "script": "/datum -100 400\n/profile 100 -7 1\n/point \"v0'\" 0 0 elevation\n/point \"v0\" 0 -20 plan\n/point \"v1'\" 60 0 elevation\n/point \"v1\" 60 -20 plan\n/point \"v2'\" 60 60 elevation\n/point \"v2\" 60 -20 plan\n/point \"v3'\" 0 60 elevation\n/point \"v3\" 0 -20 plan\n/point \"v8'\" 0 0 elevation\n/point \"v8\" 0 -60 plan\n/point \"v9'\" 60 0 elevation\n/point \"v9\" 60 -60 plan\n/point \"v10'\" 60 60 elevation\n/point \"v10\" 60 -60 plan\n/point \"v11'\" 0 60 elevation\n/point \"v11\" 0 -60 plan\n/line \"v0'\" \"v1'\" A elevation\n/line \"v0\" \"v1\" A plan\n/line \"v1'\" \"v2'\" A elevation\n/line \"v2'\" \"v3'\" A elevation\n/line \"v2\" \"v3\" A plan\n/line \"v3'\" \"v0'\" A elevation\n/line \"v8'\" \"v9'\" A elevation\n/line \"v8\" \"v9\" A plan\n/line \"v9'\" \"v10'\" A elevation\n/line \"v10'\" \"v11'\" A elevation\n/line \"v10\" \"v11\" A plan\n/line \"v11'\" \"v8'\" A elevation\n/line \"v0\" \"v8\" A plan\n/line \"v1\" \"v9\" A plan\n/line \"v2\" \"v10\" A plan\n/line \"v3\" \"v11\" A plan\n/circle 30 30 10 A elevation\n/point \"h0\" 20 -60 plan\n/point \"h1\" 40 -60 plan\n/point \"h2\" 40 -40 plan\n/point \"h3\" 20 -40 plan\n/line \"h0\" \"h1\" A plan\n/line \"h1\" \"h2\" A plan\n/line \"h2\" \"h3\" A plan\n/line \"h3\" \"h0\" A plan"
  },
  {
    "id": "opposed-recesses",
    "category": "Holes & Cavities",
    "title": "Opposed Coaxial Recesses",
    "subtitle": "Two opposing blind holes",
    "badge": "Coaxial",
    "source": "cylindrical-recess-opposed-clearance.edu",
    "script": "/datum -100 400\n/point v0 0 0 plan\n/point \"v0'\" 0 20 elevation\n/point v1 60 0 plan\n/point \"v1'\" 60 20 elevation\n/point v2 60 -60 plan\n/point \"v2'\" 60 20 elevation\n/point v3 0 -60 plan\n/point \"v3'\" 0 20 elevation\n/point v8 0 0 plan\n/point \"v8'\" 0 60 elevation\n/point v9 60 0 plan\n/point \"v9'\" 60 60 elevation\n/point v10 60 -60 plan\n/point \"v10'\" 60 60 elevation\n/point v11 0 -60 plan\n/point \"v11'\" 0 60 elevation\n/line v0 v1 A plan\n/line \"v0'\" \"v1'\" A elevation\n/line v1 v2 A plan\n/line v2 v3 A plan\n/line \"v2'\" \"v3'\" A elevation\n/line v3 v0 A plan\n/line v8 v9 A plan\n/line \"v8'\" \"v9'\" A elevation\n/line v9 v10 A plan\n/line v10 v11 A plan\n/line \"v10'\" \"v11'\" A elevation\n/line v11 v8 A plan\n/line \"v0'\" \"v8'\" A elevation\n/line \"v1'\" \"v9'\" A elevation\n/line \"v2'\" \"v10'\" A elevation\n/line \"v3'\" \"v11'\" A elevation\n/point h0 15 60 elevation\n/point h1 35 60 elevation\n/point h2 35 41 elevation\n/point h3 15 41 elevation\n/line h0 h1 A elevation\n/line h1 h2 A elevation\n/line h2 h3 A elevation\n/line h3 h0 A elevation\n/point topP 25 -30 plan\n/point topE 25 60 elevation\n/rename topP top members\n/rename topE top members\n/circle top 10 A plan\n/point bottomP 35 -30 plan\n/point bottomE 35 20 elevation\n/rename bottomP bottom members\n/rename bottomE bottom members\n/circle bottom 10 A plan\n/point b0 25 20 elevation\n/point b1 45 20 elevation\n/point b2 45 40 elevation\n/point b3 25 40 elevation\n/line b0 b1 A elevation\n/line b1 b2 A elevation\n/line b2 b3 A elevation\n/line b3 b0 A elevation"
  },
  {
    "id": "perp-recesses",
    "category": "Holes & Cavities",
    "title": "Perpendicular Cavities",
    "subtitle": "Intersecting blind cylinders",
    "badge": "Boolean",
    "source": "cylindrical-recess-interaction-perpendicular.edu",
    "script": "/datum -100 400\n/point v0 0 0 plan\n/point \"v0'\" 0 20 elevation\n/point v1 60 0 plan\n/point \"v1'\" 60 20 elevation\n/point v2 60 -60 plan\n/point \"v2'\" 60 20 elevation\n/point v3 0 -60 plan\n/point \"v3'\" 0 20 elevation\n/point v8 0 0 plan\n/point \"v8'\" 0 60 elevation\n/point v9 60 0 plan\n/point \"v9'\" 60 60 elevation\n/point v10 60 -60 plan\n/point \"v10'\" 60 60 elevation\n/point v11 0 -60 plan\n/point \"v11'\" 0 60 elevation\n/line v0 v1 A plan\n/line \"v0'\" \"v1'\" A elevation\n/line v1 v2 A plan\n/line v2 v3 A plan\n/line \"v2'\" \"v3'\" A elevation\n/line v3 v0 A plan\n/line v8 v9 A plan\n/line \"v8'\" \"v9'\" A elevation\n/line v9 v10 A plan\n/line v10 v11 A plan\n/line \"v10'\" \"v11'\" A elevation\n/line v11 v8 A plan\n/line \"v0'\" \"v8'\" A elevation\n/line \"v1'\" \"v9'\" A elevation\n/line \"v2'\" \"v10'\" A elevation\n/line \"v3'\" \"v11'\" A elevation\n/circle 30 -30 10 A plan\n/point h0 20 60 elevation\n/point h1 40 60 elevation\n/point h2 40 40 elevation\n/point h3 20 40 elevation\n/line h0 h1 A elevation\n/line h1 h2 A elevation\n/line h2 h3 A elevation\n/line h3 h0 A elevation\n/circle 30 48 8 A elevation\n/point fm0 22 -60 plan\n/point fm1 38 -60 plan\n/point fb0 22 -25 plan\n/point fb1 38 -25 plan\n/line fm0 fm1 A plan\n/line fm0 fb0 A plan\n/line fm1 fb1 A plan\n/line fb0 fb1 A plan"
  },
  {
    "id": "cylinder",
    "category": "Curved Solids & Conics",
    "title": "Right Circular Cylinder",
    "subtitle": "Plan rim + curved generators",
    "badge": "Cylinder",
    "source": "tutorial-three-view-cylinder.edu",
    "script": "/datum -40 95\n/profile 47.5 8 1\n/point o 0 -25.5 plan\n/circle o 17.5 A plan\n/point a -17.5 0 elevation\n/point b 17.5 0 elevation\n/point c 17.5 70 elevation\n/point d -17.5 70 elevation\n/line a b A elevation\n/line b c A elevation\n/line c d A elevation\n/line d a A elevation\n/point pa 47.5 0 profile\n/point pb 82.5 0 profile\n/point pc 82.5 70 profile\n/point pd 47.5 70 profile\n/line pa pb A profile\n/line pb pc A profile\n/line pc pd A profile\n/line pd pa A profile"
  },
  {
    "id": "cone",
    "category": "Curved Solids & Conics",
    "title": "Right Circular Cone",
    "subtitle": "Circular base + projected apex",
    "badge": "Cone",
    "source": "cone.edu",
    "script": "/datum -30 70\n/point o 20 -30 plan\n/point a' 0 0 elevation\n/point b' 40 0 elevation\n/point c' 20 50 elevation\n/circle o 20 A plan\n/line a' b' A elevation\n/line b' c' A elevation\n/line c' a' A elevation"
  },
  {
    "id": "sphere",
    "category": "Curved Solids & Conics",
    "title": "Sphere",
    "subtitle": "Twin orthographic silhouettes",
    "badge": "Sphere",
    "source": "sphere.edu",
    "script": "/datum -100 400\n/circle 20 -30 20 A plan\n/circle 20 30 20 A elevation"
  },
  {
    "id": "torus",
    "category": "Curved Solids & Conics",
    "title": "Torus",
    "subtitle": "Revolved circular cross-section",
    "badge": "Torus",
    "source": "torus-from-views.edu",
    "script": "/datum -50 150\n/circle 30 -40 19 A plan\n/circle 30 -40 11 A plan\n/point leftBottom 15 31 elevation\n/point rightBottom 45 31 elevation\n/point leftTop 15 39 elevation\n/point rightTop 45 39 elevation\n/point cLeft 15 35 elevation\n/point cRight 45 35 elevation\n/arc cLeft 4 90 270 A elevation\n/arc cRight 4 270 90 A elevation\n/line leftBottom rightBottom A elevation\n/line leftTop rightTop A elevation"
  },
  {
    "id": "frustum",
    "category": "Curved Solids & Conics",
    "title": "Inclined Frustum",
    "subtitle": "Homothetic top & base circles",
    "badge": "Frustum",
    "source": "frustum-inclined-homothetic.edu",
    "script": "/datum -100 400\n/circle 20 -30 20 A plan\n/circle 20 -30 10 A plan\n/point a 0 0 elevation\n/point b 40 20 elevation\n/point c 30 55 elevation\n/point d 10 45 elevation\n/line a b A elevation\n/line b c A elevation\n/line c d A elevation\n/line d a A elevation"
  },
  {
    "id": "elliptic-frustum",
    "category": "Curved Solids & Conics",
    "title": "Elliptic Frustum",
    "subtitle": "Rotated conic cross-sections",
    "badge": "Conic",
    "source": "conic-rotated-basis-elliptic-frustum.edu",
    "script": "/datum -100 400\n/conic 0 -20 18.646546912121 -3.616154319650 -7.232308639299 -9.323273456060 8 A plan\n/conic 0 25 8.893230334834 -17.913973713601 17.913973713601 8.893230334834 8 A elevation\n/conic 0 -60 -5.048461045999 -4.316046833244 -8.632093666489 2.524230522999 8 A plan\n/conic 0 65 8.138784566625 5.810351605373 -5.810351605373 8.138784566625 8 A elevation\n/point p 14.1421356237 -27.0710678119 plan\n/point p' 14.1421356237 39.1421356237 elevation\n/point q 7.0710678119 -63.5355339059 plan\n/point q' 7.0710678119 72.0710678119 elevation\n/point g1 20 -20 plan\n/point g1' 20 25 elevation\n/point h1 10 -60 plan\n/point h1' 10 65 elevation\n/point g2 -20 -20 plan\n/point g2' -20 25 elevation\n/point h2 -10 -60 plan\n/point h2' -10 65 elevation\n/line g1 h1 A plan\n/line g1' h1' A elevation\n/line g2 h2 A plan\n/line g2' h2' A elevation"
  },
  {
    "id": "oblique-cone",
    "category": "Curved Solids & Conics",
    "title": "Oblique Cone",
    "subtitle": "Off-axis apex generators",
    "badge": "Oblique",
    "source": "cone-oblique-plan.edu",
    "script": "/datum -100 400\n/profile 100 0 1\n/point planloop0 19.8052588241 -16.3188604135 plan\n/point planloop1 15.9349801759 -17.5794966961 plan\n/point planloop2 12.3417259110 -19.6865697530 plan\n/point planloop3 9.2703703694 -22.4964860375 plan\n/point planloop4 6.9302213555 -25.8177543984 plan\n/point planloop5 5.4807561575 -29.4240358855 plan\n/point planloop6 5.0207534331 -33.0695683753 plan\n/point planloop7 5.5815616079 -36.5059148529 plan\n/point planloop8 7.1249625315 -39.4988939849 plan\n/point planloop9 9.5457759815 -41.8445391894 plan\n/point planloop10 12.6790275220 -43.3829986223 plan\n/point planloop11 16.3111912385 -44.0094288154 plan\n/point planloop12 20.1947411759 -43.6811395865 plan\n/point planloop13 24.0650198241 -42.4205033039 plan\n/point planloop14 27.6582740890 -40.3134302470 plan\n/point planloop15 30.7296296306 -37.5035139625 plan\n/point planloop16 33.0697786445 -34.1822456016 plan\n/point planloop17 34.5192438425 -30.5759641145 plan\n/point planloop18 34.9792465669 -26.9304316247 plan\n/point planloop19 34.4184383921 -23.4940851471 plan\n/point planloop20 32.8750374685 -20.5011060151 plan\n/point planloop21 30.4542240185 -18.1554608106 plan\n/point planloop22 27.3209724780 -16.6170013777 plan\n/point planloop23 23.6888087615 -15.9905711846 plan\n/line planloop0 planloop1 A plan\n/line planloop1 planloop2 A plan\n/line planloop2 planloop3 A plan\n/line planloop3 planloop4 A plan\n/line planloop4 planloop5 A plan\n/line planloop5 planloop6 A plan\n/line planloop6 planloop7 A plan\n/line planloop7 planloop8 A plan\n/line planloop8 planloop9 A plan\n/line planloop9 planloop10 A plan\n/line planloop10 planloop11 A plan\n/line planloop11 planloop12 A plan\n/line planloop12 planloop13 A plan\n/line planloop13 planloop14 A plan\n/line planloop14 planloop15 A plan\n/line planloop15 planloop16 A plan\n/line planloop16 planloop17 A plan\n/line planloop17 planloop18 A plan\n/line planloop18 planloop19 A plan\n/line planloop19 planloop20 A plan\n/line planloop20 planloop21 A plan\n/line planloop21 planloop22 A plan\n/line planloop22 planloop23 A plan\n/line planloop23 planloop0 A plan\n/point elevationloop0 19.8052588241 38.2938830164 elevation\n/point elevationloop1 15.9349801759 39.2307481554 elevation\n/point elevationloop2 12.3417259110 39.5385530621 elevation\n/point elevationloop3 9.2703703694 39.1963213409 elevation\n/point elevationloop4 6.9302213555 38.2273755179 elevation\n/point elevationloop5 5.4807561575 36.6977476498 elevation\n/point elevationloop6 5.0207534331 34.7116793479 elevation\n/point elevationloop7 5.5815616079 32.4045178848 elevation\n/point elevationloop8 7.1249625315 29.9334925016 elevation\n/point elevationloop9 9.5457759815 27.4669994944 elevation\n/point elevationloop10 12.6790275220 25.1731262857 elevation\n/point elevationloop11 16.3111912385 23.2081965439 elevation\n/point elevationloop12 20.1947411759 21.7061169836 elevation\n/point elevationloop13 24.0650198241 20.7692518446 elevation\n/point elevationloop14 27.6582740890 20.4614469379 elevation\n/point elevationloop15 30.7296296306 20.8036786591 elevation\n/point elevationloop16 33.0697786445 21.7726244821 elevation\n/point elevationloop17 34.5192438425 23.3022523502 elevation\n/point elevationloop18 34.9792465669 25.2883206521 elevation\n/point elevationloop19 34.4184383921 27.5954821152 elevation\n/point elevationloop20 32.8750374685 30.0665074984 elevation\n/point elevationloop21 30.4542240185 32.5330005056 elevation\n/point elevationloop22 27.3209724780 34.8268737143 elevation\n/point elevationloop23 23.6888087615 36.7918034561 elevation\n/line elevationloop0 elevationloop1 A elevation\n/line elevationloop1 elevationloop2 A elevation\n/line elevationloop2 elevationloop3 A elevation\n/line elevationloop3 elevationloop4 A elevation\n/line elevationloop4 elevationloop5 A elevation\n/line elevationloop5 elevationloop6 A elevation\n/line elevationloop6 elevationloop7 A elevation\n/line elevationloop7 elevationloop8 A elevation\n/line elevationloop8 elevationloop9 A elevation\n/line elevationloop9 elevationloop10 A elevation\n/line elevationloop10 elevationloop11 A elevation\n/line elevationloop11 elevationloop12 A elevation\n/line elevationloop12 elevationloop13 A elevation\n/line elevationloop13 elevationloop14 A elevation\n/line elevationloop14 elevationloop15 A elevation\n/line elevationloop15 elevationloop16 A elevation\n/line elevationloop16 elevationloop17 A elevation\n/line elevationloop17 elevationloop18 A elevation\n/line elevationloop18 elevationloop19 A elevation\n/line elevationloop19 elevationloop20 A elevation\n/line elevationloop20 elevationloop21 A elevation\n/line elevationloop21 elevationloop22 A elevation\n/line elevationloop22 elevationloop23 A elevation\n/line elevationloop23 elevationloop0 A elevation\n/point plan-t0 34.9798957129 -27.2331488418 plan\n/point plan-t1 12.7855122228 -43.4165534700 plan\n/point apex 34.7524645396 -50.2319513685 plan\n/line apex plan-t0 A plan\n/line apex plan-t1 A plan"
  },
  {
    "id": "aux-face",
    "category": "Curves, Aux & Projections",
    "title": "Auxiliary View Face",
    "subtitle": "True shape on inclined plane",
    "badge": "Aux",
    "source": "aux-frame-face.edu",
    "script": "/datum -100 220\n/auxframe A1 0 0 0 0 0.7071067811865476 0.7071067811865476 1 0 0 100 0\n/point \"p0\" 0 0 plan\n/point \"p0a\" 100.0000000000 0.0000000000 aux:A1\n/point \"p10\" 0 -30 plan\n/point \"p10a\" 100.0000000000 7.0710678119 aux:A1\n/point \"p11\" 70 -30 plan\n/point \"p11a\" 170.0000000000 7.0710678119 aux:A1\n/point \"p12\" 0 -50 plan\n/point \"p12a\" 100.0000000000 -7.0710678119 aux:A1\n/point \"p13\" 70 -50 plan\n/point \"p13a\" 170.0000000000 -7.0710678119 aux:A1\n/point \"p1\" 70 0 plan\n/point \"p1a\" 170.0000000000 0.0000000000 aux:A1\n/point \"p2\" 70 -50 plan\n/point \"p2a\" 170.0000000000 -35.3553390593 aux:A1\n/point \"p3\" 0 -50 plan\n/point \"p3a\" 100.0000000000 -35.3553390593 aux:A1\n/point \"p4\" 0 0 plan\n/point \"p4a\" 100.0000000000 24.0416305603 aux:A1\n/point \"p5\" 45 0 plan\n/point \"p5a\" 145.0000000000 12.7279220614 aux:A1\n/point \"p6\" 70 0 plan\n/point \"p6a\" 170.0000000000 12.7279220614 aux:A1\n/point \"p7\" 0 -30 plan\n/point \"p7a\" 100.0000000000 2.8284271247 aux:A1\n/point \"p8\" 45 -30 plan\n/point \"p8a\" 145.0000000000 -8.4852813742 aux:A1\n/point \"p9\" 70 -30 plan\n/point \"p9a\" 170.0000000000 -8.4852813742 aux:A1\n/line \"p0\" \"p1\" E plan\n/line \"p2\" \"p1\" E plan\n/line \"p12\" \"p13\" A plan\n/line \"p3\" \"p0\" E plan\n/line \"p4\" \"p5\" A plan\n/line \"p5\" \"p6\" A plan\n/line \"p10\" \"p11\" A plan\n/line \"p8\" \"p9\" E plan\n/line \"p7\" \"p8\" E plan\n/line \"p4\" \"p7\" A plan\n/line \"p5\" \"p8\" A plan\n/line \"p6\" \"p9\" A plan\n/line \"p10\" \"p12\" A plan\n/line \"p11\" \"p13\" A plan\n/line \"p0a\" \"p1a\" A aux:A1\n/line \"p2a\" \"p1a\" A aux:A1\n/line \"p12a\" \"p13a\" A aux:A1\n/line \"p3a\" \"p0a\" A aux:A1\n/line \"p4a\" \"p5a\" A aux:A1\n/line \"p5a\" \"p6a\" A aux:A1\n/line \"p10a\" \"p11a\" A aux:A1\n/line \"p8a\" \"p9a\" A aux:A1\n/line \"p7a\" \"p8a\" A aux:A1\n/line \"p4a\" \"p7a\" A aux:A1\n/line \"p5a\" \"p8a\" A aux:A1\n/line \"p6a\" \"p9a\" A aux:A1\n/line \"p10a\" \"p12a\" A aux:A1\n/line \"p11a\" \"p13a\" A aux:A1\n/line \"p2a\" \"p3a\" A aux:A1\n/line \"p0a\" \"p4a\" A aux:A1\n/line \"p1a\" \"p6a\" A aux:A1\n/line \"p2a\" \"p13a\" A aux:A1\n/line \"p3a\" \"p12a\" A aux:A1\n/line \"p7a\" \"p10a\" A aux:A1\n/line \"p9a\" \"p11a\" A aux:A1\n/rename \"p0\" \"p0\" members\n/rename \"p0a\" \"p0\" members\n/rename \"p10\" \"p10\" members\n/rename \"p10a\" \"p10\" members\n/rename \"p11\" \"p11\" members\n/rename \"p11a\" \"p11\" members\n/rename \"p12\" \"p12\" members\n/rename \"p12a\" \"p12\" members\n/rename \"p13\" \"p13\" members\n/rename \"p13a\" \"p13\" members\n/rename \"p1\" \"p1\" members\n/rename \"p1a\" \"p1\" members\n/rename \"p2\" \"p2\" members\n/rename \"p2a\" \"p2\" members\n/rename \"p3\" \"p3\" members\n/rename \"p3a\" \"p3\" members\n/rename \"p4\" \"p4\" members\n/rename \"p4a\" \"p4\" members\n/rename \"p5\" \"p5\" members\n/rename \"p5a\" \"p5\" members\n/rename \"p6\" \"p6\" members\n/rename \"p6a\" \"p6\" members\n/rename \"p7\" \"p7\" members\n/rename \"p7a\" \"p7\" members\n/rename \"p8\" \"p8\" members\n/rename \"p8a\" \"p8\" members\n/rename \"p9\" \"p9\" members\n/rename \"p9a\" \"p9\" members"
  },
  {
    "id": "spline",
    "category": "Curves, Aux & Projections",
    "title": "3D Spline Curve",
    "subtitle": "Paired orthographic splines",
    "badge": "Spline",
    "source": "spline-through.edu",
    "script": "/datum -60 160\n/point a 0 -10 plan\n/point b 20 -30 plan\n/point c 40 -20 plan\n/point d 60 -50 plan\n/point a' 0 10 elevation\n/point b' 20 40 elevation\n/point c' 40 20 elevation\n/point d' 60 60 elevation\n/curve-through a b c d plan\n/curve-through a' b' c' d' elevation"
  },
  {
    "id": "circle-through",
    "category": "Curves, Aux & Projections",
    "title": "3-Point Circle",
    "subtitle": "Analytic circle from 3 stations",
    "badge": "Circle",
    "source": "circle-through.edu",
    "script": "/datum -60 180\n/point a 0 -30 plan\n/point b 20 -10 plan\n/point c 40 -30 plan\n/circle-through a b c plan\n/point l 0 20 elevation\n/point r 40 20 elevation\n/line l r A elevation"
  },
  {
    "id": "line",
    "category": "Curves, Aux & Projections",
    "title": "Line Rotation (TL)",
    "subtitle": "True length 80 mm, θ=30°, φ=45°",
    "badge": "Line",
    "script": "/datum -50 50\n/point a -30 -20 plan\n/point b 10 -76.568542 plan\n/point \"a'\" -30 25 elevation\n/point \"b'\" 10 65 elevation\n/line a b A plan\n/line \"a'\" \"b'\" A elevation"
  },
  {
    "id": "points",
    "category": "Curves, Aux & Projections",
    "title": "First-Angle Point Pair",
    "subtitle": "Two stations in 1st quadrant (HP & VP)",
    "badge": "Points",
    "script": "/datum -60 60\n/point a -35 -25 plan\n/point \"a'\" -35 35 elevation\n/point b 35 -45 plan\n/point \"b'\" 35 20 elevation"
  }
];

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
