// Typewriter
// Types the layer's text on one character at a time, with an optional blinking cursor.
// Apply to: Source Text. Typing starts at the layer in-point.
//
// speed: characters per second
// cursor: character shown at the typing position ("" for none)
// blinkRate: cursor blinks per second once typing has finished

speed = 20;
cursor = "|";
blinkRate = 2;

t = time - inPoint;
typed = Math.floor(t * speed);
blinkOn = Math.floor((t - value.length / speed) * blinkRate * 2) % 2 == 0;

value.substr(0, typed) + (typed < value.length || blinkOn ? cursor : "")
