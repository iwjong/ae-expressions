// Looping Position
// Apply to: Position. Moves the layer around its own position in a seamless loop.
// radius: [x, y] travel in pixels. [100, 0] = side to side, [0, 100] = up and down, [100, 100] = circle.
// loopTime: seconds per loop.

radius = [100, 0];
loopTime = 3;
angle = time / loopTime * 2 * Math.PI;

value + [radius[0] * Math.cos(angle), radius[1] * Math.sin(angle)]
