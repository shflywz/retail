import React, { useState, useRef, useEffect } from "react";
import Cropper from "react-easy-crop";
import ActionButtons from "@/Components/ActionButtons";
import InfoRow from "@/Components/InfoRow";
import Card from "@/Components/Card";
import Icon from "@mdi/react";
import * as mdiIcons from "@mdi/js";
import CustomSelect from "@/Components/CustomSelect";
import RadioGroup from "@/Components/RadioGroup";
import {Alert} from "@/Components/Alert";
import DatePicker from "@/Components/DatePicker";
import { loadSelectById } from "@/utils/loadSelectById";
import FullscreenLoader from "@/Components/FullscreenLoader";

export default function Profile({ user }) {
  const defaultUser = { coverColor: "bg-brand" };
  const userProfile = { ...defaultUser, ...(user?.profile || {}) };

  const [gender, setGender] = useState(userProfile.gender || "");

  const [activeTab, setActiveTab] = useState("biodata");
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);

  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const [cropModal, setCropModal] = useState(false);
  const [cropType, setCropType] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isInitialLoading, setIsInitialLoading] = useState(false);

  const [formData, setFormData] = useState({
    birthPlace: null,
    country: null,
    religion: null,
    marriage: null,
    placeCountry: null,
    region: null,
    district: null,
    subdistrict: null,
    village: null,
  });

  const [citiesCache, setCitiesCache] = useState({});

  const fetchCities = async (query, signal, extra = {}) => {
    if (extra.type == 'domicile') {
      if (!formData.placeCountry) {
        Alert("warning", "Silakan pilih Negara Tinggal sebelum memilih Kota / Kabupaten");
        return [];
      }
      if (!formData.region) {
        Alert("warning", "Silakan pilih Provinsi sebelum memilih Kota / Kabupaten");
        return [];
      }
    }
    const params = new URLSearchParams({ q: query, ...extra });
    const res = await fetch(`/district?${params}`, { signal });
    if (!res.ok) return [];
    return await res.json();
  };

  const fetchCountry = async (query, signal, extra = {}) => {
    const params = new URLSearchParams({ q: query, ...extra });

    const res = await fetch(`/country?${params}`, { signal });
    if (!res.ok) return [];
    return await res.json();
  };

  const fetchReligion = async (query, signal) => {
    const res = await fetch(`/religion?q=${query}`, { signal });
    return await res.json();
  };

  const fetchMarriage = async (query, signal) => {
    const res = await fetch(`/marriage?q=${query}`, { signal });
    return await res.json();
  };

  const fetchRegions = async (query, signal, extra = {}) => {
    if (!formData.placeCountry) {
      Alert("warning", "Silakan pilih Negara Tinggal sebelum memilih Provinsi");
      return [];
    }
    const params = new URLSearchParams({ q: query, ...extra });

    const res = await fetch(`/regions?${params}`, { signal });
    if (!res.ok) return [];
    return await res.json();
  };

  const fetchSubdistrict = async (query, signal, extra = {}) => {
    if (extra.type == 'domicile') {
      if (!formData.placeCountry) {
        Alert("warning", "Silakan pilih Negara Tinggal sebelum memilih Kecamatan");
        return [];
      }
      if (!formData.region) {
        Alert("warning", "Silakan pilih Provinsi sebelum memilih Kecamatan");
        return [];
      }
      if (!formData.district) {
        Alert("warning", "Silakan pilih Kota / Kabupaten sebelum memilih Kecamatan");
        return [];
      }
    }
    const params = new URLSearchParams({ q: query, ...extra });

    const res = await fetch(`/subdistrict?${params}`, { signal });
    if (!res.ok) return [];
    return await res.json();
  };

  const fetchVillage = async (query, signal, extra = {}) => {
    if (extra.type == 'domicile') {
      if (!formData.placeCountry) {
        Alert("warning", "Silakan pilih Negara Tinggal sebelum memilih Kelurahan");
        return [];
      }
      if (!formData.region) {
        Alert("warning", "Silakan pilih Provinsi sebelum memilih Kelurahan");
        return [];
      }
      if (!formData.district) {
        Alert("warning", "Silakan pilih Kota / Kabupaten sebelum memilih Kelurahan");
        return [];
      }
      if (!formData.subdistrict) {
        Alert("warning", "Silakan pilih Kecamatan sebelum memilih Kelurahan");
        return [];
      }
    }
    const params = new URLSearchParams({ q: query, ...extra });

    const res = await fetch(`/village?${params}`, { signal });
    if (!res.ok) return [];
    return await res.json();
  };

  const menuItems = [
    { key: "biodata", label: "Biodata", icon: mdiIcons.mdiAccount },
    { key: "family", label: "Keluarga", icon: mdiIcons.mdiAccountGroup },
    { key: "education", label: "Pendidikan", icon: mdiIcons.mdiSchool },
    { key: "work", label: "Pekerjaan", icon: mdiIcons.mdiBriefcase },
    { key: "settings", label: "Pengaturan", icon: mdiIcons.mdiCog },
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
    setIsInitialLoading(true);
  }, []);
  
  useEffect(() => {
    return () => {
      if (imageSrc) URL.revokeObjectURL(imageSrc);
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
      if (coverPreview) URL.revokeObjectURL(coverPreview);
    };
  }, [imageSrc, avatarPreview, coverPreview]);

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;

    const loaders = [
      { id: userProfile.birth_place, endpoint: "/district", field: "birthPlace" },
      { id: userProfile.nationality, endpoint: "/country", field: "country" },
      { id: userProfile.religion, endpoint: "/religion", field: "religion" },
      { id: userProfile.marital_status, endpoint: "/marriage", field: "marriage" },
      { id: userProfile.country, endpoint: "/country", field: "placeCountry" },
      { id: userProfile.province, endpoint: "/regions", field: "region" },
      { id: userProfile.city, endpoint: "/district", field: "district" },
      { id: userProfile.district, endpoint: "/subdistrict", field: "subdistrict" },
      { id: userProfile.village, endpoint: "/village", field: "village" },
    ];

    (async () => {
      try {
        const results = await Promise.all(
          loaders.map(async l => {
            if (!l.id) return null;

            const res = await loadSelectById({
              id: l.id,
              endpoint: l.endpoint,
              signal: controller.signal
            });

            return res ? { field: l.field, value: res } : null;
          })
        );

        if (!mounted) return;

        setFormData(prev => {
          const updated = { ...prev };
          results.forEach(r => {
            if (r) updated[r.field] = r.value;
          });
          return updated;
        });

      } catch (err) {
        console.error("Initial load error:", err);
      } finally {
        if (mounted) setIsInitialLoading(false);
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const [birthDate, setBirthDate] = useState(
    userProfile.tanggal_lahir ? new Date(userProfile.tanggal_lahir) : null
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitBiodata = async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        birthDate: formatDateDMY(birthDate),
        gender,
      };
      await fetch("/profile/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });
      alert("Profile berhasil diperbarui!");
    } catch (err) {
      console.error(err);
      alert("Gagal update profile");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <FullscreenLoader show={isInitialLoading} />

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
                className={`w-full flex items-center gap-3 text-left px-4 py-2 rounded-lg transition
                  ${activeTab === item.key ? "bg-brand text-white" : "text-gray-700 hover:bg-gray-100"}`}
              >
                <Icon path={item.icon} size={0.8} />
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
          {activeTab === "biodata" && (
            <div className="space-y-6">

              {/* PROFILE */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="text-lg font-semibold text-font-desc mb-6">
                  Informasi Pengguna
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                  <div className="form-field">
                    <label className="form-label text-font-body">Nama Lengkap</label>
                    <input
                      type="text"
                      defaultValue={userProfile.nama_lengkap}
                      className="form-underline"
                      placeholder="Nama Lengkap . . . . ."
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Nama Panggilan</label>
                    <input
                      type="text"
                      defaultValue={userProfile.nama_panggilan}
                      className="form-underline"
                      placeholder="Nama Panggilan  . . . . ."
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Email</label>
                    <input
                      type="email"
                      defaultValue={userProfile.email}
                      className="form-underline"
                      placeholder="Alamat Email  . . . . ."
                    />
                  </div>

                  <div className="form-field">
                    <RadioGroup
                      label="Jenis Kelamin"
                      name="gender"
                      options={[
                        { value: "M", label: "Laki-laki" },
                        { value: "F", label: "Perempuan" },
                      ]}
                      value={gender}
                      onChange={setGender}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Tempat Lahir</label>
                    <CustomSelect
                      async
                      loadOptions={fetchCities}
                      value={formData.birthPlace}
                      onChange={(val) =>
                        setFormData(prev => ({
                          ...prev,
                          birthPlace: val
                        }))
                      }
                      placeholder="Pilih Tempat Lahir"
                      noOptionsMessage={() => "Data tidak ditemukan"}
                      // isMulti={true}
                    />
                  </div>

                  <div className="form-field relative">
                    <DatePicker
                      mode="single"
                      value={birthDate}
                      onChange={setBirthDate}
                      label="Tanggal Lahir"
                      placeholder="Pilih Tanggal Lahir"
                      maxDate={new Date()}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Kewarganegaraan</label>
                    <CustomSelect
                      async
                      loadOptions={fetchCountry}
                      value={formData.country}
                      onChange={(val) =>
                        setFormData(prev => ({
                          ...prev,
                          country: val
                        }))
                      }
                      placeholder="Pilih Kewarganegaraan"
                      noOptionsMessage={() => "Data tidak ditemukan"}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Agama</label>
                    <CustomSelect
                      async
                      loadOptions={fetchReligion}
                      value={formData.religion}
                      onChange={(val) =>
                        setFormData(prev => ({
                          ...prev,
                          religion: val
                        }))
                      }
                      placeholder="Pilih Agama"
                      noOptionsMessage={() => "Data tidak ditemukan"}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Status Pernikahan</label>
                    <CustomSelect
                      async
                      loadOptions={fetchMarriage}
                      value={formData.marriage}
                      onChange={(val) =>
                        setFormData(prev => ({
                          ...prev,
                          marriage: val
                        }))
                      }
                      placeholder="Pilih Status Pernikahan"
                      noOptionsMessage={() => "Data tidak ditemukan"}
                    />
                  </div>
                  
                  <div className="form-field">
                    <label className="form-label text-font-body">Negara Tinggal</label>
                    <CustomSelect
                      async
                      loadOptions={(q,s) => fetchCountry(q, s, { type: "domicile" })}
                      value={formData.placeCountry}
                      onChange={(val) =>
                        setFormData(prev => ({
                          ...prev,
                          placeCountry: val,
                          region: null,
                          district: null,
                          subdistrict: null,
                          village: null
                        }))
                      }
                      placeholder="Pilih Negara Tinggal"
                      noOptionsMessage={() => "Data tidak ditemukan"}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Provinsi</label>
                    <CustomSelect
                      key={formData.placeCountry?.value || "no-country"}
                      async
                      loadOptions={(q,s) => fetchRegions(q, s, { type: "domicile", country: formData.placeCountry?.value})}
                      value={formData.region}
                      onChange={(val) =>
                        setFormData(prev => ({
                          ...prev,
                          region: val,
                          district: null,
                          subdistrict: null,
                          village: null
                        }))
                      }
                      placeholder="Pilih Provinsi"
                      noOptionsMessage={() => "Data tidak ditemukan"}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Kota / Kabupaten</label>
                    <CustomSelect
                      key={formData.region?.value || "no-region"}
                      async
                      loadOptions={(q,s) => fetchCities(q, s, { type: "domicile", country: formData.placeCountry?.value, region: formData.region?.value})}
                      value={formData.district}
                      onChange={(val) =>
                        setFormData(prev => ({
                          ...prev,
                          district: val,
                          subdistrict: null,
                          village: null
                        }))
                      }
                      placeholder="Pilih Kota / Kabupaten"
                      noOptionsMessage={() => "Data tidak ditemukan"}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Kecamatan</label>
                    <CustomSelect
                      key={formData.district?.value || "no-district"}
                      async
                      loadOptions={(q,s) => fetchSubdistrict(q, s, { type: "domicile", country: formData.placeCountry?.value, region: formData.region?.value, district: formData.district?.value})}
                      value={formData.subdistrict}
                      onChange={(val) =>
                        setFormData(prev => ({
                          ...prev,
                          subdistrict: val,
                          village: null
                        }))
                      }
                      placeholder="Pilih Kecamatan"
                      noOptionsMessage={() => "Data tidak ditemukan"}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Kelurahan</label>
                    <CustomSelect
                      key={formData.subdistrict?.value || "no-subdistrict"}
                      async
                      loadOptions={(q,s) => fetchVillage(q, s, { type: "domicile", country: formData.placeCountry?.value, region: formData.region?.value, district: formData.district?.value, subdistrict: formData.subdistrict?.value })}
                      value={formData.village}
                      onChange={(val) =>
                        setFormData(prev => ({
                          ...prev,
                          village: val
                        }))
                      }
                      placeholder="Pilih Kelurahan"
                      noOptionsMessage={() => "Data tidak ditemukan"}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Kode Pos</label>
                    <input
                      type="text"
                      defaultValue={userProfile.kode_pos}
                      className="form-underline"
                      placeholder="Kode Pos . . . . ."
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Alamat</label>
                    <textarea
                      rows={2}
                      defaultValue={userProfile.alamat}
                      className="form-underline"
                      placeholder="Alamat Lengkap . . . . ."
                    />
                  </div>

                </div>


                {/* ACTION */}
                <div className="mt-10 flex justify-end gap-3">
                    <div className="flex gap-3">
                      <ActionButtons
                        size="medium"
                        buttons={[
                          {
                            label: isSubmitting ? "Menyimpan Biodata..." : "Update Biodata",
                            onClick: submitBiodata,
                            disabled: isSubmitting,
                            color: "primary",
                            icon: mdiIcons.mdiContentSave,
                          },
                        ]}
                      />
                    </div>
                </div>

              </div>
            </div>
          )}

          {activeTab === "family" && (
            <div className="space-y-6">

              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="text-lg font-semibold text-font-desc mb-6">
                  Informasi Keluarga
                </h3>
              </div>

            </div>
          )}

          {activeTab === "education" && (
            <div className="space-y-6">

              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="text-lg font-semibold text-font-desc mb-6">
                  Riwayat Pendidikan
                </h3>
              </div>

            </div>
          )}

          {activeTab === "work" && (
            <div className="space-y-6">

              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="text-lg font-semibold text-font-desc mb-6">
                  Riwayat Pekerjaan
                </h3>
              </div>

            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-6">

              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="text-lg font-semibold text-font-desc mb-6">
                  Privasi & Akun
                </h3>
              </div>

            </div>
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
    </>
  );
}
