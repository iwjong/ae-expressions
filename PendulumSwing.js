// Pendulum Swing
// Apply to: Rotation. Damped cosine swing from layer in-point, settling on the layer's own Rotation value.
// veloc: angular speed; amplitude: max angle (degrees); decay: damping.

veloc = 7;
amplitude = 90;
decay = 0.7;
t = time - inPoint;

value + amplitude * Math.cos(veloc * t) / Math.exp(decay * t);
