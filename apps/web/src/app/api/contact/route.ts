import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const clean = (value: unknown) => typeof value === "string" ? value.trim() : "";
    const name = clean(body?.name);
    const email = clean(body?.email);
    const message = clean(body?.message);
    if (!name || name.length > 100 || /[\r\n]/.test(name) ||
        email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
        !message || message.length > 5000) {
      return NextResponse.json({ error: "Check your name, email and project details." }, { status: 400 });
    }

    const result = await sendEmail({
      fromName: "Haque Studio",
      to: "nejamulhaque@haquestudio.me",
      subject: `New Contact Form: ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #06b6d4;">New Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr><td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #eee;">Name</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #eee;">Email</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(email)}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Message</td><td style="padding: 8px;">${escapeHtml(message).replace(/\n/g, "<br>")}</td></tr>
          </table>
          <p style="margin-top: 20px; color: #666; font-size: 12px;">Sent from haquestudio.me contact form</p>
        </div>
      `,
      replyTo: email,
    });

    if (!result.success || result.testMode) {
      return NextResponse.json({ error: "Delivery unconfirmed. Please email nejamulhaque@haquestudio.me directly." }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
