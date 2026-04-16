import nodemailer from 'nodemailer';
import { env } from '../config/env';
export async function sendEmail({ to, subject, html }: any) {
  const transporter = nodemailer.createTransport({ host: 'smtp.sendgrid.net', port: 587, auth: { user: 'apikey', pass: env.SENDGRID_API_KEY } });
  await transporter.sendMail({ from: `"${env.siteTitle}" <${env.EMAIL_FROM}>`, to, subject, html });
}
