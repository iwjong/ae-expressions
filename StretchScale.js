// Stretch Scale
// Apply to: Scale. Damped oscillation; x and y scale vary inversely to keep area roughly constant.
// maxDev: scale oscillation amount; spd: speed; decay: damping.

maxDev = 13;
spd = 30;
decay = 1.0;

t = time - inPoint;
x = scale[0] + maxDev * Math.sin(spd * t) / Math.exp(decay * t);
y = scale[0] * scale[1] / x;

[x, y]
