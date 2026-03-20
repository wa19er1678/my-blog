const http = require('http');

const tests = [
    {
        name: 'GET /api - корневой маршрут API',
        path: '/api',
        method: 'GET',
        expectStatus: 200
    },
    {
        name: 'GET /api/posts - список постов',
        path: '/api/posts',
        method: 'GET',
        expectStatus: 200
    },
    {
        name: 'POST /api/auth/register - регистрация',
        path: '/api/auth/register',
        method: 'POST',
        body: JSON.stringify({ username: 'testapi', email: 'testapi@test.com', password: '123456' }),
        expectStatus: 201
    },
    {
        name: 'POST /api/auth/login - вход',
        path: '/api/auth/login',
        method: 'POST',
        body: JSON.stringify({ email: 'testapi@test.com', password: '123456' }),
        expectStatus: 200
    }
];

let passed = 0;
let failed = 0;

function runTest(test, callback) {
    const options = {
        hostname: 'localhost',
        port: 3001,
        path: test.path,
        method: test.method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    const req = http.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => {
            if (res.statusCode === test.expectStatus) {
                console.log(`✅ PASS: ${test.name} [${res.statusCode}]`);
                passed++;
            } else {
                console.log(`❌ FAIL: ${test.name} [Expected: ${test.expectStatus}, Got: ${res.statusCode}]`);
                failed++;
            }
            callback();
        });
    });

    req.on('error', (e) => {
        console.log(`❌ ERROR: ${test.name} [${e.message}]`);
        failed++;
        callback();
    });

    if (test.body) {
        req.write(test.body);
    }
    req.end();
}

function runTests(index = 0) {
    if (index >= tests.length) {
        console.log('\n===========================================');
        console.log(`Результаты: ${passed} passed, ${failed} failed`);
        console.log('===========================================');
        process.exit(failed > 0 ? 1 : 0);
        return;
    }
    runTest(tests[index], () => runTests(index + 1));
}

console.log('===========================================');
console.log('   ЗАПУСК ТЕСТОВ API');
console.log('===========================================\n');
runTests();
