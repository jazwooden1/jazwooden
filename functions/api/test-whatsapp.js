export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const toRaw = (body.to || '').toString();
    const message = (body.message || '').toString() || 'اختبار خدمة WhatsApp من jazwooden';

    if (!toRaw) {
      return new Response(JSON.stringify({ success: false, error: 'Missing recipient phone number (to)' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const to = toRaw.replace(/[^0-9]/g, '');

    const whatsappToken = context.env.WHATSAPP_TOKEN || '';
    const whatsappPhoneId = context.env.WHATSAPP_PHONE_ID || '';

    if (!whatsappToken || !whatsappPhoneId) {
      return new Response(JSON.stringify({ success: false, error: 'WhatsApp not configured', message: 'Set WHATSAPP_TOKEN and WHATSAPP_PHONE_ID in Cloudflare Environment Variables' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    const res = await fetch(`https://graph.facebook.com/v17.0/${whatsappPhoneId}/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${whatsappToken}`
      },
      body: JSON.stringify({ messaging_product: 'whatsapp', to: to, type: 'text', text: { body: message } })
    });

    const text = await res.text();
    let data = {};
    try { data = JSON.parse(text); } catch(e) { data = { raw: text }; }

    if (!res.ok) {
      return new Response(JSON.stringify({ success: false, message: 'WhatsApp API error', detail: data }), { status: 502, headers: { 'Content-Type': 'application/json' } });
    }

    return new Response(JSON.stringify({ success: true, message: 'Test message sent', response: data }), { status: 200, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } });

  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } });
}
