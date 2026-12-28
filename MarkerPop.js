// Marker Pop
// The layer pops (a quick damped scale bounce) every time the playhead passes a layer marker.
// Add markers on the beats or cues and the animation follows them; no keyframes needed.
// Apply to: Scale.
//
// amp: size of the pop in percent of the layer's own scale
// freq: bounces per second; decay: higher = settles sooner

amp = 30;
freq = 3;
decay = 6;

n = 0;
if ( marker.numKeys > 0 ) {
    n = marker.nearestKey( time ).index;
    if ( marker.key(n).time > time ) {
        n--;
    }
}
if ( n > 0 ) {
    t = time - marker.key(n).time;
    value * ( 1 + amp / 100 * Math.sin( freq * t * 2 * Math.PI ) / Math.exp( decay * t ) );
} else {
    value;
}
