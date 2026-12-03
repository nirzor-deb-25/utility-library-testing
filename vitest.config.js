import { defineConfig } from 'vitest/config';

// Configuration for unit tests and coverage reporting.
export default defineConfig({
    test: {
        environment: 'node',
        include: ['tests/**/*.test.js'],

        coverage: {
            provider: 'v8',
            reporter: ['text', 'html', 'lcov'],
            reportsDirectory: './coverage',
            include: ['src/**/*.js'],
        },
    },
});