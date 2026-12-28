// Question Mark (or similar) – two expressions in one file
// === 1) EXPRESSION FOR POSITION: damped circular wobble ===
// === 2) EXPRESSION FOR SCALE: ease-out from 0% to the layer's scale over 0.3s ===
// Copy only the block you need to the matching property.
// Both start at the layer in-point.

// Position: veloc = speed, amplitude = wobble size, decay = damping
veloc = 15;
amplitude = 160;
decay = 1.0;
t = time - inPoint;
x = amplitude * Math.sin(veloc * t) / Math.exp(decay * t);
y = amplitude * Math.cos(veloc * t) / Math.exp(decay * t);
value + [x, y];

// Scale: ease-out pop-in
value * easeOut(time, inPoint, inPoint + 0.3, 0, 1)
