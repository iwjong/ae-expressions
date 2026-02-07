// Load External
// Loads an external JavaScript file and evaluates it. Apply to any property that can use the result.
//
// Author: Mark Boszko
//
// Replace "~/Desktop/source.js" with the path to your file. Expressions do not have access to the
// project path, so the path is hard-coded (brittle when moving projects).
//

try {
    myPath = "~/Desktop/source.js";
    $.evalFile(myPath);
} catch(err) {
    "MISSING";
}
