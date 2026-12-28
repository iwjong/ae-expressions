// Bounce Back
// After each keyframe the value bounces off it like a ball off a floor, each bounce smaller
// than the last. Compare InertialBounce, which overshoots and swings past the keyframe.
// Apply to: Position (or any other keyframed property).
//
// Source: Dan Ebberts, http://www.motionscript.com/articles/bounce-and-overshoot.html
//
// e: elasticity, how much speed each bounce keeps (0-1)
// g: gravity, higher = quicker, smaller bounces
// nMax: maximum number of bounces

e = 0.7;
g = 5000;
nMax = 9;

n = 0;
if ( numKeys > 0 ) {
    n = nearestKey( time ).index;
    if ( key(n).time > time ) {
        n--;
    }
}
if ( n > 0 ) {
    t = time - key(n).time;
    v = -velocityAtTime( key(n).time - 0.001 ) * e;
    vl = length( v );
    if ( value instanceof Array ) {
        vu = ( vl > 0 ) ? normalize( v ) : [0, 0, 0];
    } else {
        vu = ( v < 0 ) ? -1 : 1;
    }
    tCur = 0;
    segDur = 2 * vl / g;
    tNext = segDur;
    nb = 1; // number of bounces
    while ( tNext < t && nb <= nMax ) {
        vl *= e;
        segDur *= e;
        tCur = tNext;
        tNext += segDur;
        nb++;
    }
    if ( nb <= nMax ) {
        delta = t - tCur;
        value + vu * delta * ( vl - g * delta / 2 );
    } else {
        value;
    }
} else {
    value;
}
