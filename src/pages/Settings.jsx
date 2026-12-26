
import { useState } from "react";
import {
  Settings as SettingsIcon,
  Bell,
  Palette,
  Globe,
  ShieldCheck,
  Mail,
  Moon,
  Sun,
  Save,
} from "lucide-react";

function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    emailNotifications: false,
    darkMode: false,
    compactView: false,
  });

  const [language, setLanguage] = useState("English");
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");

  const handleToggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      onClick={onChange}
      className={`relative w-12 h-6 rounded-full transition ${
        checked ? "bg-blue-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition ${
          checked ? "left-7" : "left-1"
        }`}
      />
    </button>
  );

  const sections = [
    {
      title: "Notifications",
      description: "Manage how you receive notifications.",
      icon: Bell,
      items: [
        {
          label: "Push Notifications",
          description: "Receive notifications inside the application.",
          key: "notifications",
        },
        {
          label: "Email Notifications",
          description: "Receive important updates through email.",
          key: "emailNotifications",
        },
      ],
    },
    {
      title: "Appearance",
      description: "Customize the look and feel of your application.",
      icon: Palette,
      items: [
        {
          label: "Dark Mode",
          description: "Enable dark appearance for the application.",
          key: "darkMode",
        },
        {
          label: "Compact View",
          description: "Reduce spacing for a more compact layout.",
          key: "compactView",
        },
      ],
    },
  ];

  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen">

      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 rounded-xl">
            <SettingsIcon className="text-blue-600" size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Settings
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Customize your Employee Management System.
            </p>
          </div>
        </div>
      </div>

      {/* General Settings */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <Globe className="text-blue-600" size={21} />
          <div>
            <h2 className="font-semibold text-slate-800">
              General Preferences
            </h2>
            <p className="text-xs text-slate-500">
              Set your regional preferences.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            >
              <option>English</option>
              <option>Tamil</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Date Format
            </label>
            <select
              value={dateFormat}
              onChange={(e) => setDateFormat(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            >
              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notification and Appearance */}
      {sections.map((section) => {
        const Icon = section.icon;

        return (
          <div
            key={section.title}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-5">
              <Icon className="text-blue-600" size={21} />
              <div>
                <h2 className="font-semibold text-slate-800">
                  {section.title}
                </h2>
                <p className="text-xs text-slate-500">
                  {section.description}
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {section.items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <h3 className="text-sm font-medium text-slate-800">
                      {item.label}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {item.description}
                    </p>
                  </div>

                  <Toggle
                    checked={settings[item.key]}
                    onChange={() => handleToggle(item.key)}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Security Information */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-emerald-600" size={22} />
          <div>
            <h2 className="font-semibold text-slate-800">
              Security
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Your application uses secure authentication and protected API routes.
            </p>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={() => alert("Settings saved successfully!")}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium shadow-md shadow-blue-100 transition"
        >
          <Save size={18} />
          Save Changes
        </button>
      </div>

    </div>
  );
}

export default Settings;
