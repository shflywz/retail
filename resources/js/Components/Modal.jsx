import React, { useEffect, useRef, useState, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { Icon } from '@mdi/react';
import { mdiClose } from '@mdi/js';

// Keyframes animasi (disisipkan ke head secara otomatis)
const injectKeyframes = () => {
  if (typeof document === 'undefined') return;
  const styleId = 'modal-custom-animations';
  if (document.getElementById(styleId)) return;

  const style = document.createElement('style');
  style.id = styleId;
  style.innerHTML = `
    @keyframes modalOverlayFadeIn {
      0% { opacity: 0; backdrop-filter: blur(0px); }
      100% { opacity: 1; backdrop-filter: blur(4px); }
    }
    @keyframes modalOverlayFadeOut {
      0% { opacity: 1; backdrop-filter: blur(4px); }
      100% { opacity: 0; backdrop-filter: blur(0px); }
    }
    @keyframes modalContentEnter {
      0% { opacity: 0; transform: scale(0.9) translateY(20px); }
      40% { opacity: 1; transform: scale(1.05) translateY(-5px); }
      70% { transform: scale(0.98) translateY(2px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes modalContentExit {
      0% { opacity: 1; transform: scale(1) translateY(0); }
      30% { transform: scale(1.02) translateY(-3px); opacity: 1; }
      100% { opacity: 0; transform: scale(0.9) translateY(20px); }
    }
  `;
  document.head.appendChild(style);
};

/**
 * Modal component reusable dengan animasi smooth dan desain modern.
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - Status modal (terbuka/tutup)
 * @param {function} props.onClose - Fungsi untuk menutup modal
 * @param {string} props.title - Judul modal
 * @param {React.ReactNode} props.children - Konten modal
 * @param {string} props.size - Ukuran modal: 'sm', 'md', 'lg', 'xl', 'full'
 * @param {boolean} props.closeOnClickOutside - Tutup saat klik di luar (default true)
 * @param {string} props.className - Kelas tambahan untuk konten modal
 * @param {React.ReactNode} props.footer - Konten footer (jika tidak menggunakan footer standar)
 * @param {string} props.confirmText - Teks tombol konfirmasi (default 'Simpan')
 * @param {string} props.cancelText - Teks tombol batal (default 'Batal')
 * @param {function} props.onConfirm - Fungsi saat tombol konfirmasi diklik
 * @param {function} props.onCancel - Fungsi saat tombol batal diklik (default panggil onClose)
 * @param {boolean} props.hideCloseButton - Sembunyikan tombol close di header
 * @param {string} props.confirmVariant - Varian tombol konfirmasi: 'primary' | 'danger' | 'success' (default 'primary')
 * @param {React.ReactNode} props.headerIcon - Ikon di samping judul (komponen @mdi/react)
 */
const Modal = ({
  isOpen,
  onClose,
  title,
  size = 'md',
  children,
  closeOnClickOutside = true,
  className = '',
  footer,
  confirmText = 'Simpan',
  cancelText = 'Batal',
  onConfirm,
  onCancel,
  hideCloseButton = false,
  confirmVariant = 'primary',
  headerIcon,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [animationState, setAnimationState] = useState('exited'); // 'entering', 'entered', 'exiting'
  const modalRef = useRef(null);
  const overlayRef = useRef(null);
  const timersRef = useRef([]);

  // Inject keyframes sekali
  useEffect(() => {
    injectKeyframes();
  }, []);

  // Bersihkan semua timer
  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach(timer => clearTimeout(timer));
    timersRef.current = [];
  }, []);

  // Ukuran modal
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-5xl',
    full: 'max-w-full mx-0 w-full h-full rounded-none',
  };

  // Handle perubahan isOpen (tanpa ketergantungan pada animationState)
  useEffect(() => {
    clearAllTimers();

    if (isOpen) {
      // Modal akan dibuka
      setIsVisible(true);
      setAnimationState('entering');
      const timer = setTimeout(() => {
        setAnimationState('entered');
      }, 50); // delay kecil untuk memicu transisi
      timersRef.current.push(timer);
    } else {
      // Modal akan ditutup
      setAnimationState('exiting');
      const timer = setTimeout(() => {
        setIsVisible(false);
        setAnimationState('exited');
      }, 400); // durasi animasi keluar
      timersRef.current.push(timer);
    }

    return clearAllTimers;
  }, [isOpen, clearAllTimers]); // Hanya bergantung pada isOpen

  // Escape key & scroll lock
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Klik di luar
  const handleOverlayClick = (e) => {
    if (closeOnClickOutside && e.target === overlayRef.current && isOpen) {
      onClose();
    }
  };

  // Penanganan tombol batal
  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      onClose();
    }
  };

  // Varian tombol konfirmasi
  const confirmButtonClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    success: 'bg-green-600 hover:bg-green-700 text-white',
  };

  if (!isVisible) return null;

  const isActive = isOpen && (animationState === 'entering' || animationState === 'entered');

  const overlayAnimationStyle =
    animationState === 'entering'
      ? { animation: 'modalOverlayFadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards' }
      : animationState === 'exiting'
      ? { animation: 'modalOverlayFadeOut 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards' }
      : animationState === 'entered'
      ? { opacity: 1, backdropFilter: 'blur(4px)' }
      : { opacity: 0 };

  const contentAnimationStyle =
    animationState === 'entering'
      ? { animation: 'modalContentEnter 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }
      : animationState === 'exiting'
      ? { animation: 'modalContentExit 0.35s cubic-bezier(0.4, 0, 0.2, 1) forwards' }
      : animationState === 'entered'
      ? { opacity: 1, transform: 'scale(1) translateY(0)' }
      : { opacity: 0, transform: 'scale(0.9) translateY(20px)' };

  return ReactDOM.createPortal(
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[10000] flex items-center justify-center"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        pointerEvents: isActive ? 'auto' : 'none',
        ...overlayAnimationStyle,
      }}
      aria-modal="true"
      role="dialog"
      aria-labelledby={title ? 'modal-title' : undefined}
    >
      <div
        ref={modalRef}
        className={`relative w-full flex flex-col ${sizeClasses[size]} bg-white rounded-2xl shadow-2xl overflow-hidden ${className}`}
        style={{
          ...contentAnimationStyle,
          maxHeight: size === 'full' ? '100vh' : 'calc(100vh - 4rem)',
          pointerEvents: isActive ? 'auto' : 'none',
        }}
      >
        {/* Header dengan gradasi */}
        <div className="relative bg-brand px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {headerIcon && <div className="text-white">{headerIcon}</div>}
            <h2 id="modal-title" className="text-lg font-bold text-white tracking-tight">
              {title}
            </h2>
          </div>
          {!hideCloseButton && (
            <button
              onClick={onClose}
              className="p-1 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
              aria-label="Tutup"
            >
              <Icon path={mdiClose} size={1} />
            </button>
          )}
        </div>

        {/* Body dengan scroll otomatis */}
        <div className="flex-1 overflow-y-auto px-8 py-5">
          {children}
        </div>

        {/* Footer (jika ada) */}
        {footer !== undefined ? (
          footer
        ) : (
          (onConfirm || onCancel) && (
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50">
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                {cancelText}
              </button>
              {onConfirm && (
                <button
                  onClick={onConfirm}
                  className={`px-4 py-2 text-sm font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${
                    confirmButtonClasses[confirmVariant] ||
                    'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {confirmText}
                </button>
              )}
            </div>
          )
        )}
      </div>
    </div>,
    document.body
  );
};

export default Modal;