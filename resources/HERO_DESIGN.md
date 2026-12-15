# Hero Character — design (reference sketch)

Source: user-supplied character sheet (2026-12-15), saved description:

- Front / Side / Back views — ONE consistent design everywhere
- Messy dark-brown hair, stubble beard, NO hat
- Brown adventure jacket over white tee, collar up
- Olive cargo pants (side pockets with flaps)
- Brown leather boots (tucked pant legs)
- Tan backpack (flap, front pocket, side pockets, bedroll on top)
- Black fingerless gloves, left-wrist watch, brown belt w/ gold buckle
- Animation poses: RUN cycle · JUMP (legs split, arms out) ·
  SLIDE (lying back, legs forward) · FALL/DEATH (tumbling fall into valley)
- Scale: hero 1.8 m vs Lava Monster 2.8 m

Implemented procedurally in `src/main.js` (`buildHero()`,
`animateHero()`): jacket/tee/cargo/boot/glove/hair materials, cargo
pocket boxes, boot shafts+toes+soles, belt+buckles, backpack with
bedroll, fingerless gloves (skin fingertips), gold watch, messy hair
tufts, beard; run/jump/slide pose blending and fall tumble on death.
Camera sees the BACK view in gameplay, so backpack/belt/hair-back are
the most detailed surfaces.
