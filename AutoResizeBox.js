// Auto Resize Box
// A shape-layer rectangle that always fits the text layer directly above it, e.g. a lower-third
// or speech-bubble background that follows the text as it is edited or animated.
// Two separate expressions: copy only the block you need to the matching property.
//
// Setup: put a shape layer containing a Rectangle directly below the text layer in the timeline.
// Leave the Rectangle Path's Position and the shape layer's Anchor Point at [0, 0],
// and don't parent the shape layer to anything.
//
// === 1) EXPRESSION FOR RECTANGLE PATH > SIZE ===
// padding: [horizontal, vertical] space between the text and the edge of the box, in pixels.

padding = [40, 20];
txt = thisComp.layer(index - 1);
r = txt.sourceRectAtTime(time, false);
s = txt.transform.scale;
[r.width * s[0] / 100 + padding[0] * 2, r.height * s[1] / 100 + padding[1] * 2];

// === 2) EXPRESSION FOR THE SHAPE LAYER'S POSITION ===
// Keeps the box centred on the text, whatever the text's alignment or position.

txt = thisComp.layer(index - 1);
r = txt.sourceRectAtTime(time, false);
txt.toComp([r.left + r.width / 2, r.top + r.height / 2]);
