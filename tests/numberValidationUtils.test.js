import { describe, it, expect } from 'vitest';

import {
    isFiniteNumber,
    inRange
} from '../src/validation/numberValidationUtils.js';

// ==================================================
// Function 3: isFiniteNumber()
// Validates incoming numerical sensor measurements.
// ==================================================

describe('isFiniteNumber', () => {

    // Positive test cases

    it('accepts a positive number', () => {
        expect(isFiniteNumber(25)).toBe(true);
    });

    it('accepts a negative number', () => {
        expect(isFiniteNumber(-15)).toBe(true);
    });

    it('accepts zero', () => {
        expect(isFiniteNumber(0)).toBe(true);
    });

    it('accepts a decimal number', () => {
        expect(isFiniteNumber(23.75)).toBe(true);
    });

    // Invalid numerical values

    it('rejects NaN', () => {
        expect(isFiniteNumber(NaN)).toBe(false);
    });

    it('rejects positive infinity', () => {
        expect(isFiniteNumber(Infinity)).toBe(false);
    });

    it('rejects negative infinity', () => {
        expect(isFiniteNumber(-Infinity)).toBe(false);
    });

    // Invalid data types

    it('rejects a numerical string', () => {
        expect(isFiniteNumber('25')).toBe(false);
    });

    it('rejects null', () => {
        expect(isFiniteNumber(null)).toBe(false);
    });

    it('rejects undefined', () => {
        expect(isFiniteNumber(undefined)).toBe(false);
    });

    it('rejects boolean values', () => {
        expect(isFiniteNumber(true)).toBe(false);
        expect(isFiniteNumber(false)).toBe(false);
    });

    it('rejects objects and arrays', () => {
        expect(isFiniteNumber({})).toBe(false);
        expect(isFiniteNumber([])).toBe(false);
    });

    // Extreme numerical value

    it('accepts the largest finite number', () => {
        expect(isFiniteNumber(Number.MAX_VALUE)).toBe(true);
    });

});


// ==================================================
// Function 4: inRange()
// Checks measurements against environmental limits.
// ==================================================

describe('inRange', () => {

    // Normal input

    it('accepts a value inside the range', () => {
        expect(inRange(25, 0, 100)).toBe(true);
    });

    // Boundary value analysis

    it('accepts the lower boundary', () => {
        expect(inRange(0, 0, 100)).toBe(true);
    });

    it('accepts the upper boundary', () => {
        expect(inRange(100, 0, 100)).toBe(true);
    });

    it('rejects a value below the range', () => {
        expect(inRange(-1, 0, 100)).toBe(false);
    });

    it('rejects a value above the range', () => {
        expect(inRange(101, 0, 100)).toBe(false);
    });

    // Different numerical ranges

    it('supports negative ranges', () => {
        expect(inRange(-15, -40, 0)).toBe(true);
    });

    it('supports decimal measurements', () => {
        expect(inRange(23.75, 20.5, 30.5)).toBe(true);
    });

    it('supports identical lower and upper limits', () => {
        expect(inRange(25, 25, 25)).toBe(true);
    });

    // Special numerical values

    it('rejects NaN', () => {
        expect(inRange(NaN, 0, 100)).toBe(false);
    });

    it('rejects infinity with finite limits', () => {
        expect(inRange(Infinity, 0, 100)).toBe(false);
        expect(inRange(-Infinity, 0, 100)).toBe(false);
    });

    it('rejects a value when the range is reversed', () => {
        expect(inRange(25, 100, 0)).toBe(false);
    });

});