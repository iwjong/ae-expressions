// Full Function Countdown Script
// Written by Jason Vore - codered10@hotmail.com
// 2008-07-25
// https://forums.creativecow.net/readpost/227/10757
//
// Edited by Nathaniel Schweinberg - nathaniel@ftcmedia.com
// 2010-04-28
// https://forums.creativecow.net/readpost/227/15504
//
// Modified for hours and days; coding style updates by Mark Boszko
// v1.5, 2017-06-12
// - local variables use underscore_names to contrast with
//   After Effects expression camelCaseAttributes
//
// v2.0
// - days and hours really count down (they used to be a fixed label)
// - negative times display correctly
// - include_minutes is gone: the largest unit you enter is the largest shown

//
// USAGE:
// Attach as an expression for the source text for a Text Layer.
//


//////////
//
// Edit these attributes to adjust the timer for your use
//

// How many days, hours, minutes, and seconds you want to count down?
// The largest unit you set above zero is the largest unit displayed,
// e.g. with only seconds_to_count = 90 the display is "90.00", not "01:30.00".
// Don't write leading zeroes here: JavaScript reads 010 as octal, which is 8.
days_to_count = 253;
hours_to_count = 17;
minutes_to_count = 4;
seconds_to_count = 57;

// Number of seconds to hold the countdown timer at full
// before it starts counting down
offset_seconds = 0;

// true to include leading zeroes in front of the largest displayed unit,
// to keep text in same location. Days keep the number of digits entered
// for days_to_count (e.g. 253 counts down through 099 and 001).
// Smaller units always have two digits.
include_leading_zeroes = true;

// Integer of decimal places to include, counting fractional seconds
// If 0, only whole seconds will be displayed
decimal_places = 2;

// allow_negative_times
// true to allow the countdown to run past 0,
// false to hold the timer at 0 seconds.
allow_negative_times = false;


//////////
//
// Time code calculations
//

function pad(number, digits)
{
    var padded = "" + number;
    while (padded.length < digits) padded = "0" + padded;
    return padded;
}

total_seconds = ((days_to_count * 24 + hours_to_count) * 60 + minutes_to_count) * 60 + seconds_to_count;

// largest unit to display: 3 = days, 2 = hours, 1 = minutes, 0 = seconds
top_unit = days_to_count > 0 ? 3 : hours_to_count > 0 ? 2 : minutes_to_count > 0 ? 1 : 0;

// Counts down from the layer in-point, holding at full for offset_seconds
seconds_remaining = Math.min(total_seconds - (time - inPoint - offset_seconds), total_seconds);
if (!allow_negative_times) seconds_remaining = Math.max(seconds_remaining, 0);

// Work in whole decimal units (e.g. hundredths) so float error can't drop
// a digit; the tiny nudge keeps 55.99999999 from displaying as 55.99
decimal_multiple = Math.pow(10, decimal_places);
units_remaining = Math.floor(Math.abs(seconds_remaining) * decimal_multiple + 0.0001);

whole_seconds = Math.floor(units_remaining / decimal_multiple);
fraction = units_remaining % decimal_multiple;

// A unit that isn't displayed stays folded into the next one down
days = top_unit >= 3 ? Math.floor(whole_seconds / 86400) : 0;
whole_seconds -= days * 86400;
hours = top_unit >= 2 ? Math.floor(whole_seconds / 3600) : 0;
whole_seconds -= hours * 3600;
minutes = top_unit >= 1 ? Math.floor(whole_seconds / 60) : 0;
whole_seconds -= minutes * 60;


//////////
//
// Build the final display string, e.g. "253d 17:04:57.00"
//

top_digits = include_leading_zeroes ? 2 : 1;

display = (seconds_remaining < 0 && units_remaining > 0) ? "-" : "";
if (top_unit >= 3) display += pad(days, include_leading_zeroes ? ("" + days_to_count).length : 1) + "d ";
if (top_unit >= 2) display += pad(hours, top_unit == 2 ? top_digits : 2) + ":";
if (top_unit >= 1) display += pad(minutes, top_unit == 1 ? top_digits : 2) + ":";
display += pad(whole_seconds, top_unit == 0 ? top_digits : 2);
if (decimal_places > 0) display += "." + pad(fraction, decimal_places);

display
