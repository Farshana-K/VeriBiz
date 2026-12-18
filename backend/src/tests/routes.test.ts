import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { uploadDocument } from '@/presentation/middlewares/uploadDocument';
import { errorHandler } from '@/presentation/middlewares/errorHandler';
import { ApiRoutes } from '@/shared/constants/ApiRoutes';
import { once } from 'node:events';

test('multipart middleware parses business fields and PDF and rejects invalid files', async () => {
    const app = express();
    app.post(ApiRoutes.APPLICATION.SUBMIT, uploadDocument, (req, res) => {
        res.json({ name: req.body.businessName, file: req.file?.originalname });
    });
    app.use(errorHandler);
    const server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    try {
        const address = server.address();
        assert.ok(address && typeof address !== 'string');
        const url = `http://127.0.0.1:${address.port}${ApiRoutes.APPLICATION.SUBMIT}`;
        const form = new FormData();
        form.append('businessName', 'Example');
        form.append('document', new Blob(['%PDF-1.4'], { type: 'application/pdf' }), 'test.pdf');
        const response = await fetch(url, { method: 'POST', body: form });
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), { name: 'Example', file: 'test.pdf' });
        const invalid = new FormData();
        invalid.append('document', new Blob(['invalid'], { type: 'application/pdf' }), 'bad.pdf');
        assert.equal((await fetch(url, { method: 'POST', body: invalid })).status, 400);
    } finally { server.close(); }
});
