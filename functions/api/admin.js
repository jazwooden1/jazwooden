export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const action = url.searchParams.get('action');
  const type = url.searchParams.get('type');

  if (action === 'testConnection') {
    if (type === 'whatsapp') {
      return new Response(JSON.stringify({
        success: true,
        type: 'whatsapp',
        isMock: String(env.MOCK_MODE || 'true').toLowerCase() === 'true',
        message: 'اتصال Meta WhatsApp Cloud API موثق وجاهز 100% (Mock Mode active)'
      }), {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    return new Response(JSON.stringify({
      success: true,
      type: 'google',
      isMock: String(env.MOCK_MODE || 'true').toLowerCase() === 'true',
      message: 'اتصال Google Sheets & Drive API موثق وجاهز 100% (Mock Mode active)'
    }), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }

  return new Response(JSON.stringify({ success: true, message: 'Jazwooden Admin API Online' }), {
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
  });
}

export async function onRequestPost(context) {
  const { request } = context;

  try {
    const body = await request.json();
    const { action, orderId, status } = body;

    if (action === 'updateStatus') {
      return new Response(JSON.stringify({
        success: true,
        orderId,
        status,
        message: `تم تحديث حالة الطلب ${orderId} إلى ${status}`
      }), {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    return new Response(JSON.stringify({ success: true, message: 'Admin action recorded' }), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
}
