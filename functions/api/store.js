/**
 * Cloudflare Pages Serverless Function - Central Data Sync Endpoint
 * /api/store
 * 
 * Synchronizes store database state (products, categories, content, settings, reviews, coupons, etc.)
 * across all devices online via Cloudflare Pages KV namespace (JAZ_KV) or global storage fallback.
 */

// Memory fallback cache for local dev / single instance
let globalMemoryStore = null;

export async function onRequestGet(context) {
  try {
    let data = null;

    // 1. Try Cloudflare Pages KV binding
    if (context.env && context.env.JAZ_KV) {
      const raw = await context.env.JAZ_KV.get('jaz_store_db');
      if (raw) {
        try { data = JSON.parse(raw); } catch (e) {}
      }
    }

    // 2. Fallback to global memory if KV is not bound yet
    if (!data && globalMemoryStore) {
      data = globalMemoryStore;
    }

    return new Response(JSON.stringify({
      success: true,
      synced: !!data,
      data: data || null,
      timestamp: new Date().toISOString()
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-cache'
      }
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
}

export async function onRequestPost(context) {
  try {
    const payload = await context.request.json();
    if (!payload || !payload.db) {
      return new Response(JSON.stringify({ success: false, error: 'Missing database payload' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const dbState = payload.db;
    dbState._updated_at = new Date().toISOString();

    // 1. Save to Cloudflare Pages KV binding if available
    if (context.env && context.env.JAZ_KV) {
      await context.env.JAZ_KV.put('jaz_store_db', JSON.stringify(dbState));
    }

    // 2. Save to global memory cache
    globalMemoryStore = dbState;

    return new Response(JSON.stringify({
      success: true,
      message: 'Store state updated and synchronized across all devices successfully.',
      timestamp: dbState._updated_at
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}
