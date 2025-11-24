export function expect<T>(value: T) {
    return {
        toBe(other: T) {
            if (value !== other) {
                throw `Expected ${value} to be ${other}`;
            }
        },

        toBeDefined() {
            if (value === undefined) {
                throw `Expected ${value} to be defined`;
            }
        },

        toBeTruthy() {
            if (!value) {
                throw `Expected ${value} to be truthy`;
            }
        },
    }
}