
import nodemailer from "nodemailer";
import type { EnquiryInput } from "@/validation/enquiry";

export async function sendEnquiryEmail(data: EnquiryInput) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const recipient = process.env.ENQUIRY_EMAIL;

  if (!user || !pass || !recipient) {
    throw new Error("SMTP configuration is missing");
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user,
      pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  const info = await transporter.sendMail({
    from: {
      name: "Ganpati Trader Website",
      address: user,
    },
    to: recipient,
    replyTo: data.email || undefined,

    subject: `New Business Enquiry - ${data.product}`,

    text: `
NEW BUSINESS ENQUIRY
Ganpati Trader

Enquiry Type: ${data.type}
Customer Name: ${data.name}
Company Name: ${data.company}
Phone Number: ${data.phone}
Email: ${data.email || "Not provided"}
Product: ${data.product}
Quantity: ${data.quantity} MT
Location: ${data.location}

Requirements:
${data.requirements || "Not specified"}

Please contact the buyer for further discussion.

Regards,
Ganpati Trader Website
    `,
  });

  console.log("Enquiry email sent:", info.messageId);

  return info;
}
