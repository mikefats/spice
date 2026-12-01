import { getStore } from '@netlify/blobs';

export default async (req) => {
  try {
    const url = new URL(req.url);
    const code = (url.searchParams.get('code') || '').trim().toUpperCase();

    if (!/^[A-Z0-9]{5}$/.test(code)) {
      return new Response(
        JSON.stringify({ error: 'Invalid 5-character rack code.' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    const store = getStore('spice-racks');

    if (req.method === 'GET') {
      const record = await store.get(code, { type: 'json' });
      if (!record) {
        return new Response(JSON.stringify({ error: 'Rack not found' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      return Response.json(record);
    }

    if (req.method === 'POST') {
      const body = await req.json();
      await store.setJSON(code, {
        ...body,
        rackCode: code,
        updatedAt: Date.now()
      });
      return Response.json({ ok: true, rackCode: code });
    }

    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Server error handling spice rack', details: err.message }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
};
