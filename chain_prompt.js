/**
 * Convert a string to kebab-case.
 * - Returns '' for null/undefined.
 * - Returns an error message string for non-string inputs.
 */
function toKebabCase(input) {
    if (input === null || input === undefined) return '';
    if (typeof input !== 'string') return `Invalid input: expected a string but received ${typeof input}`;

    return input
        .trim()
        // separate camelCase boundaries: "fooBar" -> "foo-Bar"
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        // replace spaces and underscores with hyphens
        .replace(/[\s_]+/g, '-')
        // remove any chars that are not alphanumeric or hyphen
        .replace(/[^a-zA-Z0-9-]+/g, '')
        // collapse multiple hyphens
        .replace(/-+/g, '-')
        .toLowerCase();
}

module.exports = toKebabCase;