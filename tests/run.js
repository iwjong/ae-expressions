// Smoke test for the expressions, run with: node tests/run.js
//
// Runs every expression in Node against a minimal stand-in for the After Effects globals.
// It catches syntax errors and misspelled names in all of them, and checks the exact output of
// the text expressions. It cannot check vector results: After Effects overloads + - * / for
// arrays and plain JavaScript does not, so `value + [x, y]` is only checked for not throwing.

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
const lerp = (t, t1, t2, a, b) => a + (b - a) * (t2 === t1 ? 1 : clamp((t - t1) / (t2 - t1), 0, 1));

// The keyframe attributes of a property, with one key at 1s
const keys = {
    numKeys: 1,
    key: () => ({ time: 1, index: 1 }),
    nearestKey: () => ({ time: 1, index: 1 }),
    valueAtTime: () => [960, 540],
    velocityAtTime: () => [100, 50],
};
const property = (v) => Object.assign(v.slice(), keys);

function run(file, globals, edits) {
    let source = fs.readFileSync(path.join(root, file), 'utf8');
    for (const [from, to] of edits || []) {
        assert(source.includes(from), file + ' no longer contains "' + from + '"');
        source = source.replace(from, to);
    }
    const transform = { position: property([960, 540]), scale: property([100, 100]) };
    const layer = {
        transform, position: transform.position, inPoint: 0,
        effect: () => () => 15,
        sourceRectAtTime: () => ({ top: -40, left: 0, width: 300, height: 50 }),
        toComp: (p) => p,
    };
    return vm.runInNewContext(source, Object.assign({
        time: 2, inPoint: 0, outPoint: 10, index: 2, value: [100, 100], transform,
        thisComp: { frameDuration: 1 / 30, layer: () => layer },
        marker: keys, effect: layer.effect,
        linear: lerp, ease: lerp, easeIn: lerp, easeOut: lerp, clamp,
        wiggle: () => [0, 0], length: () => 1, normalize: (v) => v,
    }, keys, globals));
}

// Every expression evaluates without throwing
const files = fs.readdirSync(root).filter((f) => f.endsWith('.js'));
for (const file of files) run(file, file === 'Typewriter.js' ? { value: 'Hello' } : {});  // it reads a text value

// CountdownTimer
const countdown = (time, edits) => run('CountdownTimer.js', { time }, edits);
const secondsOnly = [['days_to_count = 253', 'days_to_count = 0'], ['hours_to_count = 17', 'hours_to_count = 0'],
    ['minutes_to_count = 4', 'minutes_to_count = 0'], ['seconds_to_count = 57', 'seconds_to_count = 90']];
const oneDay = [['days_to_count = 253', 'days_to_count = 1'], ['hours_to_count = 17', 'hours_to_count = 0'],
    ['minutes_to_count = 4', 'minutes_to_count = 0'], ['seconds_to_count = 57', 'seconds_to_count = 0']];
const minutesOnly = [['days_to_count = 253', 'days_to_count = 0'], ['hours_to_count = 17', 'hours_to_count = 0']];

assert.strictEqual(countdown(0), '253d 17:04:57.00');
assert.strictEqual(countdown(1), '253d 17:04:56.00');
assert.strictEqual(countdown(57.5), '253d 17:03:59.50');
assert.strictEqual(countdown(4 * 60 + 58), '253d 16:59:59.00');             // minutes borrow from hours
assert.strictEqual(countdown(1, oneDay), '0d 23:59:59.00');                 // hours borrow from days
assert.strictEqual(countdown(100 * 86400, oneDay), '0d 00:00:00.00');       // holds at zero
assert.strictEqual(countdown(86400 * 154, [['decimal_places = 2', 'decimal_places = 0']]), '099d 17:04:57');
assert.strictEqual(countdown(0, secondsOnly), '90.00');                     // largest unit entered is largest shown
assert.strictEqual(countdown(85.25, secondsOnly), '04.75');
assert.strictEqual(countdown(100, secondsOnly.concat([['allow_negative_times = false', 'allow_negative_times = true']])), '-10.00');
assert.strictEqual(countdown(0, minutesOnly.concat([['include_leading_zeroes = true', 'include_leading_zeroes = false']])), '4:57.00');
assert.strictEqual(countdown(3, [['offset_seconds = 0', 'offset_seconds = 5']]), '253d 17:04:57.00');
// each whole second displays as .00, never .99 of the second below
for (let s = 0; s <= 90; s++) assert.strictEqual(countdown(s, secondsOnly), (s > 80 ? '0' : '') + (90 - s) + '.00');

// NumberCounter
const counter = (time, edits) => run('NumberCounter.js', { time }, edits);
assert.strictEqual(counter(0), '0');
assert.strictEqual(counter(2), '12,500');
assert.strictEqual(counter(2, [['endValue = 12500', 'endValue = 1234567.891'], ['decimals = 0', 'decimals = 2'],
    ['prefix = ""', 'prefix = "$"']]), '$1,234,567.89');
assert.strictEqual(counter(2, [['endValue = 12500', 'endValue = -999']]), '-999');
assert.strictEqual(counter(2, [['endValue = 12500', 'endValue = -0.2']]), '0');
assert.strictEqual(counter(2, [['endValue = 12500', 'endValue = 1000'], ['separator = ","', 'separator = ""'],
    ['suffix = ""', 'suffix = "%"']]), '1000%');

// Typewriter
const type = (time) => run('Typewriter.js', { time, value: 'Hello' });
assert.strictEqual(type(-1), '|');
assert.strictEqual(type(0.1), 'He|');
assert.strictEqual(type(0.3), 'Hello|');   // finished: cursor on
assert.strictEqual(type(0.55), 'Hello');   // finished: cursor blinked off

// LoadExternal has no $ here, exactly as in the JavaScript engine
assert.strictEqual(run('LoadExternal.js'), 'MISSING');

console.log('ok: ' + files.length + ' expressions');
