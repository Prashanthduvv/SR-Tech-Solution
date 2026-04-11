import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const data = await req.json();
    const { name, email, message } = data;

    // IMPORTANT: Make sure to define EMAIL_USER and EMAIL_PASS in your .env.local file
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'pasula.sravanthi123@gmail.com', // Admin email
      subject: `New Lead: ${name} via SR Tech Solutions`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; background: #0a0a0a; color: white;">
          <h2 style="color: #3b82f6;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <div style="margin-top: 20px; padding: 15px; background: #1a1a1a; border-radius: 8px;">
            <p style="margin: 0;">${message}</p>
          </div>
        </div>
      `,
    };

    // If no environment variables, mock success to prevent crashes in unconfigured dev environment
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('Nodemailer Error: Missing EMAIL_USER or EMAIL_PASS environment variables. Mocking success.');
      console.log('Would have sent:', mailOptions.subject);
      await new Promise(resolve => setTimeout(resolve, 1000));
      return NextResponse.json({ message: 'Success (Mocked)' }, { status: 200 });
    }

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Success' }, { status: 200 });
  } catch (err) {
    console.error('Error sending email:', err);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
