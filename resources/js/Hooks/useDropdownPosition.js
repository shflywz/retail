import { useState, useEffect } from 'react';

/**
 * Hook untuk menghitung posisi dropdown agar tidak terpotong viewport.
 * @param {boolean} isOpen - Apakah dropdown terbuka
 * @param {React.RefObject} triggerRef - Ref ke elemen pemicu (tombol)
 * @param {number} dropdownWidth - Lebar dropdown
 * @param {number} dropdownHeight - Tinggi dropdown (diperkirakan)
 * @returns {Object} { top, left } posisi absolut
 */
export function useDropdownPosition(isOpen, triggerRef, dropdownWidth = 160, dropdownHeight = 120) {
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    const updatePosition = () => {
      if (!isOpen || !triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const { scrollX, scrollY, innerWidth, innerHeight } = window;

      let left = rect.right + scrollX - dropdownWidth;
      left = Math.max(scrollX, Math.min(left, innerWidth + scrollX - dropdownWidth));

      let top = rect.bottom + scrollY;
      if (rect.bottom + dropdownHeight > innerHeight + scrollY) {
        top = rect.top + scrollY - dropdownHeight;
      }

      setPosition({ top, left });
    };

    if (isOpen) {
      updatePosition();
      window.addEventListener('scroll', updatePosition, true);
      window.addEventListener('resize', updatePosition);
    }

    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen, triggerRef, dropdownWidth, dropdownHeight]);

  return position;
}