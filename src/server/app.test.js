import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { once } from 'node:events';
import express from 'express';
import test from 'node:test';
import { configureApp } from './app';
test('Vercel server entry loads under native Node TypeScript handling', () => {
    const result = spawnSync(process.execPath, ['--experimental-strip-types', '--input-type=module', '-e', "await import('./server.js')"], { cwd: process.cwd(), encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
});
test('Express app registers a clear disabled response for the demo-session API', async () => {
    const previousMode = process.env.DEMO_MODE_ENABLED;
    process.env.DEMO_MODE_ENABLED = 'false';
    const app = configureApp(express());
    const server = app.listen(0);
    await once(server, 'listening');
    const address = server.address();
    if (!address || typeof address === 'string')
        throw new Error('Test server did not bind a TCP port.');
    try {
        const response = await fetch(`http://127.0.0.1:${address.port}/api/demo-session`, {
            method: 'POST',
        });
        assert.equal(response.status, 404);
        assert.deepEqual(await response.json(), {
            error: 'Sandbox demo access is not enabled.',
        });
    }
    finally {
        server.close();
        await once(server, 'close');
        if (previousMode === undefined)
            delete process.env.DEMO_MODE_ENABLED;
        else
            process.env.DEMO_MODE_ENABLED = previousMode;
    }
});
