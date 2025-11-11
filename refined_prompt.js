/**
 * Converts a string to camelCase format.
 * 
 * Splits the input string by hyphens or underscores, then joins the words
 * back together with the first word in lowercase and subsequent words capitalized.
 * 
 * @param {string} str - The input string to convert to camelCase
 * @returns {string} The converted camelCase string
 * @throws {Error} If the input is not a non-null string
 * 
 * @example
 * // returns "helloWorld"
 * toCamelCase("hello-world");
 * 
 * @example
 * // returns "thisIsATest"
 * toCamelCase("this_is_a_test");
 */

/**
 * Converts a string to dot.case format.
 * 
 * Handles multiple string formats including camelCase, PascalCase, snake_case,
 * kebab-case, and dot.case. Normalizes all separators to dots and converts
 * the entire string to lowercase.
 * 
 * @param {string} str - The input string to convert to dot.case
 * @returns {string} The converted dot.case string with words separated by dots
 * @throws {Error} If the input is not a non-null string
 * 
 * @example
 * // returns "hello.world"
 * toDotCase("Hello-world");
 * 
 * @example
 * // returns "hello.world"
 * toDotCase("helloWorld");
 * 
 * @example
 * // returns "this.is.a.test"
 * toDotCase("This_is.ATest");
 */
function toCamelCase(str) {
    if (typeof str !== 'string' || str === null || str === undefined) {
        throw new Error('Input must be a non-null string');
    }

    return str
        .split(/[-_]/) // Split by hyphen or underscore
        .map((word, index) => {
            if (index === 0) {
                return word.toLowerCase(); // First word in lowercase
            }
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(); // Capitalize subsequent words
        })
        .join('');
}

// Example usage:
function toDotCase(str) {
    if (typeof str !== 'string' || str === null || str === undefined) {
        throw new Error('Input must be a non-null string');
    }

    return str
        .trim()
        // Split camelCase and PascalCase boundaries
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        // Normalize common separators to single space
        .replace(/[\s_\-\.]+/g, ' ')
        .toLowerCase()
        .split(' ')
        .filter(Boolean)
        .join('.');
}

// Example usage:
console.log(toDotCase("Hello-world"));     // "hello.world"
console.log(toDotCase("helloWorld"));      // "hello.world"
console.log(toDotCase("This_is.ATest"));   // "this.is.a.test"

function toKebabCase(str) {
    // Handle null, undefined, and non-string values
    if (str === null || str === undefined || typeof str !== 'string') {
        return '';
    }

    return str
        .trim()
        // Split camelCase and PascalCase boundaries
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
        // Normalize common separators to single hyphen
        .replace(/[\s_\.]+/g, '-')
        .toLowerCase()
        .split('-')
        .filter(Boolean)
        .join('-');
}

// Example usage:
console.log(toKebabCase("Hello-world"));     // "hello-world"
console.log(toKebabCase("helloWorld"));      // "hello-world"
console.log(toKebabCase("This_is.ATest"));   // "this-is-a-test"
console.log(toKebabCase(null));              // ""
console.log(toKebabCase(undefined));         // ""
