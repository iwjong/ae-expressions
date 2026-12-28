# After Effects Expressions

The JavaScript files here are [expressions](https://helpx.adobe.com/after-effects/using/expression-basics.html) for After Effects. Some I've developed, some are from colleagues and from the resource sites below. I've tried to credit the original author in the comments for each script.

### Expression files in this repo

| File | Apply to | Description |
|------|----------|-------------|
| AudioPulse.js | Scale | Scale pulses with the loudness of the audio (needs Convert Audio to Keyframes). |
| AutoFade.js | Opacity | Fade in/out at layer in/out points. With 2 markers, uses marker range. |
| AutoResizeBox.js | Rectangle Size + Position | Two expressions: a shape rectangle that always fits the text layer above it. |
| BounceBack.js | Position, etc. | Bounces off each keyframe like a ball off a floor. |
| CountdownTimer.js | Source Text | Countdown display (days, hours, minutes, seconds). |
| InertialBounce.js | Position, etc. | Overshoots and settles when reaching keyframes. |
| LoadExternal.js | Any | Load and evaluate an external JS file (edit path in script). Legacy ExtendScript engine only. |
| LoopingPosition.js | Position | Seamless side-to-side, up-and-down or circular loop (radius, loopTime). |
| LoopingWiggle.js | Any (wiggle) | Seamless looping wiggle. |
| MarkerPop.js | Scale | Scale pops at every layer marker. |
| MotionTrail.js | Position + Opacity | Two expressions: delayed position and decayed opacity for trail. |
| NumberCounter.js | Source Text | Counts between two numbers with thousands separators, prefix and suffix. |
| PendulumSwing.js | Rotation | Damped pendulum swing. |
| PenTilt.js | Rotation | Pen tilt from velocity with bounce. |
| QuestionMark.js | Position, Scale | Two blocks: damped wobble (position) and ease-out scale pop-in. |
| ScaleBounce.js | Scale | Scale bounce at in/out points. |
| StretchScale.js | Scale | Damped oscillating stretch scale. |
| TextBubble.js | Scale | Ease-in scale pop-in over 0.3s. |
| Typewriter.js | Source Text | Types the text on character by character, with a blinking cursor. |

Copy the expression code into the After Effects expression field for the matching property. Where a file holds two expressions, copy only the block for that property. The numbers at the top of each expression are the settings to adjust.

Scale, Rotation and Opacity expressions build on the value already set on the property, so set that to the layer's resting size, angle or opacity. Timed expressions start at the layer's in-point.

The expressions are written to run in both expression engines (**File > Project Settings > Expressions**), JavaScript and Legacy ExtendScript, except `LoadExternal.js`.

`node tests/run.js` runs every expression against a stand-in for the After Effects globals, as a check for typos. It is no substitute for trying a change in After Effects.

Aside from the code here, there are a number of other resources to help you learn and implement expressions:

## Expressions

- [MotionScript.com](http://www.motionscript.com/) — legendary expressions and scripting resource by Dan Ebberts
- [Adobe After Effects Reference](https://buildmedia.readthedocs.org/media/pdf/after-effects-expressions-guide/latest/after-effects-expressions-guide.pdf) 
- *[After Effects Expressions](http://www.amazon.com/gp/product/024080936X/ref=as_li_tl?ie=UTF8&camp=1789&creative=390957&creativeASIN=024080936X&linkCode=as2&tag=opticalpodcast-20&linkId=XTPVQTKOURWFEKRN)* book by Marcus Geduld
- Adobe [Expression Basics](https://helpx.adobe.com/after-effects/using/expression-basics.html), [Expression Language Reference](https://helpx.adobe.com/after-effects/using/expression-language-reference.html), and [Expression Examples](https://helpx.adobe.com/after-effects/using/expression-examples.html)
- Creative Cow [After Effects Expressions Forum](http://forums.creativecow.net/adobe_after_effects_expressions)
- Adobe [After Effects Expressions Forum](http://forums.adobe.com/community/aftereffects_general_discussion/aftereffects_expressions)
- [AE Enhancers](http://www.aenhancers.com/)
- i2c [After Effects Expressions Basics](http://ideastocreations.blogspot.com/p/after-effects-expressions-basics.html) PDF by David Alex
- [Introduction to Expressions](http://www.jjgifford.com/expressions/basics/index.html) by JJ Gifford — hasn't been updated since 2001, but much of it is still useful, especially his [tables of properties that you can control with expressions](http://www.jjgifford.com/expressions/tables/index.html).
- [AExpr Breakdown](https://aexpr.wordpress.com/)
- [Questions tagged `after-effects-expressions`](http://video.stackexchange.com/questions/tagged/after-effects-expressions) on the [Video Production](http://video.stackexchange.com/) [StackExchange](http://stackexchange.com/)

### Tips

- In After Effects CC 2015 (13.5) or later (released 2015-06-26), [Adobe has improved error handling in expressions](http://blogs.adobe.com/aftereffects/2015/06/changes-to-expressions-in-after-effects-cc-2015-13-5.html). Go to **After Effects CC > Preferences > General…** and check the box for **Enable JavaScript Debugger**.
- [Expressionist](http://aescripts.com/expressionist/) — Remco Janssen has written a new expression editor, that gives you a window inside AE with basic IDE features such as syntax highlighting, line numbers and multiple cursors. $40, released 2016-03-03.
- Paul Tuersley’s [ExpressEdit](http://aescripts.com/pt_expressedit/) is also a good option for managing expressions project-wide. $35.

## JavaScript

Since Expressions are written in JavaScript, it's good to have a handle on the language.

- *[JavaScript: The Definitive Guide](http://www.amazon.com/gp/product/0596805527/ref=as_li_tl?ie=UTF8&camp=1789&creative=390957&creativeASIN=0596805527&linkCode=as2&tag=opticalpodcast-20&linkId=7PR5S2O74PUPENC6)* book by David Flanagan — excellent reference to the language
- MDN [JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference) is a good online tool if you’re not near your book.
- [Codecademy](http://www.codecademy.com/en/tracks/javascript) has a free online class in learning JavaScript. Many of its examples are tied to the web, but learning how to write more object-oriented Javascript can be very helpful for complicated expressions.

## After Effects Scripts

Similar to Expressions, but for scripting the After Effects app itself, vs. a value in a composition. Still uses JavaScript as the basis for the language, so once you know one, the other isn't far off.

- Adobe [After Effects Developer Center](https://www.adobe.com/devnet/aftereffects.html), including Scripting Guides. As of this writing, CS6 is the last full guide, and there are a few “New in [Version X]” documents as addendums for CC and beyond.
- Adobe [After Effects Scripting Forum](http://forums.adobe.com/community/aftereffects_general_discussion/ae_scripting)
- [aescripts + aeplugins](http://aescripts.com) marketplace for people to sell (or give away) their scripts.
- [Redefinery](http://www.redefinery.com/ae/) scripts by Jeff Almasol
