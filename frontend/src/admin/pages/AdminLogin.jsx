import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Mail,
  ShieldCheck,
  ArrowLeft,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [otpTimer, setOtpTimer] = useState(300);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Resend OTP countdown
  useEffect(() => {
    if (resendTimer <= 0) return;

    const timer = setInterval(() => {
      setResendTimer((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [resendTimer]);

  // OTP expiry countdown
  useEffect(() => {
    if (step !== "otp" || otpTimer <= 0) return;

    const timer = setInterval(() => {
      setOtpTimer((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [step, otpTimer]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // Send OTP
  const handleSendOTP = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError("Please enter your Gmail address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(`${API_URL}/admin/send-otp`, {
        email: normalizedEmail,
      });

      setEmail(normalizedEmail);
      setStep("otp");
      setOtp("");
      setResendTimer(60);
      setOtpTimer(300);

      setSuccess("If this email is registered, an OTP has been sent.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter the valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/admin/verify-otp`,
        {
          email,
          otp,
        }
      );

      const data = response.data?.data || response.data;

      const token = data?.token;
      const admin = data?.admin;

      if (!token) {
        throw new Error("Login token was not received from server.");
      }

      localStorage.setItem("trakko_admin_token", token);

      if (admin) {
        localStorage.setItem("trakko_admin", JSON.stringify(admin));
      }

      setSuccess("Login successful. Redirecting...");

      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "OTP verification failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    if (resendTimer > 0 || loading) return;

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      await axios.post(`${API_URL}/admin/send-otp`, {
        email,
      });

      setOtp("");
      setResendTimer(60);
      setOtpTimer(300);

      setSuccess("If this email is registered, a new OTP has been sent.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to resend OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setStep("email");
    setOtp("");
    setError("");
    setSuccess("");
  };

  return (
    <div className="min-h-screen bg-[#F7FAFC] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0CA6B7] text-white shadow-lg shadow-cyan-100 mb-4">
            <ShieldCheck size={30} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#111827]">
            TRAKKO
          </h1>

          <p className="text-sm text-[#536B89] mt-2">
            Admin Control Panel
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white border border-[#E5EAF0] rounded-2xl shadow-xl shadow-slate-200/50 p-7 sm:p-8">

          {step === "email" ? (
            <>
              <div className="mb-7">
                <h2 className="text-2xl font-bold text-[#111827]">
                  Admin Login
                </h2>

                <p className="text-sm text-[#536B89] mt-2 leading-6">
                  Enter your registered Gmail address. We will send you a
                  secure one-time password.
                </p>
              </div>

              <form onSubmit={handleSendOTP}>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-[#111827] mb-2"
                >
                  Registered Gmail Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A9BB0]"
                  />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="admin@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#E5EAF0] bg-white text-[#111827] outline-none transition focus:border-[#0CA6B7] focus:ring-4 focus:ring-cyan-50"
                    required
                  />
                </div>

                {error && <Message type="error">{error}</Message>}
                {success && <Message type="success">{success}</Message>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 mt-6 rounded-xl bg-[#0CA6B7] hover:bg-[#0993A3] text-white font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 size={19} className="animate-spin" />
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      Send Login OTP
                      <ArrowLeft size={18} className="rotate-180" />
                    </>
                  )}
                </button>
              </form>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleBack}
                className="flex items-center gap-2 text-sm font-medium text-[#536B89] hover:text-[#0CA6B7] mb-6"
              >
                <ArrowLeft size={17} />
                Change email
              </button>

              <div className="mb-7">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 text-[#0CA6B7] flex items-center justify-center mb-4">
                  <KeyRound size={24} />
                </div>

                <h2 className="text-2xl font-bold text-[#111827]">
                  Verify OTP
                </h2>

                <p className="text-sm text-[#536B89] mt-2 leading-6">
                  Enter the 6-digit verification code sent to:
                </p>

                <p className="text-sm font-semibold text-[#111827] mt-1 break-all">
                  {email}
                </p>
              </div>

              <form onSubmit={handleVerifyOTP}>
                <label
                  htmlFor="otp"
                  className="block text-sm font-semibold text-[#111827] mb-2"
                >
                  6-Digit OTP
                </label>

                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  placeholder="000000"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  className="w-full h-14 rounded-xl border border-[#E5EAF0] bg-white text-center text-2xl font-bold tracking-[0.6em] text-[#111827] outline-none transition focus:border-[#0CA6B7] focus:ring-4 focus:ring-cyan-50"
                  required
                />

                <div className="flex items-center justify-between mt-3 text-xs">
                  <span className="text-[#536B89]">
                    OTP expires in
                  </span>

                  <span
                    className={`font-semibold ${
                      otpTimer <= 30 ? "text-red-500" : "text-[#0CA6B7]"
                    }`}
                  >
                    {formatTime(otpTimer)}
                  </span>
                </div>

                {error && <Message type="error">{error}</Message>}
                {success && <Message type="success">{success}</Message>}

                <button
                  type="submit"
                  disabled={loading || otp.length !== 6 || otpTimer === 0}
                  className="w-full h-12 mt-6 rounded-xl bg-[#0CA6B7] hover:bg-[#0993A3] text-white font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 size={19} className="animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={19} />
                      Verify & Login
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-[#536B89]">
                  Didn't receive the OTP?
                </p>

                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={loading || resendTimer > 0}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#0CA6B7] hover:text-[#087F8D] disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  <RefreshCw size={15} />
                  {resendTimer > 0
                    ? `Resend OTP in ${resendTimer}s`
                    : "Resend OTP"}
                </button>
              </div>
            </>
          )}

          {/* Security Note */}
          <div className="mt-8 pt-5 border-t border-[#E5EAF0] flex items-start gap-3">
            <ShieldCheck
              size={18}
              className="text-[#0CA6B7] shrink-0 mt-0.5"
            />

            <p className="text-xs leading-5 text-[#536B89]">
              Secure admin access. Only pre-registered and active admin
              accounts can access the TRAKKO dashboard.
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-[#8A9BB0] mt-6">
          © {new Date().getFullYear()} TRAKKO. All rights reserved.
        </p>
      </div>
    </div>
  );
};

const Message = ({ type, children }) => {
  const isError = type === "error";

  return (
    <div
      className={`mt-4 p-3 rounded-lg flex items-start gap-2 text-sm ${
        isError
          ? "bg-red-50 text-red-600 border border-red-100"
          : "bg-green-50 text-green-700 border border-green-100"
      }`}
    >
      {isError ? (
        <AlertCircle size={17} className="shrink-0 mt-0.5" />
      ) : (
        <CheckCircle2 size={17} className="shrink-0 mt-0.5" />
      )}

      <span>{children}</span>
    </div>
  );
};

export default AdminLogin;