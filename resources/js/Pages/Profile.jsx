import React, { useState } from "react";
import PrimaryButton from "@/Components/PrimaryButton";
import InfoRow from "@/Components/InfoRow";
import Card from "@/Components/Card";
import Icon from "@mdi/react";
import * as mdiIcons from "@mdi/js";

export default function Profile({ user }) {
  const defaultUser = {
    name: "Dian Hadiyansah",
    title: "Fullstack Developer",
    location: "Kota Bandung, Indonesia",
    username: "@shflywz",
    memberSince: "January 2024",
    coverColor: "bg-brand",
  };

  const userProfile = { ...defaultUser, ...user.profile };
  const [activeTab, setActiveTab] = useState("biodata");

  const menuItems = [
    { key: "biodata", label: "Biodata" },
    { key: "family", label: "Informasi Keluarga" },
    { key: "education", label: "Riwayat Pendidikan" },
    { key: "work", label: "Deskripsi Pekerjaan" },
  ];

  const getInitials = (name = '') =>
        name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* ----- Sidebar ----- */}
      <aside className="w-64 bg-white shadow-md flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-full bg-brand text-white flex items-center justify-center text-3xl font-bold">
            {userProfile.avatar ? <img src={userProfile.avatar} alt={userProfile.email} className="w-full h-full object-cover" /> : getInitials(userProfile.email)}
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
                ${activeTab === item.key ? "bg-brand text-white" : "text-gray-700 hover:bg-gray-100"}`}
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
              <div className="w-full h-full rounded-full bg-brand text-white flex items-center justify-center text-4xl font-bold tracking-wide">
                {userProfile.avatar ? <img src={userProfile.avatar} alt={userProfile.email} className="w-full h-full object-cover" /> : getInitials(userProfile.email)}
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
        {activeTab === "biodata" && (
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
            </div>
          </>
        )}

        {activeTab === "family" && (
          <Card title="Settings">
            <p className="text-gray-700">Informasi Keluarga</p>
          </Card>
        )}

        {activeTab === "education" && (
          <Card title="Reset Password">
            <p className="text-gray-700">Riwayat Pendidikan</p>
          </Card>
        )}

        {activeTab === "work" && (
          <Card title="Reset Password">
            <p className="text-gray-700">Deskripsi Pekerjaan</p>
          </Card>
        )}
      </main>
    </div>
  );
}