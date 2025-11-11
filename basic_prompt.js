/**
 * Convert a string to camelCase.
 * Examples:
 *   toCamelCase("Hello world") -> "helloWorld"
 *   toCamelCase("  foo_bar-baz  ") -> "fooBarBaz"
 *
 * @param {string} input
 * @returns {string}
 */
function toCamelCase(input) {
    if (typeof input !== 'string') {
        throw new TypeError('toCamelCase: input must be a string');
    }

    const words = input
        .trim()
        .match(/[A-Za-z0-9]+/g) // split on non-alphanumeric characters
        || [];

    if (words.length === 0) return '';

    const first = words[0].toLowerCase();
    const rest = words
        .slice(1)
        .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join('');

    return first + rest;
}

module.exports = toCamelCase;

// Quick manual tests (uncomment to run):
// console.log(toCamelCase("Hello world")); // "helloWorld"
// console.log(toCamelCase(" convert THIS-string_to camel CASE ")); // "convertThisStringToCamelCase"