import React, { useState, useRef, useEffect } from "react";
import Cropper from "react-easy-crop";
import PrimaryButton from "@/Components/PrimaryButton";
import InfoRow from "@/Components/InfoRow";
import Card from "@/Components/Card";
import Icon from "@mdi/react";
import * as mdiIcons from "@mdi/js";
import CustomSelect from "@/Components/CustomSelect";

export default function Profile({ user }) {
  const defaultUser = { coverColor: "bg-brand" };
  const userProfile = { ...defaultUser, ...(user?.profile || {}) };

  const [activeTab, setActiveTab] = useState("biodata");
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);

  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const [cropModal, setCropModal] = useState(false);
  const [cropType, setCropType] = useState(null); // avatar | cover
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const roleOptions = [
    { value: "user", label: "User" },
    { value: "admin", label: "Admin" },
    { value: "manager", label: "Manager" },
  ];

  // const [role, setRole] = React.useState([])
  const [role, setRole] = React.useState(null);

  const menuItems = [
    { key: "biodata", label: "Biodata" },
    { key: "family", label: "Informasi Keluarga" },
    { key: "education", label: "Riwayat Pendidikan" },
    { key: "work", label: "Deskripsi Pekerjaan" },
  ];

  const getInitials = (name = "") =>name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  const pickAvatar = () => avatarInputRef.current.click();
  const pickCover = () => coverInputRef.current.click();

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCropType("avatar");
    setImageSrc(URL.createObjectURL(file));
    setCropModal(true);
    e.target.value = null;
  };

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCropType("cover");
    setImageSrc(URL.createObjectURL(file));
    setCropModal(true);
    e.target.value = null;
  };

  const onCropComplete = (_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  };

  const createImage = (url) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.addEventListener("load", () => resolve(img));
      img.addEventListener("error", reject);
      img.src = url;
    });

  const getCroppedImg = async () => {
    const image = await createImage(imageSrc);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = croppedAreaPixels.width;
    canvas.height = croppedAreaPixels.height;

    ctx.drawImage(
      image,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      croppedAreaPixels.width,
      croppedAreaPixels.height
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) return resolve(null);

        const file = new File([blob], `${cropType}.jpg`, {
          type: "image/jpeg",
        });

        resolve(file);
      }, "image/jpeg");
    });
  };

  const applyCrop = async () => {
    if (!croppedAreaPixels) return;

    const file = await getCroppedImg();
    if (!file) return;

    const formData = new FormData();
    formData.append(cropType, file);

    try {
      await fetch("/profile/avatar", {
        method: "POST",
        body: formData, 
        credentials: "include",
        headers: {
          "X-CSRF-TOKEN": window.parent.document.querySelector('meta[name="isovatechRetail"]')?.content,
          "Accept": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
      });

      const previewURL = URL.createObjectURL(file);

      if (cropType === "avatar") {
        if (avatarPreview) URL.revokeObjectURL(avatarPreview);
        setAvatarPreview(previewURL);
      } else {
        if (coverPreview) URL.revokeObjectURL(coverPreview);
        setCoverPreview(previewURL);
      }

      setCropModal(false);
      setZoom(1);
      setCrop({ x: 0, y: 0 });

    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload gagal");
    }
  };
  
  useEffect(() => {
    return () => {
      if (imageSrc) URL.revokeObjectURL(imageSrc);
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
      if (coverPreview) URL.revokeObjectURL(coverPreview);
    };
  }, [imageSrc, avatarPreview, coverPreview]);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-20 h-20 group">
            <div className="w-full h-full rounded-full bg-brand text-white flex items-center justify-center text-3xl font-bold overflow-hidden">
              {avatarPreview || userProfile.foto_profil ? (
                <img
                  src={avatarPreview || userProfile.foto_profil}
                  className="w-full h-full object-cover"
                />
              ) : (
                getInitials(userProfile.email)
              )}
            </div>
          </div>

          <h2 className="mt-4 text-lg font-semibold text-gray-900">
            {(userProfile.gelar_depan ?? "") +
              " " +
              userProfile.nama_lengkap +
              " " +
              (userProfile.gelar_belakang ?? "")}
          </h2>
          <p className="text-sm text-gray-500">
            {userProfile.title ?? "jabatan"}
          </p>
        </div>

        <nav className="flex flex-col space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`w-full text-left px-4 py-2 rounded-lg transition
                ${
                  activeTab === item.key
                    ? "bg-brand text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto h-screen p-6 space-y-6">
        {/* Cover + Avatar */}
        <div className="relative overflow-hidden rounded-2xl shadow-md">
          <div className="relative aspect-[3/1] w-full">
            {coverPreview || userProfile.foto_sampul ? (
                <img
                  src={coverPreview || userProfile.foto_sampul}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className={`absolute inset-0 bg-gradient-to-r ${userProfile.coverColor}`} />
              )}
          
              <button
                onClick={pickCover}
                className="absolute top-3 right-3 bg-white/60 hover:bg-white/90 backdrop-blur
                            shadow rounded-full p-2 transition opacity-70 hover:opacity-100"
              >
              <Icon path={mdiIcons.mdiPencil} size={0.8} />
            </button>
          </div>

          {/* avatar besar */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-16 flex flex-col items-center">
            <div className="relative w-32 h-32 rounded-full bg-white p-1 shadow-xl group">
              <div className="w-full h-full rounded-full bg-brand text-white flex items-center justify-center text-4xl font-bold overflow-hidden">
                {avatarPreview || userProfile.foto_profil ? (
                  <img
                    src={avatarPreview || userProfile.foto_profil}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  getInitials(userProfile.email)
                )}
              </div>

              <button
                onClick={pickAvatar}
                className="absolute bottom-1 right-1 bg-white/70 backdrop-blur rounded-full p-2 shadow
                           opacity-70 group-hover:opacity-100 transition"
              >
                <Icon path={mdiIcons.mdiPencil} size={0.7} />
              </button>
            </div>

            <div className="mt-4 text-center">
              <h1 className="text-2xl font-semibold text-gray-900">
                {userProfile.nama_lengkap}
              </h1>
              <p className="text-sm text-gray-600">
                {userProfile.title ?? "jabatan"}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {userProfile.tempat_lahir}
              </p>
            </div>
          </div>

          <div className="h-20" />
        </div>

        {/* Tabs */}
        {/* {activeTab === "biodata" && (
          <>
            <Card title="About">
              <p className="text-sm text-gray-700 leading-relaxed">
                Passionate full-stack developer focused on building clean,
                scalable, and high-quality web applications.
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
        )} */}

        {activeTab === "biodata" && (
          <div className="space-y-6">

            {/* ABOUT */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">
                About
              </h3>

              <textarea
                rows={4}
                defaultValue="Passionate full-stack developer focused on building clean, scalable, and high-quality web applications."
                className="form-underline"
              />
            </div>



            {/* PROFILE */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-6">
                Informasi Pengguna
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <div className="form-field">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    defaultValue={userProfile.email}
                    className="form-underline"
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    defaultValue={userProfile.username}
                    className="form-underline"
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    defaultValue={userProfile.nama_lengkap}
                    className="form-underline"
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Birth Place</label>
                  <input
                    type="text"
                    defaultValue={userProfile.tempat_lahir}
                    className="form-underline"
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Role</label>
                  <CustomSelect
                    value={role}
                    onChange={setRole}
                    options={roleOptions}
                    placeholder="Pilih Role"
                    // isMulti={true}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Member Since</label>
                  <input
                    type="date"
                    defaultValue={userProfile.memberSince}
                    className="form-underline"
                  />
                </div>

              </div>


              {/* CHECKBOX */}
              <div className="mt-8">
                <label className="form-label mb-3 block">
                  Preferences
                </label>

                <div className="flex flex-wrap gap-6 text-sm">

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-[var(--iv-action-primary)]" />
                    Email Notification
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-[var(--iv-action-primary)]" />
                    Show Profile Publicly
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-[var(--iv-action-primary)]" />
                    Enable 2FA
                  </label>

                </div>
              </div>


              {/* ACTION */}
              <div className="mt-10 flex justify-end gap-3">

                <button
                  type="button"
                  className="px-5 py-2.5 rounded-xl border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-100 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[var(--iv-action-primary)] text-white text-sm font-semibold shadow-sm hover:shadow transition active:scale-95"
                >
                  Save Changes
                </button>

              </div>

            </div>
          </div>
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

        <input type="file" accept="image/*" ref={avatarInputRef} className="hidden" onChange={handleAvatarChange} />
        <input type="file" accept="image/*" ref={coverInputRef} className="hidden" onChange={handleCoverChange} />
      </main>

      {/* Crop Modal */}
      {cropModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[420px]">
            <div className="relative w-full h-72">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={cropType === "avatar" ? 1 : 3}
                cropShape={cropType === "avatar" ? "round" : "rect"}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>

            <div className="mt-5 space-y-3">
              <input
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) => setZoom(e.target.value)}
                className="w-full"
              />

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setCropModal(false)}
                  className="px-4 py-2 rounded-lg bg-gray-200"
                >
                  Batal
                </button>

                <button
                  onClick={applyCrop}
                  className="px-4 py-2 rounded-lg bg-brand text-white"
                >
                  Simpan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
