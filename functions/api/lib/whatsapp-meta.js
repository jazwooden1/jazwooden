/**
 * Meta WhatsApp Business Cloud API Official Integration Library
 * Sends automated confirmation template messages to clients via Meta Graph API v18.0.
 */

export function renderWhatsAppTemplate(templateText, data) {
  let rendered = templateText || 'مرحباً {{customerName}}، شكراً لطلبك من Jazwooden. تم استلام طلبك رقم {{orderId}} بنجاح.';
  rendered = rendered.replace(/\{\{customerName\}\}/g, data.customer_name || data.name || 'عميلنا العزيز');
  rendered = rendered.replace(/\{\{orderId\}\}/g, data.id || data.orderId || 'JAZ-2026');
  rendered = rendered.replace(/\{\{productName\}\}/g, data.product_name || 'منتج خشبي مضيء');
  rendered = rendered.replace(/\{\{status\}\}/g, data.status || 'جديد');
  return rendered;
}

export async function sendWhatsAppMessage(env, phone, orderData) {
  const isMock = String(env.MOCK_MODE || 'true').toLowerCase() === 'true' || !env.WHATSAPP_ACCESS_TOKEN;
  const cleanPhone = (phone || '').replace(/[^0-9]/g, '');

  if (isMock || !cleanPhone) {
    const preview = renderWhatsAppTemplate(env.WHATSAPP_TEMPLATE_BODY, orderData);
    console.log(`[MOCK META WHATSAPP] Message dispatched to ${cleanPhone || 'Client'}: ${preview}`);
    return {
      success: true,
      isMock: true,
      messageId: `wamid.MOCK.${Date.now()}`,
      previewMessage: preview
    };
  }

  // Real Meta WhatsApp Business Cloud API v18.0 Graph Request
  try {
    const phoneNumberId = env.WHATSAPP_PHONE_NUMBER_ID;
    const accessToken = env.WHATSAPP_ACCESS_TOKEN;
    const templateName = env.WHATSAPP_TEMPLATE_NAME || 'jaz_order_confirmation';
    const langCode = env.WHATSAPP_LANGUAGE_CODE || 'ar';

    const url = `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`;

    const payload = {
      messaging_product: 'whatsapp',
      to: cleanPhone,
      type: 'template',
      template: {
        name: templateName,
        language: { code: langCode },
        components: [
          {
            type: 'body',
            parameters: [
              { type: 'text', text: orderData.customer_name || orderData.name || 'عميلنا العزيز' },
              { type: 'text', text: orderData.id || 'JAZ-2026' }
            ]
          }
        ]
      }
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Meta WhatsApp API Error ${res.status}: ${errText}`);
    }

    const resData = await res.json();
    return {
      success: true,
      isMock: false,
      messageId: resData.messages?.[0]?.id || `wamid.${Date.now()}`
    };
  } catch (err) {
    console.error('Meta WhatsApp Cloud API error:', err);
    return {
      success: false,
      isMock: true,
      error: err.message,
      message: 'WhatsApp notification failed, but order remains safely logged'
    };
  }
}
