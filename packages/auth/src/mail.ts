import nodemailer from "nodemailer";
import { z } from "zod";
const envSchema = z.object({
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().positive(),
  SMTP_FROM_EMAIL: z.email(),
  SMTP_FROM_NAME: z.string().default("ThinkTrace"),
  SMTP_SECURE: z.enum(["true", "false"]).default("false"),
  SMTP_USER: z.string().optional(),
  SMTP_PASSWORD: z.string().optional(),
});
function escapeHtml(v: string) {
  return v
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
export async function sendAuthEmail(
  to: string,
  url: string,
  kind: "verify" | "reset",
) {
  const env = envSchema.parse(process.env);
  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE === "true",
    ...(env.SMTP_USER
      ? { auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD } }
      : {}),
    connectionTimeout: 10000,
  });
  const title = kind === "verify" ? "Verify your email" : "Reset your password";
  await transporter.sendMail({
    from: { name: env.SMTP_FROM_NAME, address: env.SMTP_FROM_EMAIL },
    to,
    subject: `${title} · ThinkTrace`,
    text: `ThinkTrace\n\n${title}\n\n${url}\n\nThis link expires in one hour. If you did not request this, ignore this email.`,
    html: `<main style="font-family:system-ui;max-width:560px;margin:40px auto;line-height:1.7"><p>THINKTRACE</p><h1>${title}</h1><p>Continue your journey toward independent problem-solving.</p><p><a href="${escapeHtml(url)}">${title}</a></p><p>This link expires in one hour. If you did not request this, ignore this email.</p></main>`,
  });
}
