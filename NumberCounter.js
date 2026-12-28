// Number Counter
// Counts from startValue to endValue and formats the number with thousands separators,
// e.g. "12,500" or "$1,234.50".
// Apply to: Source Text.
//
// The count starts at the layer in-point and takes `duration` seconds.
// To drive it with keyframes instead, replace the `n = ...` line with a slider, e.g.
//     n = effect("Slider Control")("Slider");
//
// decimals: digits after the decimal point; separator: thousands separator ("" for none)
// prefix / suffix: text before and after the number, e.g. "$" or "%"

startValue = 0;
endValue = 12500;
duration = 2;
decimals = 0;
separator = ",";
prefix = "";
suffix = "";

n = ease(time, inPoint, inPoint + duration, startValue, endValue);

rounded = Math.abs(n).toFixed(decimals);
parts = rounded.split(".");
whole = parts[0];
grouped = "";
while (whole.length > 3) {
    grouped = separator + whole.substr(whole.length - 3) + grouped;
    whole = whole.substr(0, whole.length - 3);
}

// no minus sign on a value that rounds to zero
(n < 0 && parseFloat(rounded) != 0 ? "-" : "") + prefix + whole + grouped + (decimals > 0 ? "." + parts[1] : "") + suffix
