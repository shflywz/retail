import React, { useRef } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@mdi/react';
import { mdiDotsVertical } from '@mdi/js';
import { useDropdownPosition } from '../hooks/useDropdownPosition';
import { useClickOutside } from '../hooks/useClickOutside';

/**
 * ActionCell – Komponen dropdown aksi untuk tabel.
 * @param {Object} props
 * @param {Object} props.row - Data baris dari tabel (react-table row object)
 * @param {Array} props.actions - Daftar aksi, setiap aksi memiliki:
 *   - label: string (teks)
 *   - icon?: string (path icon dari @mdi/js)
 *   - onClick: function(rowData) => void
 *   - color?: string (kelas Tailwind untuk teks)
 *   - confirm?: string|boolean (pesan konfirmasi, jika true pakai default)
 * @param {string|null} props.openDropdownId - ID dropdown yang terbuka
 * @param {function} props.setOpenDropdownId - Setter untuk mengubah dropdown terbuka
 */
const ActionCell = ({ row, actions, openDropdownId, setOpenDropdownId }) => {
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);
  const isOpen = openDropdownId === row.id;

  // Estimasi tinggi dropdown berdasarkan jumlah action (asumsi 40px per item + padding)
  const dropdownHeight = actions.length * 40 + 8;
  const position = useDropdownPosition(isOpen, buttonRef, 160, dropdownHeight);

  useClickOutside([buttonRef, dropdownRef], () => setOpenDropdownId(null), isOpen);

  const toggleDropdown = () => setOpenDropdownId(isOpen ? null : row.id);

  const handleAction = (action) => {
    setOpenDropdownId(null);
    const execute = () => action.onClick(row.original);
    if (action.confirm) {
      const confirmMsg = typeof action.confirm === 'string' 
        ? action.confirm 
        : 'Apakah Anda yakin?';
      if (window.confirm(confirmMsg)) {
        execute();
      }
    } else {
      execute();
    }
  };

  return (
    <div className="relative flex justify-center" ref={buttonRef}>
      <button
        onClick={toggleDropdown}
        className="p-2 rounded-full hover:bg-gray-100 transition"
        aria-label="Aksi"
      >
        <Icon path={mdiDotsVertical} size={0.8} />
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={dropdownRef}
            style={{
              position: "absolute",
              top: position.top,
              left: position.left,
              width: "160px",
              zIndex: 9999,
            }}
            className="bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto"
          >
            <ul className="py-1 text-sm text-gray-700">
              {actions.map((action, index) => (
                <li
                  key={index}
                  onClick={() => handleAction(action)}
                  className={`px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2 ${
                    action.color || ''
                  }`}
                >
                  {action.icon && <Icon path={action.icon} size={0.7} />}
                  {action.label}
                </li>
              ))}
            </ul>
          </div>,
          document.body
        )}
    </div>
  );
};

export default ActionCell;