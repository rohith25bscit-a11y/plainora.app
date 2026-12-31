import http from 'node:http';

const PORT = Number(process.env.PORT || 8787);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const MAX_BODY_BYTES = 100 * 1024; // 100 KB

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    let bytes = 0;

    req.on('data', (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      body += chunk.toString('utf8');
    });

    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.method === 'GET' && req.url === '/api/health') {
    sendJson(res, 200, {
      ok: true,
      mode: process.env.AI_API_KEY ? 'ai-configured' : 'demo-fallback',
    });
    return;
  }

  if (req.method === 'POST' && req.url === '/api/simplify') {
    try {
      const body = await readJsonBody(req);
      const text = typeof body.text === 'string' ? body.text.trim() : '';

      if (text.length < 20 || text.length > 5000) {
        sendJson(res, 400, {
          error: 'Notice text must be between 20 and 5,000 characters.',
        });
        return;
      }

      if (!process.env.AI_API_KEY) {
        sendJson(res, 503, {
          error: 'AI backend key is not configured. Use frontend demo fallback mode.',
        });
        return;
      }

      // Placeholder for server-side AI provider call using process.env.AI_API_KEY
      // Keys remain strictly on the server and are never sent to the browser.
      sendJson(res, 200, {
        summary: text.split(/(?<=[.!?])\s+/)[0] || text,
        simplifiedText: text,
        source: 'ai-backend',
      });
    } catch (err) {
      if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
        sendJson(res, 413, { error: 'Request payload is too large.' });
        return;
      }
      if (err instanceof Error && err.message === 'INVALID_JSON') {
        sendJson(res, 400, { error: 'Invalid JSON payload.' });
        return;
      }
      sendJson(res, 500, { error: 'Internal server error.' });
    }
    return;
  }

  if (req.method === 'POST' && req.url === '/api/feedback') {
    try {
      const body = await readJsonBody(req);
      const rating = Number(body.rating);
      const message = typeof body.message === 'string' ? body.message.trim() : '';

      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        sendJson(res, 400, { error: 'Rating must be an integer between 1 and 5.' });
        return;
      }
      if (message.length < 10 || message.length > 2000) {
        sendJson(res, 400, { error: 'Message must be between 10 and 2,000 characters.' });
        return;
      }

      sendJson(res, 201, {
        ok: true,
        id: `fb-${Date.now()}`,
        receivedAt: new Date().toISOString(),
      });
    } catch (err) {
      if (err instanceof Error && err.message === 'INVALID_JSON') {
        sendJson(res, 400, { error: 'Invalid JSON payload.' });
        return;
      }
      sendJson(res, 500, { error: 'Internal server error.' });
    }
    return;
  }

  sendJson(res, 404, { error: 'Endpoint not found.' });
});

server.listen(PORT, () => {
  console.log(`Plainora optional backend listening on http://localhost:${PORT}`);
});
