// Scale with Bounce
// Scale bounces at layer in and out points. Different behavior than InertialBounce (keyframes).
//
// Source: unknown
//
// Apply to: Scale. Keeps the layer's own proportions; works on 2D and 3D layers.
// rate: scale speed in % per second; freq, decay: bounce feel.

rate = 200;
base = Math.abs( value[0] );
rampDur = base / rate;
freq = 3;
decay = 15;
w = freq * Math.PI * 2;

if ( time < ( inPoint + outPoint ) / 2 ) {
    if ( time < ( inPoint + rampDur ) ) {
        s = linear( time, inPoint, inPoint + rampDur, 0, base );
    } else {
        t = time - ( inPoint + rampDur );
        s = base + rate * Math.sin( t * w ) / Math.exp( t * decay ) / w;
    }
} else {
    if ( time > ( outPoint - rampDur ) ) {
        s = linear( time, outPoint - rampDur, outPoint, base, 0);
    } else {
        t = ( outPoint - rampDur ) - time;
        s = base + rate * Math.sin( t * w ) / Math.exp( t * decay ) / w;
    }
}
base == 0 ? value : value * ( s / base )
