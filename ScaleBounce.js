// Scale with Bounce
// Scale bounces at layer in and out points. Different behavior than inertial-bounce (position).
//
// Source: unknown
//
// Apply to: Scale (locked). Tweak rate, freq, decay for feel.

rate = 200;
rampDur = value[0] / rate;
freq = 3;
decay = 15;
w = freq * Math.PI * 2;

if ( time < ( inPoint + outPoint ) / 2 ) {
    if ( time < ( inPoint + rampDur ) ) {
        s = linear( time, inPoint, inPoint + rampDur, 0, value[0] );
    } else {
        t = time - ( inPoint + rampDur );
        s = value[0] + rate * Math.sin( t * w ) / Math.exp( t * decay ) / w;
    }
} else {
    if ( time > ( outPoint - rampDur ) ) {
        s = linear( time, outPoint - rampDur, outPoint, value[0], 0);
    } else {
        t = ( outPoint - rampDur ) - time;
        s = value[0] + rate * Math.sin( t * w ) / Math.exp( t * decay ) / w;
    }
}
[s,s] // for locked scale
