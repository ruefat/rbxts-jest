type TestFunction = () => void;

interface TestCase {
    name: string;
    fn: TestFunction;
}

const tests: TestCase[] = [];
const registeredTests = new WeakSet<TestFunction>();

export function test(name: string, fn: TestFunction) {
    if (registeredTests.has(fn)) return;
    registeredTests.add(fn);

    tests.push({ name, fn });
}

function round(value: number, decimals: number) {
    const factor = 10 ** decimals;
    return math.floor(value * factor + 0.5) / factor;
}

export function runTests() {
    let passedTests = 0;
    const cases = [...tests];


    for (const t of cases) {
        try {
            const start = os.clock();
            t.fn();
            const duration = os.clock() - start;
            print("PASS");
            print(`Ran "${t.name}" in ${round(duration * 1000, 7)} ms`);
            passedTests++;
        }
        catch (err) {
            warn(`"${t.name}" failed: ${err}`);
        }
    }

    print(`\n${passedTests}/${cases.size()} tests passed`);
}
