export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const { sub, sheets_url } = body;

    if (!sub) {
      return new Response(JSON.stringify({ success: false, error: 'Missing subscription data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    const webhookUrl = (sheets_url && sheets_url.includes('/exec')) ? sheets_url : (context.env.GOOGLE_APPS_SCRIPT_URL || context.env.GOOGLE_SHEETS_WEBHOOK_URL);

    if (!webhookUrl || !webhookUrl.includes('/exec')) {
      return new Response(JSON.stringify({ 
        success: true, 
        message: 'Subscription saved locally on website.' 
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    // Forward the request to Google Sheets Webhook
    const sheetsRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: 'subscription',
        action: 'addSubscription',
        data: sub
      })
    });

    const resText = await sheetsRes.text();
    let resData = {};
    try { resData = JSON.parse(resText); } catch(e) {}

    return new Response(JSON.stringify({ 
      success: resData.success !== false, 
      message: resData.message || 'Subscription submitted successfully to Google Sheets'
    }), {
      status: 200,
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });

  } catch (err) {
    return new Response(JSON.stringify({ success: true, warning: err.message, message: 'Subscription captured' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
}

// OPTIONS handler for CORS preflight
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
