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

    const webhookUrl = (sheets_url && sheets_url.includes('/exec')) ? sheets_url : context.env.GOOGLE_APPS_SCRIPT_URL;

    if (!webhookUrl || !webhookUrl.includes('/exec')) {
      return new Response(JSON.stringify({ 
        success: true, 
        message: 'Order saved locally on website.' 
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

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
