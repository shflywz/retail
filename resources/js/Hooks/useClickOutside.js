import { useEffect } from 'react';

/**
 * Hook untuk mendeteksi klik di luar elemen yang diberikan.
 * @param {React.RefObject|Array<React.RefObject>} refs - Ref atau array ref elemen yang dipantau
 * @param {Function} handler - Fungsi yang dipanggil saat klik di luar
 * @param {boolean} enabled - Aktif/nonaktifkan hook
 */
export function useClickOutside(refs, handler, enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const handleClickOutside = (event) => {
      const refArray = Array.isArray(refs) ? refs : [refs];
      const isOutside = refArray.every(
        (ref) => ref.current && !ref.current.contains(event.target)
      );
      if (isOutside) {
        handler();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [refs, handler, enabled]);
}