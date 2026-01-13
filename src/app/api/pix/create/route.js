import axios from 'axios';

export async function POST(req) {
    console.log('Rota POST chamada');
    try {
        const body = await req.json();

        const response = await axios.post(
            'https://pixgo.org/api/v1/payment/create',
            {
                amount: 110.00,
                external_id: body.external_id
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    'X-API-Key': process.env.PIXGO_API_KEY
                }
            }
        );

        console.log('Pagamento criado:', response.data.data.payment_id);
        console.log('QR Code URL:', response.data.data.qr_image_url);

        return Response.json(response.data);
    } catch (error) {
        return Response.json(
            { error: error.response?.data || error.message },
            { status: 500 }
        );
    }
}