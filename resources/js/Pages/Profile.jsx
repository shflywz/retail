import React, { useState, useRef, useEffect } from "react";
import Cropper from "react-easy-crop";
import ActionButtons from "@/Components/ActionButtons";
import ActionButtonsCircle from "@/Components/ActionButtonsCircle";
import InfoRow from "@/Components/InfoRow";
import Card from "@/Components/Card";
import Icon from "@mdi/react";
import * as mdiIcons from "@mdi/js";
import CustomSelect from "@/Components/CustomSelect";
import RadioGroup from "@/Components/RadioGroup";
import { Alert, Confirm, Toast } from "@/Components/Alert";
import DatePicker from "@/Components/DatePicker";
import { loadSelectById } from "@/utils/loadSelectById";
import FullscreenLoader from "@/Components/FullscreenLoader";

export default function Profile({ user }) {
  const defaultUser = { coverColor: "bg-brand" };
  const [userProfile, setUserProfile] = useState({
    ...defaultUser,
    ...(user?.profile || {})
  });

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
    level: null,
    levelPosition: null,
    selectedPosition: null,
  });

  const [citiesCache, setCitiesCache] = useState({});
  
  const fetchJobs = async (query, signal, extra = {}) => {
    const params = new URLSearchParams({ q: query, ...extra });
    const res = await fetch(`/jobs?${params}`, { signal });
    if (!res.ok) return [];
    return await res.json();
  };

  const fetchJobsLevel = async (query, signal, extra = {}) => {
    const params = new URLSearchParams({ q: query, ...extra });
    const res = await fetch(`/jobs_levels?${params}`, { signal });
    if (!res.ok) return [];
    return await res.json();
  };

  const fetchJobsPosition = async (query, signal, extra = {}) => {
    const params = new URLSearchParams({ q: query, ...extra });

    const res = await fetch(`/jobs_positions?${params}`, { signal });
    if (!res.ok) return [];
    return await res.json();
  };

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
    { key: "document", label: "Dokumen", icon: mdiIcons.mdiFile },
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
          "X-CSRF-TOKEN": window.parent.document.querySelector('meta[name="csrf-token"]')?.content,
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

  useEffect(() => {
    if (activeTab === 'document') {
      loadSignedUrls();
    }
  }, [activeTab]);

  const [birthDate, setBirthDate] = useState(
    userProfile.tanggal_lahir ? new Date(userProfile.tanggal_lahir) : null
  );

  // ----- FAMILY DATA -----
  const familyTypes = ["father", "mother", "spouse", "brother", "children"];

  const familyLabels = {
    father: "Ayah",
    mother: "Ibu",
    spouse: "Suami / Istri",
    brother: "Saudara",
    sister: "Saudara",
    children: "Anak"
  };

  const createEmptyFamilyMember = (gender = "M") => ({
    id: crypto.randomUUID(),
    email: "",
    notes: "",
    phone: "",
    gender,
    fullname: "",
    is_alive: true,
    birth_date: "",
    occupation: "",
  });

  const [familyData, setFamilyData] = useState(() => {
    if (!userProfile?.data_keluarga) {
      return familyTypes.reduce((acc, t) => ({ ...acc, [t]: [] }), {});
    }

    try {
      const db = JSON.parse(userProfile.data_keluarga);
      return familyTypes.reduce((acc, type) => {
        acc[type] = (db[type] || []).map(m => ({
          id: crypto.randomUUID(),
          email: m.email || "",
          notes: m.notes || "",
          phone: m.phone || "",
          gender: m.gender || "M",
          fullname: m.fullname || "",
          is_alive: m.is_alive ?? true,
          birth_date: m.birth_date || "",
          occupation: m.occupation || ""
        }));
        return acc;
      }, {});
    } catch {
      return familyTypes.reduce((acc, t) => ({ ...acc, [t]: [] }), {});
    }
  });

  const addFamilyMember = (type, gender = "M") => {
    setFamilyData(prev => ({
      ...prev,
      [type]: [...prev[type], createEmptyFamilyMember(gender)]
    }));
  };

  const updateFamilyMember = (type, id, field, value) => {
    setFamilyData(prev => ({
      ...prev,
      [type]: prev[type].map(m => m.id === id ? { ...m, [field]: value } : m)
    }));
  };

  const removeFamilyMember = (type, id) => {
    setFamilyData(prev => ({
      ...prev,
      [type]: prev[type].filter(m => m.id !== id)
    }));
  };

  // ----- EDUCATION DATA -----
  const educationTypes = ["elementary","junior","senior","diploma","bachelor","master","doctorate","course","certification"];
  const educationLabels = {
    elementary: "SD",
    junior: "SMP",
    senior: "SMA",
    diploma: "Diploma",
    bachelor: "Sarjana",
    master: "Magister",
    doctorate: "Doktor",
    course: "Kursus",
    certification: "Sertifikasi"
  };

  const createEmptyEducation = () => ({
    id: crypto.randomUUID(),
    institution: "",
    degree: "",
    major: "",
    start_year: "",
    end_year: "",
    gpa: "",
    notes: "",
    certificate_url: "",
    is_graduated: true
  });

  const [educationData, setEducationData] = useState(() => {
    if (!userProfile?.data_pendidikan) return educationTypes.reduce((acc, t) => ({ ...acc, [t]: [] }), {});

    try {
      const db = JSON.parse(userProfile.data_pendidikan);
      return educationTypes.reduce((acc, type) => {
        acc[type] = (db[type] || []).map(e => ({
          id: crypto.randomUUID(),
          institution: e.institution || "",
          degree: e.degree || "",
          major: e.major || "",
          start_year: e.start_year || "",
          end_year: e.end_year || "",
          gpa: e.gpa ?? "",
          notes: e.notes || "",
          certificate_url: e.certificate_url || "",
          is_graduated: e.is_graduated ?? true
        }));
        return acc;
      }, {});
    } catch {
      return educationTypes.reduce((acc, t) => ({ ...acc, [t]: [] }), {});
    }
  });

  const addEducation = (type) => {
    setEducationData(prev => ({
      ...prev,
      [type]: [...prev[type], createEmptyEducation()]
    }));
  };

  const updateEducation = (type, id, field, value) => {
    setEducationData(prev => ({
      ...prev,
      [type]: prev[type].map(e => e.id === id ? { ...e, [field]: value } : e)
    }));
  };

  const removeEducation = (type, id) => {
    setEducationData(prev => ({
      ...prev,
      [type]: prev[type].filter(e => e.id !== id)
    }));
  };

  // ----- WORK DATA -----
  const workTypes = ["past","current","freelance","internship"];
  const workLabels = {
    current: "Pekerjaan Saat Ini",
    past: "Riwayat Pekerjaan",
    freelance: "Freelance",
    internship: "Magang"
  };

  const createEmptyWork = () => ({
    id: crypto.randomUUID(),
    company: "",
    position: "",
    location: "",
    supervisor: "",
    reference_phone: "",
    start_date: "",
    end_date: "",
    salary: "",
    currency: "IDR",
    employment_type: "",
    description: "",
    notes: ""
  });

  const [workData, setWorkData] = useState(() => {
    if (!userProfile?.data_pekerjaan) return workTypes.reduce((acc, t) => ({ ...acc, [t]: [] }), {});

    try {
      const db = JSON.parse(userProfile.data_pekerjaan);
      return workTypes.reduce((acc, type) => {
        acc[type] = (db[type] || []).map(w => ({
          id: crypto.randomUUID(),
          company: w.company || "",
          position: w.position || "",
          location: w.location || "",
          supervisor: w.supervisor || "",
          reference_phone: w.reference_phone || "",
          start_date: w.start_date || "",
          end_date: w.end_date || "",
          salary: w.salary ?? "",
          currency: w.currency || "IDR",
          employment_type: w.employment_type || "",
          employment_typeId: w.employment_typeId || "",
          employment_position: w.employment_position || "",
          description: w.description || "",
          notes: w.notes || ""
        }));
        return acc;
      }, {});
    } catch {
      return workTypes.reduce((acc, t) => ({ ...acc, [t]: [] }), {});
    }
  });

  const addWork = (type) => {
    setWorkData(prev => ({ ...prev, [type]: [...prev[type], createEmptyWork()] }));
  };

  const updateWork = (type, id, field, value) => {
    setWorkData(prev => ({
      ...prev,
      [type]: prev[type].map(w => w.id === id ? { ...w, [field]: value } : w)
    }));
  };

  const removeWork = (type, id) => {
    setWorkData(prev => ({ ...prev, [type]: prev[type].filter(w => w.id !== id) }));
  };

  // ----- DOCUMENT DATA -----
  const documentTypes = ["identity","passport","npwp","custom"];
  const documentLabels = {
    identity: "Identitas",
    passport: "Paspor",
    npwp: "NPWP",
    custom: "Dokumen Lain"
  };

  const createEmptyDocument = () => ({
    id: crypto.randomUUID(),
    type: "",
    name: "",
    number: "",
    country: "",
    issued_date: "",
    expired_date: "",
    file_url: "",
    file_type: "",
    notes: ""
  });

  const [documentData, setDocumentData] = useState(() => {
    if (!userProfile?.data_dokumen) return documentTypes.reduce((acc, t) => ({ ...acc, [t]: [] }), {});

    try {
      const db = JSON.parse(userProfile.data_dokumen);
      return documentTypes.reduce((acc, type) => {
        let items = db[type] || [];
        if (!Array.isArray(items)) items = [items];

        acc[type] = items.map(d => ({
          id: d.id || crypto.randomUUID(), // pakai ID asli jika ada
          type: d.type || "",
          name: d.name || "",
          number: d.number || "",
          country: d.country || "",
          issued_date: d.issued_date || "",
          expired_date: d.expired_date || "",
          file_url: d.file_url || "",
          file_url_signed: d.file_url_signed || "",
          file_type: d.file_type || "",
          notes: d.notes || ""
        }));

        return acc;
      }, {});
    } catch {
      return documentTypes.reduce((acc, t) => ({ ...acc, [t]: [] }), {});
    }
  });

  const [documentFiles, setDocumentFiles] = useState({});

  const addDocument = (type) => {
    setDocumentData(prev => ({
      ...prev,
      [type]: [
        ...prev[type],
        createEmptyDocument() // pastikan panggil fungsi
      ]
    }));
  };

  const removeDocument = (type, id) => {
    setDocumentFiles(prev => {
      const copy = { ...prev };
      delete copy[`${type}-${id}`];
      return copy;
    });

    setDocumentData(prev => ({
      ...prev,
      [type]: prev[type].filter(d => d.id !== id)
    }));
  };

  const handleFileUpload = (type, id, file) => {
    // Daftar tipe yang diizinkan
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      Alert('error', 'Tipe file tidak didukung. Gunakan JPG, JPEG, PNG, atau PDF.');
      return;
    }

    setDocumentFiles(prev => ({ ...prev, [`${type}-${id}`]: file }));
    setDocumentData(prev => ({
      ...prev,
      [type]: prev[type].map(d => d.id === id
        ? { ...d, file_url: URL.createObjectURL(file), file_url_signed: null, file_type: file.type }
        : d
      )
    }));
  };

  const removeFile = (type, id) => {
    setDocumentFiles(prev => {
      const copy = { ...prev };
      delete copy[`${type}-${id}`];
      return copy;
    });

    setDocumentData(prev => ({
      ...prev,
      [type]: prev[type].map(d => d.id === id ? { ...d, file_url: "", file_url_signed: "", file_type: "" } : d)
    }));
  };

  const updateDocument = (type, id, field, value) => {
    setDocumentData(prev => ({
      ...prev,
      [type]: prev[type].map(doc =>
        doc.id === id
          ? { ...doc, [field]: value } // update field tertentu
          : doc
      )
    }));
  };

  const loadSignedUrls = async () => {
    const promises = [];
    const newDocData = JSON.parse(JSON.stringify(documentData)); // deep copy

    Object.entries(documentData).forEach(([type, docs]) => {
      docs.forEach(doc => {
        if (doc.file_url && !doc.file_url_signed) {
          promises.push(
            fetch(`/profile/document/getsignedurl?path=${encodeURIComponent(doc.file_url)}`, {
              credentials: 'include',
              headers: {
                'X-CSRF-TOKEN': window.parent.document.querySelector('meta[name="csrf-token"]')?.content,
              }
            })
            .then(async res => {
              if (!res.ok) {
                const text = await res.text();
                throw new Error(text);
              }
              return res.json();
            })
            .then(data => {
              if (data.signed_url) {
                const index = newDocData[type].findIndex(d => d.id === doc.id);
                if (index !== -1) {
                  newDocData[type][index].file_url_signed = data.signed_url;
                }
              }
            })
            .catch(err => console.error('Gagal load signed URL untuk', doc.file_url, err))
          );
        }
      });
    });

    await Promise.allSettled(promises);
    setDocumentData(newDocData);
  };

  const formatDateDMY = (date) => {
    if (!date) return null;

    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const buildPayload = () => {
    const pick = (obj, key) => obj?.[key] ?? null;
    const pickVal = (obj) => obj?.value ?? null;
    const pickInsert = (obj) => obj?.valueInsert ?? null;

    switch (activeTab) {

      case "biodata":
        return {
          type: "biodata",
          data: {

            // ===== STRING COLUMN =====
            fullname: pick(userProfile, "nama_lengkap"),
            nickname: pick(userProfile, "nama_panggilan"),
            phone: pick(userProfile, "telepon"),
            mobile: pick(userProfile, "no_hp"),
            postal_code: pick(userProfile, "kode_pos"),
            address: pick(userProfile, "alamat"),

            title_prefix: pick(userProfile, "title_prefix"),
            title_suffix: pick(userProfile, "title_suffix"),
            blood_type: pick(userProfile, "gol_darah"),
            bio: pick(userProfile, "bio"),

            // ===== SELECT → FK INTEGER =====
            birth_place: pickInsert(formData.birthPlace),
            nationality: pickVal(formData.country),
            religion: pickVal(formData.religion),
            marital_status: pickVal(formData.marriage),

            country: pickVal(formData.placeCountry),
            province: pickInsert(formData.region),
            city: pickInsert(formData.district),
            district: pickInsert(formData.subdistrict),
            village: pickInsert(formData.village),

            // ===== SPECIAL =====
            birth_date: birthDate ? formatDateDMY(birthDate) : null,
            gender: gender ?? null,
          }
        };


      case "family":
        return {
          type: "family",
          data: familyData ?? []
        };

      case "education":
        return {
          type: "education",
          data: educationData ?? []
        };

      case "work":
        return {
          type: "work",
          data: workData ?? []
        };

      case "document":
        return {
          type: "document",
          data: documentData ?? []
        };

      default:
        return null;
    }
  };

  const submitBiodata = async () => {
    const confirmed = await Confirm({
      title: "Simpan Perubahan Data ?",
      html: "Pastikan data-data yang diinput telah benar, klik <b>Simpan</b> untuk melanjutkan proses.",
      confirmButtonText: "Simpan",
      cancelButtonText: "Batal",
    });
    if (!confirmed) return;

    setIsSubmitting(true);

    try {
      let payload;

      if (activeTab === "document") {
        const uploadTasks = [];

        // Cek CSRF token
        const csrfToken = window.parent.document.querySelector('meta[name="csrf-token"]')?.content;
        if (!csrfToken) {
          throw new Error('CSRF token tidak ditemukan');
        }

        Object.entries(documentData).forEach(([type, docs]) => {
          docs.forEach(doc => {
            const fileKey = `${type}-${doc.id}`;
            const file = documentFiles[fileKey];
            if (file) {
              const formData = new FormData();
              formData.append('file', file);
              formData.append('type', type);
              formData.append('doc_id', doc.id);

              uploadTasks.push(
                fetch('/profile/document', {
                  method: 'POST',
                  credentials: 'include',
                  headers: {
                    'X-CSRF-TOKEN': csrfToken,
                  },
                  body: formData,
                })
                .then(async res => {
                  const text = await res.text();
                  console.log('Upload response text:', text);
                  if (!res.ok) {
                    // Coba parse error dari JSON
                    try {
                      const errData = JSON.parse(text);
                      throw new Error(errData.error || errData.message || 'Upload gagal');
                    } catch {
                      throw new Error(text || 'Upload gagal');
                    }
                  }
                  try {
                    return JSON.parse(text);
                  } catch (e) {
                    console.error('Gagal parse JSON. Response:', text);
                    throw new Error('Server tidak mengembalikan JSON. Lihat console.');
                  }
                })
                .then(data => ({ id: doc.id, signedUrl: data.url, path: data.path }))
                .catch(err => {
                  console.error(`Upload error untuk dokumen ${doc.id}:`, err);
                  Alert('error', `Gagal upload file: ${err.message}`);
                  return null; // Tandai gagal
                })
              );
            }
          });
        });

        // Gunakan Promise.allSettled agar tidak mengganggu task lain
        const results = await Promise.allSettled(uploadTasks);
        const successfulUploads = results
          .filter(r => r.status === 'fulfilled' && r.value !== null)
          .map(r => r.value);

        // Jika tidak ada yang berhasil sama sekali, hentikan proses
        if (successfulUploads.length === 0 && uploadTasks.length > 0) {
          throw new Error('Tidak ada file yang berhasil diupload');
        }

        const signedUrlMap = new Map(successfulUploads.map(r => [r.id, r.signedUrl]));
        const pathMap = new Map(successfulUploads.map(r => [r.id, r.path]));

        const updatedDocumentData = {};
        Object.entries(documentData).forEach(([type, docs]) => {
          updatedDocumentData[type] = docs.map(doc => {
            if (signedUrlMap.has(doc.id)) {
              return {
                ...doc,
                file_url: pathMap.get(doc.id),
                file_url_signed: signedUrlMap.get(doc.id),
                file_type: doc.file?.type || doc.file_type,
              };
            }
            return doc;
          });
        });

        payload = {
          type: "document",
          data: updatedDocumentData,
        };

        var newDocData = updatedDocumentData;
        var uploadedIds = new Set(signedUrlMap.keys());
      } else {
        payload = buildPayload();
        if (!payload) {
          throw new Error("Data belum lengkap");
        }
      }

      // Kirim data utama ke server
      const res = await fetch("/profile", {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-Requested-With": "XMLHttpRequest",
          "X-CSRF-TOKEN": window.parent.document.querySelector('meta[name="csrf-token"]')?.content,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.message || "Request gagal");
      }

      // Jika sukses dan tab document, perbarui state
      if (activeTab === "document") {
        setDocumentData(newDocData);
        setDocumentFiles(prev => {
          const next = { ...prev };
          uploadedIds.forEach(id => {
            Object.keys(next).forEach(key => {
              if (key.endsWith(`-${id}`)) delete next[key];
            });
          });
          return next;
        });

        Object.values(documentData).forEach(docs => {
          docs.forEach(doc => {
            if (uploadedIds.has(doc.id) && doc.file_url?.startsWith("blob:")) {
              URL.revokeObjectURL(doc.file_url);
            }
          });
        });

        // Muat ulang signed URL untuk dokumen yang mungkin belum punya
        loadSignedUrls();
      }

      await Alert("success", { html: "Data berhasil <b>diperbarui</b>!" });
    } catch (err) {
      console.error(err);
      await Alert("error", { html: err.message || "Gagal update data" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const allDegrees = Object.values(educationData).flatMap(entries =>
    entries.map(e => e.degree).filter(Boolean)
  );
  const degreesString = allDegrees.length > 0 ? ', ' + allDegrees.join(', ') : '';

  // Ambil data pekerjaan saat ini dari workData
  const currentJobs = workData.current || [];

  // Buat array deskripsi pekerjaan (misal: "Manager - Marketing")
  const jobDescriptions = currentJobs.map(job => {
    const position = job.employment_position || job.position || '';
    const type = job.employment_type || job.type || '';
    // Gabungkan jabatan dan posisi, misal "Manager (Marketing)" atau "Manager - Marketing"
    if (type && position) return `${type} - ${position}`;
    if (type) return type;
    if (position) return position;
    return '';
  }).filter(Boolean);

  // Gabungkan dengan koma jika ada lebih dari satu
  const currentJobString = jobDescriptions.length > 0 ? jobDescriptions.join(', ') : '';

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
                (degreesString ?? "")}
            </h2>
            <p className="text-sm text-gray-500">
              {currentJobString ?? ""}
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
          <div className="relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-[28px] border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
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
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-0 flex flex-col items-center">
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
            </div>

            <div className="h-20" />
          </div>

          {/* Tabs */}
          {activeTab === "biodata" && (
            <div className="space-y-8">

              {/* PROFILE */}
              <div className="bg-white/80 backdrop-blur-xl rounded-[28px] border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-8">
                <h3 className="text-2xl font-semibold text-font-header mb-8 tracking-tight">
                  Informasi Pengguna
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                  <div className="form-field">
                    <label className="form-label text-font-body">Nama Lengkap</label>
                    <input
                      type="text"
                      onChange={e =>
                        setUserProfile(prev => ({
                          ...prev,
                          nama_lengkap: e.target.value,
                        }))
                      }
                      value={userProfile.nama_lengkap || ""}
                      className="form-underline"
                      placeholder="Nama Lengkap . . . . ."
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Nama Panggilan</label>
                    <input
                      type="text"
                      className="form-underline"
                      placeholder="Nama Panggilan  . . . . ."
                      value={userProfile.nama_panggilan || ""}
                      onChange={(e)=>
                        setUserProfile(prev => ({
                          ...prev,
                          nama_panggilan: e.target.value
                        }))
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Ho. HP</label>
                    <input
                      type="text"
                      value={userProfile.no_hp ?? ""}
                      onChange={(e) => {
                        const onlyNums = e.target.value.replace(/\D/g, "");
                        setUserProfile({ ...userProfile, no_hp: onlyNums });
                      }}
                      className="form-underline"
                      placeholder="Nomor Handphone . . . . ."
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label text-font-body">Email</label>
                    <input
                      type="email"
                      onChange={e =>
                        setUserProfile(prev => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      value={userProfile.email || ""}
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

                  <div className="form-field">
                    <DatePicker
                      mode="single"
                      value={formatDateDMY(birthDate)}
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
                      onChange={e =>
                        setUserProfile(prev => ({
                          ...prev,
                          kode_pos: e.target.value,
                        }))
                      }
                      value={userProfile.kode_pos || ""}
                      className="form-underline"
                      placeholder="Kode Pos . . . . ."
                    />
                  </div>

                  <div className="form-field lg:col-span-2">
                    <label className="form-label text-font-body">Alamat</label>
                    <textarea
                      rows={2}
                      onChange={e =>
                        setUserProfile(prev => ({
                          ...prev,
                          alamat: e.target.value,
                        }))
                      }
                      value={userProfile.alamat || ""}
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
            <div className="space-y-8">

              <div className="bg-white/80 backdrop-blur-xl rounded-[28px] border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-8">

                <h3 className="text-2xl font-semibold text-font-header mb-8 tracking-tight">
                  Informasi Keluarga
                </h3>

                {Object.entries(familyData).map(([type, members]) => (
                  <section key={type} className="mb-12">

                    {/* header */}
                    <div className="flex items-center justify-between mb-6">

                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 text-sm font-semibold shadow-inner">
                          {familyLabels[type]?.charAt(0)}
                        </div>

                        <h4 className="text-lg font-semibold text-font-header capitalize tracking-tight">
                          {familyLabels[type]}
                        </h4>
                      </div>

                      <ActionButtonsCircle
                        icon={mdiIcons.mdiPlus}
                        bg="bg-gray-100"
                        color="text-font-header"
                        hover="hover:bg-gray-300 hover:text-white"
                        size="xs"
                        onClick={() => addFamilyMember(type)}
                      />
                    </div>

                    {members.length === 0 && (
                      <div className="text-sm text-font-placeholder italic px-2">
                        Belum ada data
                      </div>
                    )}

                    <div className="space-y-5">

                      {members.map((m, i) => (
                        <div
                          key={i}
                          className="group rounded-2xl bg-white border border-gray-200 shadow-sm p-6 transition hover:shadow-md"
                        >

                          {/* top */}
                          <div className="flex justify-between items-center mb-5">
                            <span className="text-sm font-semibold text-gray-400">
                              #{i + 1}
                            </span>

                            <button
                              onClick={() => removeFamilyMember(type, m.id)}
                              className="text-xs font-medium text-red-500 opacity-0 group-hover:opacity-100 transition"
                            >
                              Hapus
                            </button>
                          </div>


                          {/* grid */}
                          <div className="grid md:grid-cols-2 gap-x-6 gap-y-5">

                            <div className="form-field">
                              <label className="form-label text-font-body">Nama Lengkap</label>
                              <input
                                type="text"
                                className="form-underline"
                                placeholder="Nama Lengkap  . . . . ."
                                value={m.fullname}
                                onChange={e=>updateFamilyMember(type,m.id,"fullname",e.target.value)}
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Email</label>
                              <input
                                type="text"
                                className="form-underline"
                                placeholder="Alamat Email  . . . . ."
                                value={m.email || ""}
                                onChange={e=>updateFamilyMember(type,m.id,"email",e.target.value)}
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">No. Handphone</label>
                              <input
                                type="text"
                                className="form-underline"
                                placeholder="No. Handphone  . . . . ."
                                value={m.phone || ""}
                                onChange={e=>updateFamilyMember(type,m.id,"phone",e.target.value)}
                              />
                            </div>

                            <div className="form-field relative">
                              <DatePicker
                                mode="single"
                                value={m.birth_date || ""}
                                onChange={e=>updateFamilyMember(type,m.id,"birth_date",e.target.value)}
                                label="Tanggal Lahir"
                                placeholder="Pilih Tanggal Lahir"
                                maxDate={new Date()}
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Pekerjaan</label>
                              <CustomSelect
                                async
                                loadOptions={fetchJobs}
                                value={m.occupation ? { label: m.occupation, value: m.occupationId } : null}
                                onChange={(selected) =>
                                  updateFamilyMember(type, m.id, "occupation", selected ? selected.label : "")
                                }
                                placeholder="Pilih Pekerjaan"
                                noOptionsMessage={() => "Data tidak ditemukan"}
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Gender</label>
                              <CustomSelect
                                options={[
                                  { value: 'M', label: 'Laki-laki' },
                                  { value: 'F', label: 'Perempuan' }
                                ]}
                                value={m.gender ? { value: m.gender, label: m.gender === 'M' ? 'Laki-laki' : 'Perempuan' } : null}
                                onChange={(selected) => updateFamilyMember(type, m.id, 'gender', selected.value)}
                                placeholder="Pilih Gender"
                              />
                            </div>

                            {/* toggle */}
                            <label className="flex items-center gap-3 text-sm text-gray-600 select-none">

                              <div className="relative">
                                <input
                                  type="checkbox"
                                  checked={m.is_alive}
                                  onChange={e=>updateFamilyMember(type,m.id,"is_alive",e.target.checked)}
                                  className="sr-only peer"
                                />

                                <div className="w-11 h-6 rounded-full bg-gray-300 peer-checked:bg-black transition" />

                                <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
                              </div>

                              Masih hidup
                            </label>

                            <textarea
                              placeholder="Catatan tambahan..."
                              value={m.notes || ""}
                              onChange={e=>updateFamilyMember(type,m.id,"notes",e.target.value)}
                              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none transition focus:bg-white focus:border-black focus:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] md:col-span-2 resize-none h-[90px]"
                            />

                          </div>
                        </div>
                      ))}

                    </div>
                  </section>
                ))}

                {/* save */}
                <div className="flex justify-end pt-4">
                  <ActionButtons
                    size="medium"
                    buttons={[
                      {
                        label: isSubmitting ? "Menyimpan Keluarga..." : "Update Keluarga",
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
          )}

          {activeTab === "education" && (
            <div className="space-y-8">

              <div className="bg-white/80 backdrop-blur-xl rounded-[28px] border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-8">

                <h3 className="text-2xl font-semibold text-font-header mb-8 tracking-tight">
                  Riwayat Pendidikan
                </h3>

                {Object.entries(educationData).map(([type, items]) => (
                  <section key={type} className="mb-12">

                    {/* header */}
                    <div className="flex items-center justify-between mb-6">

                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 text-sm font-semibold shadow-inner">
                          {educationLabels[type]?.charAt(0)}
                        </div>

                        <h4 className="text-lg font-semibold text-font-header tracking-tight">
                          {educationLabels[type]}
                        </h4>
                      </div>

                      <ActionButtonsCircle
                        icon={mdiIcons.mdiPlus}
                        bg="bg-gray-100"
                        color="text-font-header"
                        hover="hover:bg-gray-300 hover:text-white"
                        size="xs"
                        onClick={() => addEducation(type)}
                      />
                    </div>

                    {items.length === 0 && (
                      <div className="text-sm text-font-placeholder italic px-2">
                        Belum ada data
                      </div>
                    )}

                    <div className="space-y-5">

                      {items.map((edu, i) => (
                        <div
                          key={i}
                          className="group rounded-2xl bg-white border border-gray-200 shadow-sm p-6 transition hover:shadow-md"
                        >

                          {/* top */}
                          <div className="flex justify-between items-center mb-5">
                            <span className="text-sm font-semibold text-gray-400">
                              #{i + 1}
                            </span>

                            <button
                              onClick={() => removeEducation(type, edu.id)}
                              className="text-xs font-medium text-red-500 opacity-0 group-hover:opacity-100 transition"
                            >
                              Hapus
                            </button>
                          </div>


                          {/* grid */}
                          <div className="grid md:grid-cols-2 gap-x-6 gap-y-5">

                            <div className="form-field">
                              <label className="form-label text-font-body">Institusi</label>
                              <input
                                type="text"
                                className="form-underline"
                                placeholder="Institusi  . . . . ."
                                value={edu.institution}
                                onChange={e=>updateEducation(type, edu.id,"institution",e.target.value)}
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Jurusan</label>
                              <input
                                type="text"
                                className="form-underline"
                                placeholder="Jurusan  . . . . ."
                                value={edu.major || ""}
                                onChange={e=>updateEducation(type, edu.id,"major",e.target.value)}
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Gelar</label>
                              <input
                                type="text"
                                className="form-underline"
                                placeholder="Gelar  . . . . ."
                                value={edu.degree || ""}
                                onChange={e=>updateEducation(type, edu.id,"degree",e.target.value)}
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">IPK</label>
                              <input
                                type="text"
                                className="form-underline"
                                placeholder="0.00 - 4.00"
                                value={edu.gpa || ""}
                                onChange={e => {
                                  const val = e.target.value;
                                  // Hanya angka dan maksimal satu titik desimal
                                  if (/^\d*\.?\d*$/.test(val)) {
                                    updateEducation(type, edu.id, "gpa", val);
                                  }
                                }}
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Tahun Mulai</label>
                              <CustomSelect
                                value={edu.start_year ? { value: edu.start_year, label: edu.start_year } : null}
                                onChange={val => updateEducation(type, edu.id, "start_year", val?.value || "")}
                                options={Array.from({ length: 50 }, (_, idx) => {
                                  const year = new Date().getFullYear() - idx;
                                  return { value: year, label: year };
                                })}
                                placeholder="Tahun Mulai  . . . . ."
                                isClearable
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Tahun Selesai</label>
                              <CustomSelect
                                value={edu.end_year ? { value: edu.end_year, label: edu.end_year } : null}
                                onChange={val => updateEducation(type, edu.id, "end_year", val?.value || "")}
                                options={Array.from({ length: 50 }, (_, idx) => {
                                  const year = new Date().getFullYear() - idx;
                                  return { value: year, label: year };
                                })}
                                placeholder="Tahun Selesai  . . . . ."
                                isClearable
                              />
                            </div>

                            {/* toggle */}
                            <label className="flex items-center gap-3 text-sm text-gray-600 select-none">

                              <div className="relative">
                                <input
                                  type="checkbox"
                                  checked={edu.is_graduated}
                                  onChange={e=>updateEducation(type, edu.id,"is_graduated",e.target.checked)}
                                  className="sr-only peer"
                                />

                                <div className="w-11 h-6 rounded-full bg-gray-300 peer-checked:bg-black transition" />
                                <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
                              </div>

                              Lulus
                            </label>

                            <textarea
                              placeholder="Catatan tambahan..."
                              value={edu.notes || ""}
                              onChange={e=>updateEducation(type, edu.id,"notes",e.target.value)}
                              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none transition focus:bg-white focus:border-black focus:shadow-[0_0_0_3px_rgba(0,0,0,0.05)] md:col-span-2 resize-none h-[90px]"
                            />

                          </div>
                        </div>
                      ))}

                    </div>
                  </section>
                ))}

                {/* save */}
                <div className="flex justify-end pt-4">
                  <ActionButtons
                    size="medium"
                    buttons={[
                      {
                        label: isSubmitting ? "Menyimpan Pendidikan..." : "Update Pendidikan",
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
          )}

          {activeTab === "work" && (
            <div className="space-y-8">

              <div className="bg-white/80 backdrop-blur-xl rounded-[28px] border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-8">

                <h3 className="text-2xl font-semibold text-font-header mb-8 tracking-tight">
                  Riwayat Pekerjaan
                </h3>

                {Object.entries(workData).map(([type, jobs]) => (
                  <section key={type} className="mb-12">

                    {/* header */}
                    <div className="flex items-center justify-between mb-6">

                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 text-sm font-semibold shadow-inner">
                          {workLabels[type]?.charAt(0)}
                        </div>

                        <h4 className="text-lg font-semibold text-font-header tracking-tight">
                          {workLabels[type]}
                        </h4>
                      </div>

                      <ActionButtonsCircle
                        icon={mdiIcons.mdiPlus}
                        bg="bg-gray-100"
                        color="text-font-header"
                        hover="hover:bg-gray-300 hover:text-white"
                        size="xs"
                        onClick={() => addWork(type)}
                      />
                    </div>

                    {jobs.length === 0 && (
                      <div className="text-sm text-font-placeholder italic px-2">
                        Belum ada data
                      </div>
                    )}

                    <div className="space-y-5">

                      {jobs.map((job, i) => (
                        <div
                          key={i}
                          className="group rounded-2xl bg-white border border-gray-200 shadow-sm p-6 transition hover:shadow-md"
                        >

                          {/* top */}
                          <div className="flex justify-between items-center mb-5">
                            <span className="text-sm font-semibold text-gray-400">
                              #{i + 1}
                            </span>

                            <button
                              onClick={() => removeWork(type, job.id)}
                              className="text-xs font-medium text-red-500 opacity-0 group-hover:opacity-100 transition"
                            >
                              Hapus
                            </button>
                          </div>


                          {/* grid */}
                          <div className="grid md:grid-cols-2 gap-x-6 gap-y-5">

                            <div className="form-field">
                              <label className="form-label text-font-body">Perusahaan</label>
                              <input
                                type="text"
                                value={job.company}
                                onChange={e=>updateWork(type, job.id,"company",e.target.value)}
                                className="form-underline"
                                placeholder="Perusahaan  . . . . ."
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Jabatan</label>
                              <CustomSelect
                                  async
                                  loadOptions={fetchJobsLevel}
                                  value={job.employment_type ? { label: job.employment_type, value: job.employment_typeId ?? job.employment_type } : null}
                                  onChange={(selected) => {
                                    updateWork(type, job.id, "employment_type", selected?.label || "");
                                    updateWork(type, job.id, "employment_typeId", typeof selected?.value === "number" ? selected.value : null);

                                    // reset posisi
                                    updateWork(type, job.id, "employment_position", "");
                                    updateWork(type, job.id, "employment_positionId", "");
                                  }}
                                  placeholder="Pilih Jabatan"
                                  noOptionsMessage={() => "Data tidak ditemukan"}
                                />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Posisi</label>
                              <CustomSelect
                                key={job.id + "-" + (job.employment_positionId ?? job.employment_position)}
                                async
                                loadOptions={(q, s) => {
                                  if (!job.employment_type && !job.employment_typeId) return Promise.resolve([]);
                                  return fetchJobsPosition(q, s, { level: job.employment_typeId ?? job.employment_type });
                                }}
                                value={
                                  job.employment_position
                                    ? { label: job.employment_position, value: job.employment_positionId ?? job.employment_position }
                                    : null
                                }
                                onChange={(selected) => {
                                  updateWork(type, job.id, "employment_position", selected?.label || "");
                                  updateWork(type, job.id, "employment_positionId", typeof selected?.value === "number" ? selected.value : null);
                                }}
                                placeholder="Pilih Posisi"
                                noOptionsMessage={() => "Data tidak ditemukan"}
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Lokasi</label>
                              <input
                                type="text"
                                value={job.location}
                                onChange={e=>updateWork(type, job.id,"location",e.target.value)}
                                className="form-underline"
                                placeholder="Lokasi  . . . . ."
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Supervisor</label>
                              <input
                                type="text"
                                value={job.supervisor || ""}
                                onChange={e=>updateWork(type, job.id,"supervisor",e.target.value)}
                                className="form-underline"
                                placeholder="Supervisor  . . . . ."
                              />
                            </div>

                            <div className="form-field">
                              <DatePicker
                                mode="single"
                                label="Tanggal Mulai"
                                placeholder="Pilih Tanggal Mulai"
                                maxDate={new Date()}
                                value={job.start_date || ""}
                                onChange={e=>updateWork(type, job.id,"start_date",e.target.value)}
                              />
                            </div>

                            <div className="form-field">
                              <DatePicker
                                mode="single"
                                label="Tanggal Selesai"
                                placeholder="Pilih Tanggal Selesai"
                                maxDate={new Date()}
                                value={job.end_date || ""}
                                onChange={e=>updateWork(type, job.id,"end_date",e.target.value)}
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Gaji</label>
                              <input
                                type="text"
                                value={job.salary || ""}
                                onChange={e => {
                                  // hapus semua karakter selain angka
                                  const numericValue = e.target.value.replace(/\D/g, "");
                                  updateWork(type, job.id, "salary", numericValue);
                                }}
                                className="form-underline"
                                placeholder="Gaji . . . . ."
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">Mata uang</label>
                              <input
                                type="text"
                                value={job.currency || ""}
                                onChange={e=>updateWork(type, job.id,"currency",e.target.value)}
                                className="form-underline"
                                placeholder="Mata uang  . . . . ."
                              />
                            </div>

                            <div className="form-field">
                              <label className="form-label text-font-body">No Referensi</label>
                              <input
                                type="text"
                                value={job.reference_phone || ""}
                                onChange={e => {
                                  const numericValue = e.target.value.replace(/\D/g, "");
                                  updateWork(type, job.id, "reference_phone", numericValue);
                                }}
                                className="form-underline"
                                placeholder="No Referensi . . . . ."
                              />
                            </div>

                            <div className="form-field lg:col-span-2">
                              <label className="form-label text-font-body">Deskripsi pekerjaan</label>
                              <textarea
                                rows={2}
                                onChange={e=>updateWork(type, job.id,"description",e.target.value)}
                                value={job.description || ""}
                                className="form-underline"
                                placeholder="Deskripsi pekerjaan . . . . ."
                              />
                            </div>

                            <div className="form-field lg:col-span-2">
                              <label className="form-label text-font-body">Catatan tambahan</label>
                              <textarea
                                rows={2}
                                onChange={e=>updateWork(type, job.id,"notes",e.target.value)}
                                value={job.notes || ""}
                                className="form-underline"
                                placeholder="Catatan tambahan . . . . ."
                              />
                            </div>

                          </div>
                        </div>
                      ))}

                    </div>
                  </section>
                ))}

                {/* save */}
                <div className="flex justify-end pt-4">
                  <ActionButtons
                    size="medium"
                    buttons={[
                      {
                        label: isSubmitting ? "Menyimpan Pekerjaan..." : "Update Pekerjaan",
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
          )}

          {activeTab === "document" && (
            <div className="space-y-8">

              <div className="bg-white/80 backdrop-blur-xl rounded-[28px] border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-8">

                <h3 className="text-2xl font-semibold text-font-header mb-8 tracking-tight">
                  Kelengkapan Dokumen
                </h3>

                {Object.entries(documentData).map(([type, docs]) => (
                  <section key={type} className="mb-12">

                    {/* header */}
                    <div className="flex items-center justify-between mb-6">

                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 text-sm font-semibold shadow-inner">
                          {documentLabels[type]?.charAt(0)}
                        </div>

                        <h4 className="text-lg font-semibold text-font-header tracking-tight">
                          {documentLabels[type]}
                        </h4>
                      </div>

                      <ActionButtonsCircle
                        icon={mdiIcons.mdiPlus}
                        bg="bg-gray-100"
                        color="text-font-header"
                        hover="hover:bg-gray-300 hover:text-white"
                        size="xs"
                        onClick={() => addDocument(type)}
                      />
                    </div>

                    {docs.length === 0 && (
                      <div className="text-sm text-font-placeholder italic px-2">
                        Belum ada data
                      </div>
                    )}

                    <div className="space-y-5">

                      {docs.map((doc, i) => (
                        <div
                          key={i}
                          className="group rounded-2xl bg-white border border-gray-200 shadow-sm p-6 transition hover:shadow-md"
                        >

                          {/* top */}
                          <div className="flex justify-between items-center mb-5">
                            <span className="text-sm font-semibold text-gray-400">
                              #{i + 1}
                            </span>

                            <button
                              onClick={() => removeDocument(type, doc.id)}
                              className="text-xs font-medium text-red-500 opacity-0 group-hover:opacity-100 transition"
                            >
                              Hapus
                            </button>
                          </div>


                          {/* grid */}
                          <div className="grid md:grid-cols-2 gap-x-6 gap-y-5">

                            {(type === "identity" || type === "passport") && (
                              <div className="form-field">
                                <label className="form-label text-font-body">Tipe Dokumen</label>
                                <input
                                  type="text"
                                  className="form-underline"
                                  placeholder="Tipe Dokumen  . . . . ."
                                  value={doc.type}
                                  onChange={e=>updateDocument(type,doc.id,"type",e.target.value)}
                                />
                              </div>
                            )}

                            {type === "custom" && (
                              <div className="form-field">
                                <label className="form-label text-font-body">Nama Dokumen</label>
                                <input
                                  type="text"
                                  className="form-underline"
                                  placeholder="Nama Dokumen  . . . . ."
                                  value={doc.name}
                                  onChange={e=>updateDocument(type,doc.id,"name",e.target.value)}
                                />
                              </div>
                            )}

                            <div className="form-field">
                              <label className="form-label text-font-body">Nomor Dokumen</label>
                              <input
                                type="text"
                                className="form-underline"
                                placeholder="Nomor Dokumen  . . . . ."
                                value={doc.number}
                                onChange={e=>updateDocument(type,doc.id,"number",e.target.value)}
                              />
                            </div>

                            {type === "passport" && (
                              <div className="form-field">
                                <label className="form-label text-font-body">Negara</label>
                                <CustomSelect
                                  async
                                  loadOptions={fetchCountry}
                                  value={doc.country ? { label: doc.country, value: doc.countryId } : null}
                                  onChange={selectedOption =>
                                    updateDocument(type, doc.id, "country", selectedOption.label)
                                  }
                                  placeholder="Pilih Negara"
                                  noOptionsMessage={() => "Data tidak ditemukan"}
                                />
                              </div>
                            )}

                            <div className="form-field relative">
                              <DatePicker
                                mode="single"
                                value={doc.issued_date || null}
                                onChange={date => updateDocument(type, doc.id, "issued_date", date)}
                                label="Tanggal Terbit"
                                placeholder="Pilih Tanggal Terbit"
                              />
                            </div>

                            <div className="form-field relative">
                              <DatePicker
                                mode="single"
                                value={doc.expired_date || null}
                                onChange={date => updateDocument(type, doc.id, "expired_date", date)}
                                label="Tanggal Kadaluarsa"
                                placeholder="Pilih Tanggal Kadaluarsa"
                              />
                            </div>

                            <div className="md:col-span-2 space-y-3">

                              {/* Preview */}
                              {doc.file_url_signed || doc.file_url ? (
                                <div className="relative w-full h-auto rounded-xl overflow-hidden border border-gray-200 bg-gray-50 flex items-center justify-center">
                                  {doc.file_type.startsWith("image/") && (
                                    <img
                                      src={doc.file_url_signed || doc.file_url}
                                      alt="preview"
                                      className="w-full h-full object-cover"
                                    />
                                  )}
                                  {doc.file_type === "application/pdf" && (
                                    <iframe
                                      src={doc.file_url_signed || doc.file_url}
                                      title="pdf preview"
                                      className="w-full h-full object-cover"
                                      style={{ minHeight: "600px" }}
                                    />
                                  )}
                                  <button
                                    onClick={() => removeFile(type, doc.id)}
                                    className="absolute top-2 right-2 text-xs bg-red-800 text-white px-2 py-1 rounded-md"
                                  >
                                    Hapus
                                  </button>
                                </div>
                              ) : (
                                <label className="flex items-center justify-center w-full h-full rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-6 text-sm text-gray-500 cursor-pointer hover:bg-gray-100 transition">
                                  Upload File
                                  <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    className="hidden"
                                    onChange={e => handleFileUpload(type, doc.id, e.target.files[0])}
                                  />
                                </label>
                              )}

                            </div>

                            <div className="form-field lg:col-span-2">
                              <label className="form-label text-font-body">Catatan</label>
                              <textarea
                                rows={2}
                                onChange={e=>updateDocument(type,doc.id,"notes",e.target.value)}
                                value={doc.notes || ""}
                                className="form-underline"
                                placeholder="Catatan . . . . ."
                              />
                            </div>

                          </div>
                        </div>
                      ))}

                    </div>
                  </section>
                ))}

                {/* save */}
                <div className="flex justify-end pt-4">
                  <ActionButtons
                    size="medium"
                    buttons={[
                      {
                        label: isSubmitting ? "Menyimpan Dokumen..." : "Update Dokumen",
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
          )}

          {activeTab === "settings" && (
            <div className="space-y-6">

              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="text-lg font-semibold text-font-desc mb-6">
                  Keamanan & Privasi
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
