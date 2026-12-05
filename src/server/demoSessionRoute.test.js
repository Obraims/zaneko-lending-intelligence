import assert from 'node:assert/strict';
import { once } from 'node:events';
import express from 'express';
import test from 'node:test';
import { assertDemoSaccoIsolation, createDemoSessionRouter, DemoSessionUnavailableError, } from './demoSessionRoute';
async function requestDemoToken(createToken) {
    const app = express();
    app.use('/api', createDemoSessionRouter(createToken));
    const server = app.listen(0);
    await once(server, 'listening');
    const address = server.address();
    if (!address || typeof address === 'string')
        throw new Error('Test server did not bind a TCP port.');
    try {
        return await fetch(`http://127.0.0.1:${address.port}/api/demo-session`, { method: 'POST' });
    }
    finally {
        server.close();
        await once(server, 'close');
    }
}
test('demo token route returns a server-issued Firebase custom token', async () => {
    const response = await requestDemoToken(async () => 'firebase-custom-token');
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { customToken: 'firebase-custom-token' });
});
test('demo token route reports when demo access is not enabled', async () => {
    const response = await requestDemoToken(async () => {
        throw new DemoSessionUnavailableError('Sandbox demo access is not enabled.', 404);
    });
    assert.equal(response.status, 404);
    assert.deepEqual(await response.json(), { error: 'Sandbox demo access is not enabled.' });
});
test('sandbox tenant must differ from the default tenant assigned to member signups', () => {
    assertDemoSaccoIsolation('reviewer-sandbox', 'zaneko-demo');
    assert.throws(() => assertDemoSaccoIsolation('zaneko-demo', 'zaneko-demo'), DemoSessionUnavailableError);
});
