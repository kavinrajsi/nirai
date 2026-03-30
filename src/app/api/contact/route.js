import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const { name, phone, email, message } = await request.json();

    if (!name || !phone || !email) {
      return Response.json({ error: 'Name, phone and email are required.' }, { status: 400 });
    }

    const { data, error } = await resend.emails.send({
      from: 'Nirai Website <onboarding@resend.dev>',
      to: ['sales@nirai.in'],
      replyTo: email,
      subject: `New enquiry from ${name}`,
      html: `
        <h2>New Contact Enquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message || '(no message)'}</p>
      `,
    });

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ success: true, id: data.id });
  } catch (err) {
    return Response.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
