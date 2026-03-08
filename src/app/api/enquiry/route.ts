import { NextResponse } from 'next/server';
import { getResend } from '@/src/lib/resend';
import * as z from 'zod';

const enquirySchema = z.object({
  name: z.string().min(2),
  companyName: z.string().min(2),
  email: z.string().email(),
  projectType: z.enum(['Landing Page', 'Backend Website']),
  message: z.string().min(10),
});

// Simple in-memory rate limiting (for demo purposes)
// In production, use Redis or a similar store
const rateLimit = new Map<string, number>();
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 3;

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'anonymous';
    const now = Date.now();
    const userRequests = rateLimit.get(ip) || 0;

    if (userRequests >= MAX_REQUESTS) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const validatedData = enquirySchema.parse(body);

    const { name, companyName, email, projectType, message } = validatedData;

    const resend = getResend();
    if (!resend) {
      console.error('RESEND_API_KEY is missing');
      return NextResponse.json(
        { error: 'Email service is not configured.' },
        { status: 500 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: 'The Web Development <onboarding@resend.dev>',
      to: 'airkhalid5126@gmail.com', // User's email from context
      subject: `New Project Enquiry: ${projectType} from ${name}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #10b981;">New Project Enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Company:</strong> ${companyName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Project Type:</strong> ${projectType}</p>
          <div style="margin-top: 20px; padding: 15px; background: #f4f4f4; border-radius: 8px;">
            <p><strong>Message:</strong></p>
            <p>${message}</p>
          </div>
          <p style="margin-top: 20px; font-size: 12px; color: #888;">This enquiry was sent from your agency website.</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    // Update rate limit
    rateLimit.set(ip, userRequests + 1);
    setTimeout(() => rateLimit.delete(ip), RATE_LIMIT_WINDOW);

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    console.error('API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
