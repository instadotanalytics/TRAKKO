import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  Shield,
  Camera,
  Save,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const Profile = () => {
  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Administrator",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    const savedAdmin = localStorage.getItem("trakko_admin");

    if (savedAdmin) {
      try {
        const parsedAdmin = JSON.parse(savedAdmin);

        setAdmin({
          name: parsedAdmin.name || "",
          email: parsedAdmin.email || "",
          phone: parsedAdmin.phone || "",
          role: parsedAdmin.role || "Administrator",
        });

        setImagePreview(parsedAdmin.profileImage || "");
      } catch {
        console.error("Unable to load admin profile.");
      }
    }
  }, []);

  const showMessage = (type, text) => {
    setMessage({ type, text });

    setTimeout(() => {
      setMessage({ type: "", text: "" });
    }, 4000);
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setAdmin((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showMessage("error", "Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showMessage("error", "Image size should be less than 5MB.");
      return;
    }

    setProfileImage(file);

    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();

    const savedAdmin = localStorage.getItem("trakko_admin");

    let existingAdmin = {};

    try {
      existingAdmin = savedAdmin ? JSON.parse(savedAdmin) : {};
    } catch {
      existingAdmin = {};
    }

    const updatedAdmin = {
      ...existingAdmin,
      ...admin,
    };

    // Temporary frontend preview.
    // Final profile data will be saved through the backend API.
    localStorage.setItem(
      "trakko_admin",
      JSON.stringify(updatedAdmin)
    );

    showMessage(
      "success",
      "Profile updated in preview mode."
    );
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      showMessage("error", "Please fill all password fields.");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      showMessage(
        "error",
        "New password must contain at least 8 characters."
      );
      return;
    }

    if (
      passwordData.newPassword !==
      passwordData.confirmPassword
    ) {
      showMessage("error", "Passwords do not match.");
      return;
    }

    showMessage(
      "error",
      "Password change API is not connected yet."
    );

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          My Profile
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your administrator account information.
        </p>
      </div>

      {/* Preview Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <AlertCircle
          size={20}
          className="mt-0.5 shrink-0 text-amber-600"
        />

        <p className="text-sm text-amber-800">
          Profile changes are currently stored in browser preview
          mode. Backend and Cloudinary integration will be
          connected in the next stage.
        </p>
      </div>

      {/* Notification */}
      {message.text && (
        <div
          className={`flex items-center gap-2 rounded-xl p-4 text-sm ${
            message.type === "success"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle size={18} />
          ) : (
            <AlertCircle size={18} />
          )}

          {message.text}
        </div>
      )}

      {/* Profile Information */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="border-b border-gray-100 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Personal Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Update your name and contact information.
          </p>
        </div>

        <form
          onSubmit={handleProfileSave}
          className="space-y-6 p-5 sm:p-6"
        >

          {/* Profile Image */}
          <div className="flex flex-wrap items-center gap-5">

            <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-cyan-50 text-cyan-700">

              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Admin profile preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <User size={38} />
              )}

            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Profile Photo
              </h3>

              <p className="mb-3 mt-1 text-xs text-gray-500">
                JPG, PNG or WEBP. Maximum 5MB.
              </p>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50">

                <Camera size={16} />

                Upload Photo

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />

              </label>
            </div>

          </div>

          {/* Fields */}
          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className={labelClass}>
                Full Name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="name"
                  value={admin.name}
                  onChange={handleProfileChange}
                  placeholder="Enter your full name"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  value={admin.email}
                  onChange={handleProfileChange}
                  placeholder="Enter email address"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Phone Number
              </label>

              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="phone"
                  value={admin.phone}
                  onChange={handleProfileChange}
                  placeholder="Enter phone number"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Account Role
              </label>

              <div className="relative">
                <Shield
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={admin.role}
                  readOnly
                  className={`${inputClass} cursor-not-allowed bg-gray-50 pl-11`}
                />
              </div>
            </div>

          </div>

          <div className="flex justify-end border-t border-gray-100 pt-5">

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
            >
              <Save size={17} />
              Save Changes
            </button>

          </div>

        </form>
      </div>

      {/* Change Password */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="border-b border-gray-100 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Change Password
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Update your password to keep your account secure.
          </p>
        </div>

        <form
          onSubmit={handlePasswordChange}
          className="space-y-5 p-5 sm:p-6"
        >

          <div>
            <label className={labelClass}>
              Current Password
            </label>

            <input
              type="password"
              value={passwordData.currentPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  currentPassword: e.target.value,
                })
              }
              className={inputClass}
              placeholder="Enter current password"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className={labelClass}>
                New Password
              </label>

              <input
                type={showPassword ? "text" : "password"}
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    newPassword: e.target.value,
                  })
                }
                className={inputClass}
                placeholder="Minimum 8 characters"
              />
            </div>

            <div>
              <label className={labelClass}>
                Confirm New Password
              </label>

              <input
                type={showPassword ? "text" : "password"}
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    confirmPassword: e.target.value,
                  })
                }
                className={inputClass}
                placeholder="Confirm new password"
              />
            </div>

          </div>

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-cyan-700"
          >
            {showPassword ? (
              <EyeOff size={16} />
            ) : (
              <Eye size={16} />
            )}

            {showPassword ? "Hide passwords" : "Show passwords"}
          </button>

          <div className="flex justify-end border-t border-gray-100 pt-5">

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              <Lock size={17} />
              Update Password
            </button>

          </div>

        </form>
      </div>

    </div>
  );
};

export default Profile;