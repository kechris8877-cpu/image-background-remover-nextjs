import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { image, filename } = await request.json();

    if (!image || !filename) {
      return NextResponse.json(
        { success: false, error: '缺少必要参数' },
        { status: 400 }
      );
    }

    const apiKey = process.env.REMOVE_BG_API_KEY || 'YOUR_REMOVE_BG_API_KEY';
    const apiUrl = 'https://api.remove.bg/v1.0/removebg';

    // 调用 Remove.bg API
    const formData = new FormData();
    formData.append('image_file_b64', image);
    formData.append('size', 'auto');
    formData.append('format', 'png');
    formData.append('type', 'auto');

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'X-Api-Key': apiKey,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        {
          success: false,
          error: errorData.error?.message || 'Remove.bg API 请求失败',
        },
        { status: response.status }
      );
    }

    // 获取响应数据
    const resultData = await response.arrayBuffer();

    // 转换为 Base64
    const base64 = arrayBufferToBase64(resultData);

    return NextResponse.json({
      success: true,
      image: base64,
      filename,
    });
  } catch (error) {
    console.error('Background removal error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : '处理失败',
      },
      { status: 500 }
    );
  }
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;

  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }

  return btoa(binary);
}
