// Pen Tilt
// Makes a pen drawing a line tilt up and down depending on how fast it is moving,
// with a little bounce as it settles after each Position keyframe.
// Apply to: Rotation.
//
// Anchor of the layer should be at the tip of the pen.
// Set resting angle in the Rotation field; designed for 45º, with tip at lower left.
//
// velocityFactor: degrees of tilt per pixel the pen moves in one frame
// maxTilt: the most the pen may tilt away from its resting angle (degrees)
// amplitude: how much bounce is present
// frequency: how frequently the bounce occurs
// decayMass: a friction/mass setting, higher value means a shorter decay

velocityFactor = 0.5;
maxTilt = 30;
amplitude = 2.0;
frequency = 0.1;
decayMass = 10.0;

pos = transform.position;
next = pos.valueAtTime( time + thisComp.frameDuration );
tilt = ( ( pos[0] - next[0] ) + ( pos[1] - next[1] ) ) * velocityFactor;

keyNumber = 0;
if ( pos.numKeys > 0 ) {
    keyNumber = pos.nearestKey( time ).index;
    // if the key is after this frame, subtract one to get the previous keyframe index
    if ( pos.key( keyNumber ).time > time ) {
        keyNumber--;
    }
}

if ( keyNumber > 0 ) {
    // timeDelta = time since last keyframe
    timeDelta = time - pos.key( keyNumber ).time;
    if ( timeDelta < 1 ) {
        // keyVelocity: velocity at 1/10th of a frame before the keyframe
        keyVelocity = pos.velocityAtTime( pos.key( keyNumber ).time - thisComp.frameDuration / 10 );
        // X and Y velocities are summed, since we need to make one angle
        tilt += ( keyVelocity[0] + keyVelocity[1] ) / 50 * amplitude * Math.sin( frequency * timeDelta * 2 * Math.PI ) / Math.exp( decayMass * timeDelta );
    }
}

value + clamp( tilt, -maxTilt, maxTilt )
