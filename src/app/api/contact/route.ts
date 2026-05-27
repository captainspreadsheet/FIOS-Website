import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, inquiryType, message, tags, source } = body;

    const response = await fetch('https://services.leadconnectorhq.com/contacts/', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GHL_API_KEY}`,
        'Content-Type': 'application/json',
        'Version': '2021-07-28',
      },
      body: JSON.stringify({
        ...(firstName && { firstName }),
        ...(lastName && { lastName }),
        email,
        source: source || 'website',
        locationId: 'LiCOJ5bHoCWvmpLk4J5X',
        tags: tags || ['website'],
        ...(inquiryType || message ? {
          customFields: [
            ...(inquiryType ? [{
              key: 'inquiry_type',
              field_value: Array.isArray(inquiryType) ? inquiryType.join(', ') : inquiryType,
            }] : []),
            ...(message ? [{
              key: 'message',
              field_value: message,
            }] : []),
          ]
        } : {}),
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('GHL error:', error);
      return NextResponse.json({ success: false }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact route error:', error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}