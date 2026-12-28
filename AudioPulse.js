// Audio Pulse
// Scales the layer up and down with the loudness of the audio.
// Apply to: Scale.
//
// First select the audio layer and run Animation > Keyframe Assistant > Convert Audio to Keyframes.
// That creates the "Audio Amplitude" layer this expression reads. If yours has another name
// (e.g. in a non-English After Effects), change audioLayer below.
//
// audioMin / audioMax: the amplitude range to react to (look at the slider's keyframe values)
// maxBoost: extra scale at audioMax, in percent of the layer's own scale

audioLayer = "Audio Amplitude";
audioMin = 0;
audioMax = 30;
maxBoost = 30;

// effect 3 = Both Channels (1 = Left Channel, 2 = Right Channel); property 1 = its Slider
level = thisComp.layer( audioLayer ).effect( 3 )( 1 );
value * linear( level, audioMin, audioMax, 1, 1 + maxBoost / 100 )
