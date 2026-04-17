export async function GET() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8055/uif-online';
    const url = `${baseUrl}/captcha/generate`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    return Response.json({
      success: true,
      status: response.status,
      url: url,
      captchaId: data.captchaId,
      hasImage: !!data.imageBase64,
    });
  } catch (error: any) {
    return Response.json({
      success: false,
      error: error.message,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}/captcha/generate`,
    }, { status: 500 });
  }
}
