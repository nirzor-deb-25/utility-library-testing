/**
 * Calculates the average of an array.
 * Returns NaN when the array is empty.
 *
 * @param {number[]} arr - Input numbers.
 * @returns {number} Average value.
 */
export function average(arr) {
  return sum(arr) / arr.length;
}

/**
 * Returns the minimum value.
 * Returns Infinity when the array is empty.
 *
 * @param {number[]} arr - Input numbers.
 * @returns {number} Minimum value.
 */
export function min(arr) {
  return Math.min(...arr);
}

/**
 * Returns the maximum value.
 * Returns -Infinity when the array is empty.
 *
 * @param {number[]} arr - Input numbers.
 * @returns {number} Maximum value.
 */
export function max(arr) {
  return Math.max(...arr);
}

/**
 * Calculates the sum of all values.
 * Returns zero when the array is empty.
 *
 * @param {number[]} arr - Input numbers.
 * @returns {number} Sum of values.
 */
export function sum(arr) {
  return arr.reduce((total, value) => total + value, 0);
}