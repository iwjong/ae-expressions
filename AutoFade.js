// Auto Fade
// Fades in and out at the ends of the layer.
// Apply to: Opacity. The layer's own Opacity value is the fully-visible level.
//
// Source: http://www.graymachine.com/my-top-5-after-effects-expressions/
//
// No markers: transition (frames) controls fade length.
// Two markers: first = end of fade-in, second = start of fade-out.

transition = 20;

if ( marker.numKeys < 2 ) {
    // capped at half the layer, otherwise the two fades cancel out on short layers
    tSecs = Math.min( transition * thisComp.frameDuration, ( outPoint - inPoint ) / 2 );
    fade = linear( time, inPoint, inPoint + tSecs, 0, 1 ) - linear( time, outPoint - tSecs, outPoint, 0, 1 );
} else {
    fade = linear( time, inPoint, marker.key(1).time, 0, 1 ) - linear( time, marker.key(2).time, outPoint, 0, 1 );
}
value * fade
