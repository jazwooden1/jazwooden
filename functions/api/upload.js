import { uploadOrderImageToDrive } from './lib/google-drive.js';

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const { imageData, fileName, orderId } = body;

    if (!imageData) {
      return new Response(JSON.stringify({ success: false, error: 'Missing image data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    const driveRes = await uploadOrderImageToDrive(
      env, 
      orderId || `TEMP-${Date.now()}`, 
      imageData, 
      fileName || `jaz-custom-${Date.now()}.jpg`
    );

    return new Response(JSON.stringify({
      success: true,
      fileUrl: driveRes.fileUrl,
      fileId: driveRes.fileId,
      isMock: driveRes.isMock
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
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
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}
