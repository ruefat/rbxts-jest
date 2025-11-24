type TestFunction = () => void;

interface TestCase {
    name: string;
    fn: TestFunction;
}

const tests: TestCase[] = [];

export function test(name: string, fn: TestFunction) {
    tests.push({ name, fn });
}

export function runTests() {
    let passedTests = 0;
    for (const t of tests) {
        try {
            t.fn();
            print("PASS");
            passedTests++;
        }
        catch (err) {
            warn(err);
        }
    }

    print(`\n${passedTests}/${tests.size()} tests passed`)
}