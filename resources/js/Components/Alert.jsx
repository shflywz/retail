import Swal from "sweetalert2";

const presets = {
  success: {
    icon: "success",
    title: "Proses Berhasil",
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true,
  },

  error: {
    icon: "error",
    title: "Terjadi Kesalahan",
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true,
  },

  warning: {
    icon: "warning",
    title: "Data Tidak Lengkap !",
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true,
  },

  info: {
    icon: "info",
    title: "Informasi",
  },

  confirm: {
    icon: "question",
    title: "Konfirmasi",
    showCancelButton: true,
    confirmButtonText: "Ya",
    cancelButtonText: "Batal",
  },

  toast: {
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true,
  }
};

export const Alert = (type, text = "", options = {}) => {
  const config = presets[type];

  if (!config) {
    console.warn(`Alert type "${type}" tidak ditemukan`);
    return;
  }

  return Swal.fire({
    ...config,
    text,
    ...options
  });
};
