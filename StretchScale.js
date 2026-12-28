// Stretch Scale
// Apply to: Scale. Damped oscillation; x and y scale vary inversely to keep area roughly constant.
// maxDev: scale oscillation amount; spd: speed; decay: damping.

maxDev = 13;
spd = 30;
decay = 1.0;

t = time - inPoint;
x = value[0] + maxDev * Math.sin(spd * t) / Math.exp(decay * t);
y = value[0] * value[1] / x;

// 3D layers have a third scale value, left untouched
value.length > 2 ? [x, y, value[2]] : [x, y]
