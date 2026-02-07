// Auto Fade
// Fades in and out at the ends of the layer.
// Apply to: Opacity.
//
// Source: http://www.graymachine.com/my-top-5-after-effects-expressions/
//
// No markers: transition (frames) controls fade length.
// Two markers: first = end of fade-in, second = start of fade-out.

transition = 20;

if ( marker.numKeys < 2 ) {
    tSecs = transition / ( 1 / thisComp.frameDuration );
    linear( time, inPoint, inPoint + tSecs, 0, 100 ) - linear( time, outPoint - tSecs, outPoint, 0, 100 )
} else {
    linear( time, inPoint, marker.key(1).time, 0, 100 ) - linear( time, marker.key(2).time, outPoint, 0, 100 )
}
