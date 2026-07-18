import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, amount, customerName, customerEmail, customerPhone, customerAddress, customerCity } = body;

    const privateKey = process.env.YOUCANPAY_PRIVATE_KEY || '';

    // If no key is configured, return the mock redirection page instantly
    if (!privateKey || privateKey === 'VOTRE_CLE_PRIVEE') {
      return NextResponse.json({
        url: `/checkout/youcanpay-mock?orderId=${id}&amount=${amount}`
      });
    }

    const origin = request.headers.get('origin') || 'http://localhost:3005';

    // Call the real YouCan Pay Tokenize API
    const response = await fetch('https://youcanpay.com/api/tokenize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        pri_key: privateKey,
        amount: Math.round(amount * 100), // amount in centimes (ex: 250 Dh = 25000)
        currency: 'MAD',
        order_id: id,
        success_header_redirect: `${origin}/checkout?success=true&orderId=${id}`,
        error_header_redirect: `${origin}/checkout?error=true&orderId=${id}`,
        customer_ip: '127.0.0.1',
        customer: {
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
          address: customerAddress,
          city: customerCity
        }
      })
    });

    const data = await response.json();

    // Check if tokenize request is successful and contains the token/url
    if (response.ok && data.token) {
      // YouCan Pay redirect URL format for sandbox/production
      const paymentUrl = `https://youcanpay.com/payment/checkout?token=${data.token}`;
      return NextResponse.json({ url: paymentUrl });
    } else {
      console.warn('YouCan Pay API returned an error, falling back to mock simulator:', data);
      // Fallback to mock simulator page if API failed (e.g. key expired or sandbox error)
      return NextResponse.json({
        url: `/checkout/youcanpay-mock?orderId=${id}&amount=${amount}`
      });
    }
  } catch (error) {
    console.error('Error during YouCan Pay tokenization:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
