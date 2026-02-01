import React, { useState } from "react"; // wajib untuk useState

export default function Profile({ user }) {
  const defaultUser = {
    name: "shflywz",
    title: "Fullstack Developer",
    location: "Jakarta, Indonesia",
    email: "user@example.com",
    username: "@shflywz",
    memberSince: "January 2024",
    initials: "SF",
    coverColor: "from-[#0a66c2] via-[#0d5db8] to-[#0a66c2]",
  };

  const userProfile = { ...defaultUser, ...user };
  const [activeTab, setActiveTab] = useState("profile");

  const menuItems = [
    { key: "profile", label: "Profile" },
    { key: "settings", label: "Settings" },
    { key: "reset", label: "Reset Password" },
    { key: "logout", label: "Logout", danger: true },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* ----- Sidebar ----- */}
      <aside className="w-64 bg-white shadow-md flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-full bg-[#0a66c2] text-white flex items-center justify-center text-3xl font-bold">
            {userProfile.initials}
          </div>
          <h2 className="mt-4 text-lg font-semibold text-gray-900">{userProfile.name}</h2>
          <p className="text-sm text-gray-500">{userProfile.title}</p>
        </div>

        <nav className="flex flex-col space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`w-full text-left px-4 py-2 rounded-lg transition
                ${item.danger ? "text-red-600 hover:bg-red-50" : ""}
                ${activeTab === item.key ? "bg-[#0a66c2] text-white" : "text-gray-700 hover:bg-gray-100"}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* ----- Main Content ----- */}
      <main className="flex-1 overflow-y-auto h-screen p-6 space-y-6">
        {/* Cover + Avatar */}
        <div className="relative overflow-hidden rounded-2xl shadow-md">
          <div className={`h-40 w-full bg-gradient-to-r ${userProfile.coverColor}`} />
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-16 flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-white p-1 shadow-xl">
              <div className="w-full h-full rounded-full bg-[#0a66c2] text-white flex items-center justify-center text-4xl font-bold tracking-wide">
                {userProfile.initials}
              </div>
            </div>
            <div className="mt-4 text-center">
              <h1 className="text-2xl font-semibold text-gray-900">{userProfile.name}</h1>
              <p className="text-sm text-gray-600">{userProfile.title}</p>
              <p className="text-xs text-gray-400 mt-1">{userProfile.location}</p>
            </div>
          </div>
          <div className="h-20" />
        </div>

        {/* Conditional Content */}
        {activeTab === "profile" && (
          <>
            <Card title="About">
              <p className="text-sm text-gray-700 leading-relaxed">
                Passionate full-stack developer focused on building clean, scalable, and high-quality web applications.
              </p>
            </Card>

            <Card title="Profile Information">
              <InfoRow label="Email" value={userProfile.email} />
              <InfoRow label="Username" value={userProfile.username} />
              <InfoRow label="Member Since" value={userProfile.memberSince} />
            </Card>

            <div className="flex flex-col space-y-3 max-w-xs">
              <PrimaryButton>Edit Profile</PrimaryButton>
              <GhostButton danger>Logout</GhostButton>
            </div>
          </>
        )}

        {activeTab === "settings" && (
          <Card title="Settings">
            <p className="text-gray-700">Settings content goes here...</p>
          </Card>
        )}

        {activeTab === "reset" && (
          <Card title="Reset Password">
            <p className="text-gray-700">Reset password form or instructions...</p>
          </Card>
        )}
      </main>
    </div>
  );
}

/* ---------------- Components ---------------- */
function Card({ title, children }) {
  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-md p-6 space-y-4">
      {title && <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">{title}</h2>}
      {children}
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900 truncate">{value}</span>
    </div>
  );
}

function PrimaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full py-3 rounded-xl bg-[#0a66c2] text-white font-semibold shadow-md transition duration-150 transform active:scale-95 hover:bg-[#004182]"
    >
      {children}
    </button>
  );
}

function GhostButton({ children, danger, onClick }) {
  const base = "w-full py-3 rounded-xl font-semibold transition duration-150 transform active:scale-95";
  const styles = danger
    ? "text-red-600 bg-red-50 hover:bg-red-100"
    : "text-gray-700 bg-gray-50 hover:bg-gray-100";

  return (
    <button onClick={onClick} className={`${base} ${styles}`}>
      {children}
    </button>
  );
}
