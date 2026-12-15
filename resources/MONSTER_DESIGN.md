# Lava Monster — guardian design (reference sketch)

Source: user-supplied design sheet (2026-12-15).

- Black dense fur with glowing lava cracks (orange/yellow emissive veins)
- Glowing red eyes, dangerous fangs, roaring mouth
- Front / side / back views — back has the big lava crack pattern
  (the chase camera mainly sees the BACK, so cracks are baked into the
  fur texture + emissive map, plus raised glow tubes on the back)
- Poses: RUN (chase cycle) · JUMP · ATTACK (lunge when he catches you)
- Size: monster ~2.8 m vs hero ~1.8 m (model scale ratio ~1.55x)
- Color palette: black fur `#17120e`, lava orange `#ff6a00`,
  core yellow `#ffd23e`, eye red `#ff2413`

Implemented procedurally in `src/main.js` (`lavaTextures()`,
`buildGuardian()`, `animateGuardian()`): fur+lava canvas texture with
emissive cracks, red glowing eyes, fangs, clawed reaching arms,
run-cycle animation, attack lunge on catch, fade in/out with his
proximity (he recedes when you run clean, lunges on stumble).
