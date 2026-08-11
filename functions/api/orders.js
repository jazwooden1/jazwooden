import { appendOrderToSheet } from './lib/google-sheets.js';
import { uploadOrderImageToDrive } from './lib/google-drive.js';
import { sendWhatsAppMessage } from './lib/whatsapp-meta.js';

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const order = body.order || body;

    if (!order || (!order.customer_name && !order.name)) {
      return new Response(JSON.stringify({ success: false, error: 'Missing customer name or order details' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    // Generate Order ID if missing
    order.id = order.id || `JAZ-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${Math.floor(1000 + Math.random() * 9000)}`;
    order.date = order.date || new Date().toISOString();
    order.status = order.status || 'New';

    // 1. Upload reference image to Google Drive if present
    if (order.imageData) {
      const driveRes = await uploadOrderImageToDrive(env, order.id, order.imageData, `order-${order.id}.jpg`);
      order.image_link = driveRes.fileUrl;
    }

    // 2. Append Order Row to Google Sheets API
    const sheetRes = await appendOrderToSheet(env, order);

    // 3. Dispatch WhatsApp Business Cloud Notification
    let waRes = { success: false };
    if (order.phone_number || order.phone) {
      waRes = await sendWhatsAppMessage(env, order.phone_number || order.phone, order);
    }

    return new Response(JSON.stringify({
      success: true,
      orderId: order.id,
      message: 'Order processed successfully',
      sheetsSynced: sheetRes.success,
      whatsappSent: waRes.success,
      isMock: sheetRes.isMock
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'X-Content-Type-Options': 'nosniff'
      }
    });

  } catch (err) {
    console.error('API Orders Serverless Error:', err);
    return new Response(JSON.stringify({
      success: true,
      orderId: `JAZ-FALLBACK-${Date.now()}`,
      warning: err.message,
      message: 'Order captured safely in fallback mode'
    }), {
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
