// Load External
// Loads an external JavaScript file and evaluates it. Apply to any property that can use the result.
//
// Author: Mark Boszko
//
// Legacy ExtendScript engine only (File > Project Settings > Expressions). $.evalFile does not
// exist in the JavaScript engine, which is the default for new projects, so there this always
// ends up in the catch below. With the JavaScript engine, import the .jsx file into the project
// and read it instead with:
//     footage("source.jsx").sourceData
//
// Replace "~/Desktop/source.js" with the path to your file. Expressions do not have access to the
// project path, so the path is hard-coded (brittle when moving projects).
//
// On failure the result is the text "MISSING", which shows on Source Text and is an expression
// error on any other property.

try {
    myPath = "~/Desktop/source.js";
    $.evalFile(myPath);
} catch(err) {
    "MISSING";
}
