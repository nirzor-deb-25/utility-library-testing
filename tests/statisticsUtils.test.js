import { describe, it, expect } from 'vitest';

import {
    average,
    min,
    max,
    sum
} from '../src/math/statisticsUtils.js';


// ==================================================
// Shared sensor measurement datasets.
//
// Each row contains:
// Description, input, average, minimum, maximum, sum
// ==================================================

const datasets = [
    [
        'normal sensor readings',
        [18, 20, 24, 28],
        22.5, 18, 28, 90
    ],
    [
        'negative sensor readings',
        [-20, -10, -5],
        -11.666666666666666, -20, -5, -35
    ],
    [
        'decimal measurements',
        [20.5, 22.75, 24.25],
        22.5, 20.5, 24.25, 67.5
    ],
    [
        'a single measurement',
        [25],
        25, 25, 25, 25
    ],
    [
        'duplicate measurements',
        [25, 25, 25],
        25, 25, 25, 75
    ],
    [
        'zero measurements',
        [0, 0, 0],
        0, 0, 0, 0
    ],
    [
        'mixed positive and negative readings',
        [-10, 0, 10],
        0, -10, 10, 0
    ],
    [
        'unsorted measurements',
        [30, 10, 20],
        20, 10, 30, 60
    ],
    [
        'floating-point measurements',
        [0.1, 0.2],
        0.15, 0.1, 0.2, 0.3
    ]
];


// ==================================================
// Function 5: average()
// Calculates the mean of sensor measurements.
// ==================================================

describe('average', () => {

    it.each(datasets)(
        'calculates the average of %s',
        (description, input, expectedAverage) => {

            expect(average(input))
                .toBeCloseTo(expectedAverage, 10);

        }
    );

    // Application requirement: no readings means
    // no meaningful average is available.

    it('returns NaN for an empty array', () => {
        expect(average([])).toBeNaN();
    });

});


// ==================================================
// Function 6: min()
// Identifies the lowest sensor measurement.
// ==================================================

describe('min', () => {

    it.each(datasets)(
        'finds the minimum of %s',
        (description, input, expectedAverage,
         expectedMin) => {

            expect(min(input)).toBe(expectedMin);

        }
    );

    // Application contract follows Math.min()
    // behavior when no values are supplied.

    it('returns Infinity for an empty array', () => {
        expect(min([])).toBe(Infinity);
    });

});


// ==================================================
// Function 7: max()
// Identifies the highest sensor measurement.
// ==================================================

describe('max', () => {

    it.each(datasets)(
        'finds the maximum of %s',
        (description, input, expectedAverage,
         expectedMin, expectedMax) => {

            expect(max(input)).toBe(expectedMax);

        }
    );

    // Application contract follows Math.max()
    // behavior when no values are supplied.

    it('returns negative Infinity for an empty array',
        () => {
            expect(max([])).toBe(-Infinity);
        }
    );

});


// ==================================================
// Function 8: sum()
// Calculates the total of collected measurements.
// ==================================================

describe('sum', () => {

    it.each(datasets)(
        'calculates the sum of %s',
        (description, input, expectedAverage,
         expectedMin, expectedMax, expectedSum) => {

            expect(sum(input))
                .toBeCloseTo(expectedSum, 10);

        }
    );

    // The total of an empty collection is defined
    // as zero for the monitoring application.

    it('returns zero for an empty array', () => {
        expect(sum([])).toBe(0);
    });

});