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
    title: "Simpan",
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

/**
 * Alert utama
 */
export const Alert = (type, { title, text = "", ...options } = {}) => {
  const config = presets[type] || presets.info;
  return Swal.fire({
    ...config,
    title: title || config.title,
    text,
    customClass: {
      popup: 'swal-small',
    },
    ...options,
  });
};

/**
 * Confirm khusus, mengembalikan boolean
 */
export const Confirm = async ({
  title,
  html = "",
  confirmButtonText,
  cancelButtonText,
  icon = "question",
  ...options
} = {}) => {
  const result = await Swal.fire({
    icon,
    title: title || presets.confirm.title,
    html,
    showCancelButton: true,
    confirmButtonText: confirmButtonText || presets.confirm.confirmButtonText,
    cancelButtonText: cancelButtonText || presets.confirm.cancelButtonText,
    reverseButtons: false,
    customClass: {
      popup: 'swal-small',
      actions: 'swal2-actions-reverse',
      confirmButton: 'swal-confirm-button', // tambahkan kelas custom untuk confirm
    },
    ...options,
  });
  return result.isConfirmed;
};

/**
 * Toast helper, bisa dipakai untuk success/error warning versi toast
 */
export const Toast = (type = "success", text = "", options = {}) => {
  const base = presets.toast;
  const typeConfig = presets[type] || {};
  return Swal.fire({
    ...base,
    ...typeConfig,
    text,
    ...options,
  });
};