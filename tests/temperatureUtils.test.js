import { describe, it, expect } from 'vitest';

import {
    celsiusToFahrenheit,
    fahrenheitToCelsius
} from '../src/conversion/temperatureUtils.js';

// Unit tests for Celsius to Fahrenheit conversion.
describe('celsiusToFahrenheit', () => {

    it('converts the freezing point of water', () => {
        expect(celsiusToFahrenheit(0)).toBe(32);
    });

    it('converts the boiling point of water', () => {
        expect(celsiusToFahrenheit(100)).toBe(212);
    });

    it('converts negative temperatures', () => {
        expect(celsiusToFahrenheit(-40)).toBe(-40);
    });

    it('converts decimal temperatures', () => {
        expect(celsiusToFahrenheit(36.5))
            .toBeCloseTo(97.7);
    });

    it('returns NaN for NaN input', () => {
        expect(celsiusToFahrenheit(NaN)).toBeNaN();
    });
});

// Unit tests for Fahrenheit to Celsius conversion.
describe('fahrenheitToCelsius', () => {

    it('converts the freezing point of water', () => {
        expect(fahrenheitToCelsius(32)).toBe(0);
    });

    it('converts the boiling point of water', () => {
        expect(fahrenheitToCelsius(212)).toBe(100);
    });

    it('converts negative temperatures', () => {
        expect(fahrenheitToCelsius(-40)).toBe(-40);
    });

    it('converts decimal temperatures', () => {
        expect(fahrenheitToCelsius(97.7))
            .toBeCloseTo(36.5);
    });

    it('returns NaN for NaN input', () => {
        expect(fahrenheitToCelsius(NaN)).toBeNaN();
    });
});