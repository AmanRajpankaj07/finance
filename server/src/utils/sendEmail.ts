import nodemailer from "nodemailer";

export const sendEmail = async (
  to: string,
  subject: string,
  otp: string   // 🔥 yaha otp parameter rakho
) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Fintech App" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html: `
      <div style="font-family: Arial, sans-serif; background-color:#f4f6f8; padding:40px;">
        <div style="max-width:500px; margin:auto; background:white; padding:30px; border-radius:10px;">
          
          <h2 style="text-align:center; color:#1e3a8a;">Fintech Verification</h2>

          <p>Hello 👋,</p>

          <p>Your One-Time Password (OTP) is:</p>

          <div style="text-align:center; margin:25px 0;">
            <span style="font-size:32px; font-weight:bold; letter-spacing:5px; color:#2563eb;">
              ${otp}
            </span>
          </div>

          <p>This OTP is valid for <b>5 minutes</b>.</p>

          <hr />

          <p style="font-size:12px; color:#999; text-align:center;">
            If you did not request this, please ignore this email.
          </p>

        </div>
      </div>
    `,
  });
};
