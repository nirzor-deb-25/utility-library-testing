import { describe, it, expect } from 'vitest';

import {
    clamp,
    between
} from '../src/logic/rangeUtils.js';


// ==================================================
// Shared range and threshold test datasets.
//
// Each row contains:
// Description, value, minimum, maximum,
// expected clamp result, expected between result.
//
// The tests assume that min <= max.
// ==================================================

const datasets = [

    ['normal value inside the range',
        50, 0, 100, 50, true],

    ['value below the minimum',
        -10, 0, 100, 0, false],

    ['value above the maximum',
        120, 0, 100, 100, false],

    ['exact lower boundary',
        0, 0, 100, 0, true],

    ['exact upper boundary',
        100, 0, 100, 100, true],

    ['value inside a negative range',
        -15, -40, 0, -15, true],

    ['value below a negative range',
        -50, -40, 0, -40, false],

    ['value above a negative range',
        10, -40, 0, 0, false],

    ['decimal measurement',
        23.75, 20.5, 30.5, 23.75, true],

    ['decimal lower boundary',
        20.5, 20.5, 30.5, 20.5, true],

    ['mixed positive and negative range',
        0, -10, 10, 0, true],

    ['identical lower and upper boundaries',
        25, 25, 25, 25, true],

    ['value below identical boundaries',
        20, 25, 25, 25, false],

    ['positive infinity',
        Infinity, 0, 100, 100, false],

    ['negative infinity',
        -Infinity, 0, 100, 0, false],

    ['NaN input',
        NaN, 0, 100, NaN, false]

];


// ==================================================
// Function 9: clamp()
//
// Restricts numerical values to the configured limits.
// Useful for bounded dashboard and control outputs.
// ==================================================

describe('clamp', () => {

    it.each(datasets)(
        'handles %s',
        (
            description,
            value,
            min,
            max,
            expectedClamp
        ) => {

            const result = clamp(value, min, max);

            if (Number.isNaN(expectedClamp)) {
                expect(result).toBeNaN();
            } else {
                expect(result).toBe(expectedClamp);
            }

        }
    );

});


// ==================================================
// Function 10: between()
//
// Checks whether a sensor measurement is within
// the configured inclusive environmental limits.
// ==================================================

describe('between', () => {

    it.each(datasets)(
        'handles %s',
        (
            description,
            value,
            min,
            max,
            expectedClamp,
            expectedBetween
        ) => {

            expect(between(value, min, max))
                .toBe(expectedBetween);

        }
    );

});