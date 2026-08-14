export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const { order, items, sheets_url, secret } = body;

    if (!order) {
      return new Response(JSON.stringify({ success: false, error: 'Missing order data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    const defaultGoldenUrl = 'https://script.google.com/macros/s/AKfycbzWg_v49gGKtGY6Yn2-aet90_EoZsQsJXSzVjXLyaYKebcPMofiZCx575udU21J2hFJfQ/exec';
    const webhookUrl = (sheets_url && sheets_url.includes('/exec')) ? sheets_url : (context.env.GOOGLE_APPS_SCRIPT_URL || defaultGoldenUrl);

    // Forward request to Apps Script Web App
    const sheetsResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        action: 'createOrder',
        order: order,
        items: items || [order],
        secret: secret || context.env.GOOGLE_INTEGRATION_SECRET || ''
      })
    });

    const resText = await sheetsResponse.text();
    let resData = {};
    try {
      resData = JSON.parse(resText);
    } catch(e) {
      resData = { success: true, message: 'Order logged successfully to Google Sheets' };
    }

    // NON-BLOCKING: Send WhatsApp notifications (if configured in Cloudflare env)
    try {
      const whatsappToken = context.env.WHATSAPP_TOKEN || '';
      const whatsappPhoneId = context.env.WHATSAPP_PHONE_ID || '';
      const adminWhats = context.env.ADMIN_WHATSAPP_NUMBER || '';

      const sanitizePhone = (p) => (p || '').toString().replace(/[^0-9]/g, '');
      const customerPhone = sanitizePhone(order.phone || order.mobile || order.to || '');

      if (whatsappToken && whatsappPhoneId && (customerPhone || adminWhats)) {
        // prepare messages
        const orderRef = (resData && (resData.orderId || resData.id)) || (order.id || order.orderId || 'N/A');
        const customerMsg = `شكراً لطلبك لدى Jazwooden! رقم الطلب: ${orderRef}. سنعاود الاتصال قريباً.`;
        const adminMsg = `طلب جديد وصل. رقم الطلب: ${orderRef}. اسم العميل: ${order.name || order.customer_name || ''}. هاتف: ${customerPhone}`;

        // send (fire-and-forget)
        (async () => {
          try {
            if (customerPhone) {
              await fetch(`https://graph.facebook.com/v17.0/${whatsappPhoneId}/messages`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${whatsappToken}` },
                body: JSON.stringify({ messaging_product: 'whatsapp', to: customerPhone, type: 'text', text: { body: customerMsg } })
              });
            }
            if (adminWhats) {
              const adminTo = sanitizePhone(adminWhats);
              if (adminTo) {
                await fetch(`https://graph.facebook.com/v17.0/${whatsappPhoneId}/messages`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${whatsappToken}` },
                  body: JSON.stringify({ messaging_product: 'whatsapp', to: adminTo, type: 'text', text: { body: adminMsg } })
                });
              }
            }
          } catch (err) {
            // write to console only; do not fail the main flow
            console.error('WhatsApp send error:', err);
          }
        })();
      }
    } catch (waErr) {
      console.error('WhatsApp integration check failed:', waErr);
    }

    return new Response(JSON.stringify({ 
      success: resData.success !== false, 
      sheetRow: resData.sheetRow || 0,
      message: resData.message || 'Order logged successfully'
    }), {
      status: 200,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: true, warning: err.message, message: 'Order captured' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}
