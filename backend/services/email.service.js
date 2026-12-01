const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: Number(process.env.EMAIL_PORT) === 465,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async ({
  to,
  subject,
  html,
  text,
}) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Email credentials are not configured.");
  }

  return transporter.sendMail({
    from:
      process.env.EMAIL_FROM ||
      process.env.EMAIL_USER,

    to,
    subject,
    text,
    html,
  });
};

const sendAdminOTP = async (email, otp) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <body style="margin:0;padding:30px;background:#f5f8fc;font-family:Arial,sans-serif;">

      <div style="max-width:500px;margin:auto;background:#ffffff;padding:35px;border-radius:14px;">

        <h1 style="color:#0CA6B7;text-align:center;">
          TRAKKO
        </h1>

        <h2 style="color:#111827;">
          Admin Login Verification
        </h2>

        <p style="color:#536B89;">
          Your one-time password for accessing the TRAKKO Admin Panel is:
        </p>

        <div style="background:#effbfc;padding:20px;text-align:center;border-radius:10px;">

          <h1 style="letter-spacing:10px;color:#0CA6B7;">
            ${otp}
          </h1>

        </div>

        <p style="color:#536B89;">
          This OTP is valid for 5 minutes.
        </p>

        <p style="color:#536B89;">
          Do not share this code with anyone.
        </p>

        <hr style="border:0;border-top:1px solid #eeeeee;margin:25px 0;">

        <p style="font-size:12px;color:#999999;">
          If you did not request this login, you can ignore this email.
        </p>

      </div>

    </body>
    </html>
  `;

  return sendEmail({
    to: email,
    subject: "TRAKKO Admin Login OTP",
    html,
    text: `Your TRAKKO Admin Login OTP is ${otp}. It expires in 5 minutes.`,
  });
};

module.exports = {
  sendEmail,
  sendAdminOTP,
};