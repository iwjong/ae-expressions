// Question Mark (or similar) – two expressions in one file
// === 1) EXPRESSION FOR POSITION: damped circular wobble ===
// === 2) EXPRESSION FOR SCALE: ease-out from 0% to 100% over 0.3s ===
// Copy only the block you need to the matching property.

// Position: veloc = speed, amplitude = wobble size, decay = damping
veloc = 15;
amplitude = 160;
decay = 1.0;
x = amplitude * Math.sin(veloc * time) / Math.exp(decay * time);
y = amplitude * Math.cos(veloc * time) / Math.exp(decay * time);
value + [x, y];

// Scale: ease-out pop-in
easeOut(time, 0, 0.3, [0, 0], [100, 100])
