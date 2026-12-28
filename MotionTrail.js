// Motion Trail
// Two separate expressions: use the first block on Position, the second on Opacity.
// Duplicate a layer multiple times; each copy gets a delayed position and reduced opacity for a trail effect.
// The animated leader must be layer 1, with the copies directly below it.
//
// === 1) EXPRESSION FOR POSITION ===
// Copy the block below to the layer's Position property.
// delay: frames of delay per copy (index - 1). Source is thisComp.layer(1).

delay = 5;
d = delay * thisComp.frameDuration * (index - 1);
thisComp.layer(1).position.valueAtTime(time - d);

// === 2) EXPRESSION FOR OPACITY ===
// Copy the block below to the layer's Opacity property.
// opacityFactor: each copy is this factor times the previous (e.g. 0.75 = 75% of previous).

opacityFactor = 0.75;
value * Math.pow(opacityFactor, index - 1);
