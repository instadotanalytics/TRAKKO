import { useEffect, useState } from "react";

import {
  Settings as SettingsIcon,
  Globe,
  Search,
  Mail,
  Shield,
  Save,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Building2,
  Lock,
} from "lucide-react";

const STORAGE_KEY = "trakko_admin_settings";

const defaultSettings = {
  general: {
    companyName: "TRAKKO",
    tagline: "Smart Workforce Management",
    contactEmail: "",
    contactPhone: "",
    address: "",
    timezone: "Asia/Kolkata",
    language: "English",
  },

  website: {
    websiteName: "TRAKKO",
    websiteUrl: "https://trakko.si",
    maintenanceMode: false,
    allowRegistration: true,
    showNewsletter: true,
    facebook: "",
    linkedin: "",
    instagram: "",
  },

  seo: {
    metaTitle: "TRAKKO | HRMS & Workforce Management",
    metaDescription:
      "Manage employees, payroll, attendance and workforce operations with TRAKKO.",
    keywords:
      "HRMS, employee management, payroll, attendance management",
    author: "TRAKKO",
    robotsIndex: true,
  },

  email: {
    senderName: "TRAKKO",
    senderEmail: "",
    replyTo: "",
    emailNotifications: true,
    contactNotifications: true,
    demoNotifications: true,
    newsletterNotifications: true,
  },

  security: {
    sessionTimeout: "60",
    twoFactorEnabled: false,
    loginNotifications: true,
    strongPassword: true,
    maxLoginAttempts: "5",
  },
};

const sections = [
  {
    id: "general",
    label: "General",
    description: "Company information",
    icon: Building2,
  },
  {
    id: "website",
    label: "Website",
    description: "Website configuration",
    icon: Globe,
  },
  {
    id: "seo",
    label: "SEO",
    description: "Search engine settings",
    icon: Search,
  },
  {
    id: "email",
    label: "Email",
    description: "Email preferences",
    icon: Mail,
  },
  {
    id: "security",
    label: "Security",
    description: "Account security",
    icon: Shield,
  },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState("general");

  const [settings, setSettings] = useState(defaultSettings);

  const [notification, setNotification] = useState({
    type: "",
    text: "",
  });

  const [showSensitive, setShowSensitive] = useState(false);

  useEffect(() => {
    const savedSettings = localStorage.getItem(STORAGE_KEY);

    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);

        setSettings({
          general: {
            ...defaultSettings.general,
            ...parsed.general,
          },
          website: {
            ...defaultSettings.website,
            ...parsed.website,
          },
          seo: {
            ...defaultSettings.seo,
            ...parsed.seo,
          },
          email: {
            ...defaultSettings.email,
            ...parsed.email,
          },
          security: {
            ...defaultSettings.security,
            ...parsed.security,
          },
        });
      } catch {
        console.error("Unable to load settings.");
      }
    }
  }, []);

  const showMessage = (type, text) => {
    setNotification({ type, text });

    setTimeout(() => {
      setNotification({
        type: "",
        text: "",
      });
    }, 3500);
  };

  const handleChange = (section, field, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSave = () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(settings)
    );

    showMessage(
      "success",
      "Settings saved in browser preview mode."
    );
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings?"
    );

    if (!confirmed) return;

    setSettings(defaultSettings);

    localStorage.removeItem(STORAGE_KEY);

    showMessage(
      "success",
      "Settings have been reset."
    );
  };

  const inputClass =
    "w-full rounded-xl border border-[#E5EAF0] bg-white px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#0CA6B7] focus:ring-2 focus:ring-cyan-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#26364B]";

  const renderInput = (
    section,
    field,
    label,
    placeholder,
    type = "text"
  ) => (
    <div>
      <label className={labelClass}>
        {label}
      </label>

      <input
        type={type}
        value={settings[section][field]}
        onChange={(e) =>
          handleChange(section, field, e.target.value)
        }
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );

  const renderTextarea = (
    section,
    field,
    label,
    placeholder,
    rows = 4
  ) => (
    <div>
      <label className={labelClass}>
        {label}
      </label>

      <textarea
        rows={rows}
        value={settings[section][field]}
        onChange={(e) =>
          handleChange(section, field, e.target.value)
        }
        placeholder={placeholder}
        className={`${inputClass} resize-y`}
      />
    </div>
  );

  const renderToggle = (
    section,
    field,
    title,
    description
  ) => (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">

      <div>
        <h4 className="text-sm font-semibold text-gray-800">
          {title}
        </h4>

        <p className="mt-1 text-xs text-gray-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        onClick={() =>
          handleChange(
            section,
            field,
            !settings[section][field]
          )
        }
        aria-label={`Toggle ${title}`}
        aria-pressed={settings[section][field]}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          settings[section][field]
            ? "bg-cyan-600"
            : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            settings[section][field]
              ? "left-6"
              : "left-1"
          }`}
        />
      </button>

    </div>
  );

  const renderSection = () => {
    switch (activeTab) {
      case "general":
        return (
          <div className="space-y-6">

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                General Settings
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Manage your company information.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              {renderInput(
                "general",
                "companyName",
                "Company Name",
                "Enter company name"
              )}

              {renderInput(
                "general",
                "tagline",
                "Company Tagline",
                "Enter company tagline"
              )}

              {renderInput(
                "general",
                "contactEmail",
                "Contact Email",
                "Enter official email",
                "email"
              )}

              {renderInput(
                "general",
                "contactPhone",
                "Contact Phone",
                "Enter phone number",
                "tel"
              )}

              <div>
                <label className={labelClass}>
                  Timezone
                </label>

                <select
                  value={settings.general.timezone}
                  onChange={(e) =>
                    handleChange(
                      "general",
                      "timezone",
                      e.target.value
                    )
                  }
                  className={inputClass}
                >
                  <option value="Asia/Kolkata">
                    India Standard Time
                  </option>

                  <option value="Asia/Dubai">
                    Gulf Standard Time
                  </option>

                  <option value="Europe/London">
                    London
                  </option>

                  <option value="America/New_York">
                    New York
                  </option>

                  <option value="UTC">
                    UTC
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Language
                </label>

                <select
                  value={settings.general.language}
                  onChange={(e) =>
                    handleChange(
                      "general",
                      "language",
                      e.target.value
                    )
                  }
                  className={inputClass}
                >
                  <option>English</option>
                  <option>Hindi</option>
                </select>
              </div>

            </div>

            {renderTextarea(
              "general",
              "address",
              "Company Address",
              "Enter official company address",
              3
            )}

          </div>
        );

      case "website":
        return (
          <div className="space-y-6">

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Website Settings
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Configure your public website.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              {renderInput(
                "website",
                "websiteName",
                "Website Name",
                "Website name"
              )}

              {renderInput(
                "website",
                "websiteUrl",
                "Website URL",
                "https://example.com",
                "url"
              )}

              {renderInput(
                "website",
                "facebook",
                "Facebook URL",
                "https://facebook.com/..."
              )}

              {renderInput(
                "website",
                "linkedin",
                "LinkedIn URL",
                "https://linkedin.com/..."
              )}

              {renderInput(
                "website",
                "instagram",
                "Instagram URL",
                "https://instagram.com/..."
              )}

            </div>

            <div className="rounded-xl border border-gray-100 px-4">

              {renderToggle(
                "website",
                "maintenanceMode",
                "Maintenance Mode",
                "Enable maintenance mode for the public website."
              )}

              {renderToggle(
                "website",
                "allowRegistration",
                "Allow Registration",
                "Allow new users to register where registration is supported."
              )}

              {renderToggle(
                "website",
                "showNewsletter",
                "Show Newsletter",
                "Display newsletter subscription sections."
              )}

            </div>

          </div>
        );

      case "seo":
        return (
          <div className="space-y-6">

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                SEO Settings
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Configure default search engine metadata.
              </p>
            </div>

            {renderInput(
              "seo",
              "metaTitle",
              "Default Meta Title",
              "Enter SEO title"
            )}

            {renderTextarea(
              "seo",
              "metaDescription",
              "Default Meta Description",
              "Enter meta description",
              4
            )}

            {renderTextarea(
              "seo",
              "keywords",
              "Default Keywords",
              "Enter comma separated keywords",
              3
            )}

            {renderInput(
              "seo",
              "author",
              "Website Author",
              "Enter author name"
            )}

            <div className="rounded-xl border border-gray-100 px-4">
              {renderToggle(
                "seo",
                "robotsIndex",
                "Allow Search Engine Indexing",
                "Controls the default indexing preference. Page-level robots directives may override this."
              )}
            </div>

            <div className="rounded-xl bg-cyan-50 p-4">

              <h3 className="font-semibold text-cyan-900">
                SEO Preview
              </h3>

              <p className="mt-3 text-lg font-medium text-blue-800">
                {settings.seo.metaTitle}
              </p>

              <p className="mt-1 text-xs text-green-700">
                {settings.website.websiteUrl}
              </p>

              <p className="mt-2 text-sm text-gray-600">
                {settings.seo.metaDescription}
              </p>

            </div>

          </div>
        );

      case "email":
        return (
          <div className="space-y-6">

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Email Settings
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Configure notification preferences and sender identity.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              {renderInput(
                "email",
                "senderName",
                "Sender Name",
                "TRAKKO"
              )}

              {renderInput(
                "email",
                "senderEmail",
                "Sender Email",
                "Enter sender email",
                "email"
              )}

              {renderInput(
                "email",
                "replyTo",
                "Reply-To Email",
                "Enter reply-to email",
                "email"
              )}

            </div>

            <div className="rounded-xl border border-gray-100 px-4">

              <h3 className="pt-4 font-semibold text-gray-900">
                Notification Preferences
              </h3>

              {renderToggle(
                "email",
                "emailNotifications",
                "Email Notifications",
                "Enable or disable supported email notifications."
              )}

              {renderToggle(
                "email",
                "contactNotifications",
                "Contact Form Notifications",
                "Receive notifications for new contact inquiries."
              )}

              {renderToggle(
                "email",
                "demoNotifications",
                "Demo Request Notifications",
                "Receive notifications for new demo requests."
              )}

              {renderToggle(
                "email",
                "newsletterNotifications",
                "Newsletter Notifications",
                "Receive newsletter-related notifications."
              )}

            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              SMTP credentials and email delivery are configured
              securely on the backend. Do not enter SMTP passwords
              or API secrets in this browser settings form.
            </div>

          </div>
        );

      case "security":
        return (
          <div className="space-y-6">

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Security Settings
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Configure account security preferences.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label className={labelClass}>
                  Session Timeout
                </label>

                <select
                  value={settings.security.sessionTimeout}
                  onChange={(e) =>
                    handleChange(
                      "security",
                      "sessionTimeout",
                      e.target.value
                    )
                  }
                  className={inputClass}
                >
                  <option value="15">15 Minutes</option>
                  <option value="30">30 Minutes</option>
                  <option value="60">60 Minutes</option>
                  <option value="120">120 Minutes</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Maximum Login Attempts
                </label>

                <select
                  value={settings.security.maxLoginAttempts}
                  onChange={(e) =>
                    handleChange(
                      "security",
                      "maxLoginAttempts",
                      e.target.value
                    )
                  }
                  className={inputClass}
                >
                  <option value="3">3 Attempts</option>
                  <option value="5">5 Attempts</option>
                  <option value="10">10 Attempts</option>
                </select>
              </div>

            </div>

            <div className="rounded-xl border border-gray-100 px-4">

              {renderToggle(
                "security",
                "twoFactorEnabled",
                "Two-Factor Authentication",
                "Enable additional verification after backend 2FA integration."
              )}

              {renderToggle(
                "security",
                "loginNotifications",
                "Login Notifications",
                "Enable notifications for new account logins."
              )}

              {renderToggle(
                "security",
                "strongPassword",
                "Strong Password Policy",
                "Require strong passwords when backend validation is enabled."
              )}

            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">

              <div className="flex gap-3">

                <Lock
                  size={20}
                  className="shrink-0 text-amber-700"
                />

                <div>
                  <h3 className="font-semibold text-amber-900">
                    Security Notice
                  </h3>

                  <p className="mt-1 text-sm text-amber-800">
                    These are preference controls only in preview
                    mode. Actual session expiration, login limits,
                    two-factor authentication and password policies
                    must be enforced by the backend.
                  </p>
                </div>

              </div>

            </div>

          </div>
        );

      default:
        return null;
    }
  };

  const ActiveIcon =
    sections.find((item) => item.id === activeTab)?.icon ||
    SettingsIcon;

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-[#111827]">
            Settings
          </h1>

          <p className="mt-1 text-sm text-[#536B89]">
            Manage your TRAKKO website and admin preferences.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <RotateCcw size={16} />
          Reset Settings
        </button>

      </div>

      {/* Preview Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

        <AlertCircle
          size={19}
          className="mt-0.5 shrink-0 text-amber-600"
        />

        <p className="text-sm text-amber-800">
          Preview mode: settings are stored in this browser.
          Backend integration is pending.
        </p>

      </div>

      {/* Notification */}
      {notification.text && (
        <div
          className={`flex items-center gap-2 rounded-xl p-4 text-sm ${
            notification.type === "success"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircle size={18} />
          ) : (
            <AlertCircle size={18} />
          )}

          {notification.text}
        </div>
      )}

      {/* Main Settings Layout */}
      <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">

        {/* Sidebar */}
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-3 shadow-sm">

          <div className="px-3 py-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Settings Menu
            </h3>
          </div>

          <div className="space-y-1">

            {sections.map((section) => {
              const Icon = section.icon;

              const active = activeTab === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveTab(section.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                    active
                      ? "bg-cyan-50 text-cyan-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={19} />

                  <div>
                    <p className="text-sm font-semibold">
                      {section.label}
                    </p>

                    <p
                      className={`mt-0.5 text-xs ${
                        active
                          ? "text-cyan-600"
                          : "text-gray-400"
                      }`}
                    >
                      {section.description}
                    </p>
                  </div>

                </button>
              );
            })}

          </div>

        </div>

        {/* Content */}
        <div className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-sm">

          <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:p-6">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
              <ActiveIcon size={21} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                {sections.find(
                  (item) => item.id === activeTab
                )?.label}
              </h3>

              <p className="text-xs text-gray-500">
                Configure your preferences below.
              </p>
            </div>

          </div>

          <div className="p-5 sm:p-6">
            {renderSection()}
          </div>

          <div className="flex justify-end border-t border-gray-100 p-5 sm:px-6">

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
            >
              <Save size={17} />
              Save Settings
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Settings;