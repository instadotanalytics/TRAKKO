const nodemailer = require("nodemailer");

const EMAIL_HOST = process.env.EMAIL_HOST;
const EMAIL_PORT = Number(process.env.EMAIL_PORT) || 587;
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;
const EMAIL_FROM = process.env.EMAIL_FROM || EMAIL_USER;

// SMTP Transporter
const transporter = nodemailer.createTransport({
  host: EMAIL_HOST,
  port: EMAIL_PORT,

  secure: EMAIL_PORT === 465,
  requireTLS: EMAIL_PORT === 587,

  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },

  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
});

// Verify SMTP Connection
const verifyEmailConnection = async () => {
  try {
    if (!EMAIL_USER || !EMAIL_PASS) {
      throw new Error("Email credentials are missing in .env");
    }

    await transporter.verify();

    console.log("✅ SMTP Email Server Connected Successfully");

    return true;
  } catch (error) {
    console.error("❌ SMTP Connection Failed:", error.message);

    return false;
  }
};

// Common Email Function
const sendEmail = async ({ to, subject, html, text }) => {
  try {
    if (!EMAIL_USER || !EMAIL_PASS) {
      throw new Error("Email credentials are not configured.");
    }

    if (!to) {
      throw new Error("Recipient email address is required.");
    }

    const info = await transporter.sendMail({
      from: {
        name: "TRAKKO",
        address: EMAIL_FROM,
      },

      to,
      subject,
      text,
      html,
    });

    console.log("✅ Email sent successfully:", info.messageId);

    return info;
  } catch (error) {
    console.error("❌ Email Sending Failed:", error.message);

    throw new Error(`Failed to send email: ${error.message}`);
  }
};

// Admin OTP Email
const sendAdminOTP = async (email, otp) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    </head>

    <body style="
      margin:0;
      padding:30px 15px;
      background:#f5f8fc;
      font-family:Arial,sans-serif;
    ">

      <div style="
        max-width:500px;
        margin:auto;
        background:#ffffff;
        padding:35px;
        border-radius:14px;
        border:1px solid #e5eaf0;
      ">

        <h1 style="
          color:#0CA6B7;
          text-align:center;
          margin-bottom:30px;
        ">
          TRAKKO
        </h1>

        <h2 style="color:#111827;">
          Admin Login Verification
        </h2>

        <p style="
          color:#536B89;
          line-height:1.7;
        ">
          Your one-time password for accessing the TRAKKO Admin Panel is:
        </p>

        <div style="
          background:#effbfc;
          padding:20px;
          text-align:center;
          border-radius:10px;
          margin:25px 0;
        ">

          <h1 style="
            letter-spacing:10px;
            color:#0CA6B7;
            margin:0;
            font-size:32px;
          ">
            ${otp}
          </h1>

        </div>

        <p style="color:#536B89;">
          This OTP is valid for 5 minutes.
        </p>

        <p style="color:#536B89;">
          For your security, do not share this code with anyone.
        </p>

        <hr style="
          border:0;
          border-top:1px solid #eeeeee;
          margin:25px 0;
        " />

        <p style="
          font-size:12px;
          color:#999999;
          line-height:1.6;
        ">
          If you did not request this login, you can safely ignore this email.
        </p>

        <p style="
          text-align:center;
          font-size:12px;
          color:#999999;
          margin-top:25px;
        ">
          © ${new Date().getFullYear()} TRAKKO. All rights reserved.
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
  verifyEmailConnection,
};