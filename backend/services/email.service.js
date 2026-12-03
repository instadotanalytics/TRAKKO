const { Resend } = require("resend");

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const EMAIL_FROM =
  process.env.EMAIL_FROM || "TRAKKO <onboarding@resend.dev>";

const verifyEmailConnection = async () => {
  if (!resend) {
    console.error("RESEND_API_KEY is missing.");
    return false;
  }

  console.log("Resend email service configured successfully.");
  return true;
};

const sendEmail = async ({ to, subject, html, text }) => {
  try {
    if (!resend) {
      throw new Error("RESEND_API_KEY is not configured.");
    }

    if (!to) {
      throw new Error("Recipient email address is required.");
    }

    const { data, error } = await resend.emails.send({
      from: EMAIL_FROM,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      text,
    });

    if (error) {
      throw new Error(error.message || "Email delivery failed.");
    }

    console.log("Email submitted successfully:", data?.id);

    return data;
  } catch (error) {
    console.error("Email Sending Failed:", error.message);
    throw new Error(`Failed to send email: ${error.message}`);
  }
};

// Admin OTP Email
const sendAdminOTP = async (email, otp) => {
  const html = `
    <div style="font-family:Arial,sans-serif;padding:30px;background:#f5f8fc">
      <div style="max-width:500px;margin:auto;background:#fff;padding:30px;border-radius:12px">
        <h1 style="color:#0CA6B7;text-align:center">TRAKKO</h1>
        <h2>Admin Login Verification</h2>
        <p>Your one-time password is:</p>
        <h1 style="text-align:center;color:#0CA6B7;letter-spacing:8px">${otp}</h1>
        <p>This OTP is valid for 5 minutes.</p>
        <p>Do not share this code with anyone.</p>
      </div>
    </div>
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