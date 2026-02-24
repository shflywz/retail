import ReactDOM from 'react-dom';
import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  createColumnHelper,
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import * as mdiIcons from "@mdi/js";
import { Icon } from "@mdi/react";
import Modal from "../../Components/Modal";
import TambahPegawaiForm from './tambah_pegawai';

/* =======================
   Dummy Data (ditambah birthInfo)
======================= */
const rawData = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "Admin", phone: "0812345678", status: "Active", birthInfo: "Jakarta, 15 Mei 1985" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "Editor", phone: "0823456789", status: "Inactive", birthInfo: "Bandung, 20 Agustus 1990" },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "Viewer", phone: "0834567890", status: "Active", birthInfo: "Surabaya, 3 Maret 1988" },
  { id: 4, name: "David", email: "david@example.com", role: "Editor", phone: "0845678901", status: "Inactive", birthInfo: "Medan, 12 November 1992" },
  { id: 5, name: "Eve", email: "eve@example.com", role: "Admin", phone: "0856789012", status: "Active", birthInfo: "Yogyakarta, 7 Januari 1987" },
  { id: 6, name: "Frank", email: "frank@example.com", role: "Viewer", phone: "0867890123", status: "Inactive", birthInfo: "Semarang, 22 September 1995" },
];

/* =======================
   Column Helper
======================= */
const columnHelper = createColumnHelper();

/* =======================
   Komponen ActionCell (untuk dropdown dengan klik di luar)
======================= */
const ActionCell = ({ row, openDropdownId, setOpenDropdownId }) => {
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });

  const isOpen = openDropdownId === row.id;
  const dropdownWidth = 160; // w-40 = 160px
  const dropdownHeight = 100; // perkiraan tinggi, bisa diganti dengan ukuran dinamis

  // Update posisi dropdown saat terbuka atau terjadi scroll/resize
  useEffect(() => {
    const updatePosition = () => {
      if (isOpen && buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();

        // Hitung posisi horizontal: dropdown di kiri tombol (sisi kanan dropdown sejajar sisi kanan tombol)
        let left = rect.right + window.scrollX - dropdownWidth;

        // Jika terlalu ke kiri (melebihi batas kiri layar), geser ke kanan
        if (left < window.scrollX) {
          left = window.scrollX;
        }

        // Jika setelah digeser masih melebihi batas kanan (misal layar sempit), geser ke kiri lagi
        if (left + dropdownWidth > window.innerWidth + window.scrollX) {
          left = window.innerWidth + window.scrollX - dropdownWidth;
        }

        // Hitung posisi vertikal: prioritaskan di bawah tombol, jika tidak cukup di bawah maka di atas
        let top = rect.bottom + window.scrollY;
        if (rect.bottom + dropdownHeight > window.innerHeight + window.scrollY) {
          top = rect.top + window.scrollY - dropdownHeight;
        }

        setDropdownPosition({ top, left });
      }
    };

    if (isOpen) {
      updatePosition();
      window.addEventListener("scroll", updatePosition, true); // capture untuk semua scroll
      window.addEventListener("resize", updatePosition);
    }

    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen, dropdownWidth, dropdownHeight]);

  // Tutup dropdown saat klik di luar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpenDropdownId(null);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, setOpenDropdownId]);

  const toggleDropdown = () => {
    setOpenDropdownId(isOpen ? null : row.id);
  };

  const handleAction = (action) => {
    console.log(action, row.original);
    setOpenDropdownId(null);
    // Implementasi aksi nyata di sini
  };

  return (
    <div className="relative flex justify-center" ref={buttonRef}>
      <button
        onClick={toggleDropdown}
        className="p-2 rounded-full hover:bg-gray-100 transition"
      >
        <Icon path={mdiIcons.mdiDotsVertical} size={0.8} />
      </button>

      {isOpen &&
        ReactDOM.createPortal(
          <div
            ref={dropdownRef}
            style={{
              position: "absolute",
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: `${dropdownWidth}px`,
              zIndex: 9999,
            }}
            className="bg-white rounded-lg shadow-lg border border-gray-200"
          >
            <ul className="py-1 text-sm text-gray-700">
              <li
                onClick={() => handleAction("edit")}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
              >
                <Icon path={mdiIcons.mdiPencil} size={0.7} />
                Edit
              </li>
              <li
                onClick={() => handleAction("delete")}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2 text-red-600"
              >
                <Icon path={mdiIcons.mdiDelete} size={0.7} />
                Hapus
              </li>
            </ul>
          </div>,
          document.body
        )}
    </div>
  );
};

/* =======================
   Component Utama
======================= */
export default function daftar_pegawai() {
  /* Pagination */
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 25,
  });

  /* Filters state */
  const [filters, setFilters] = useState({
    name: "",
    email: "",
    tgl_lahir: "",
    status: "",
    jabatan: "",
    posisi: "",
  });

  /* Applied filters */
  const [appliedFilters, setAppliedFilters] = useState({
    name: "",
    email: "",
    tgl_lahir: "",
    status: "",
    jabatan: "",
    posisi: "",
  });

  /* Collapse state */
  const [collapse, setCollapse] = useState(true);

  /* Dropdown state */
  const [openDropdownId, setOpenDropdownId] = useState(null);

  /* =======================
     Definisi Field Filter (sesuai permintaan)
  ======================= */
  const filterFields = [
    { name: "name", label: "Nama Lengkap", type: "text", placeholder: "Nama Lengkap . . . . ." },
    { name: "email", label: "Email Address", type: "text", placeholder: "Email Address . . . . ." },
    { name: "tgl_lahir", label: "Tanggal Lahir", type: "text", placeholder: "Tanggal Lahir . . . . ." },
    {
      name: "status",
      label: "Status",
      type: "select",
      options: [
        { value: "", label: "Semua" },
        { value: "t", label: "Aktif" },
        { value: "f", label: "Non-Aktif" },
      ],
    },
    {
      name: "jabatan",
      label: "Jabatan",
      type: "select",
      options: [
        { value: "", label: "Semua Jabatan" },
        { value: "Admin", label: "Admin" },
        { value: "Editor", label: "Editor" },
        { value: "Viewer", label: "Viewer" },
      ],
    },
    {
      name: "posisi",
      label: "Posisi",
      type: "select",
      options: [
        { value: "", label: "Semua Posisi" },
        { value: "Active", label: "Active" },
        { value: "Inactive", label: "Inactive" },
      ],
    },
  ];

  // Pisahkan field yang selalu tampil (4 pertama) dan sisanya untuk collapse
  const alwaysVisibleFields = filterFields.slice(0, 4);
  const collapseFields = filterFields.slice(4);

  /* Handler perubahan filter */
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  /* =======================
     Filtered Data (client-side) - dengan mapping
  ======================= */
  const data = useMemo(() => {
    return rawData.filter((row) => {
      // Filter name
      if (appliedFilters.name && !row.name.toLowerCase().includes(appliedFilters.name.toLowerCase())) {
        return false;
      }
      // Filter email
      if (appliedFilters.email && !row.email.toLowerCase().includes(appliedFilters.email.toLowerCase())) {
        return false;
      }
      // Filter tgl_lahir (cari di field birthInfo)
      if (appliedFilters.tgl_lahir && !row.birthInfo.toLowerCase().includes(appliedFilters.tgl_lahir.toLowerCase())) {
        return false;
      }
      // Filter status (mapping t/f ke Active/Inactive)
      if (appliedFilters.status) {
        const statusValue = appliedFilters.status === "t" ? "Active" : "Inactive";
        if (row.status !== statusValue) {
          return false;
        }
      }
      // Filter jabatan (langsung cocokkan dengan role)
      if (appliedFilters.jabatan && row.role !== appliedFilters.jabatan) {
        return false;
      }
      // Filter posisi (cocokkan dengan status)
      if (appliedFilters.posisi && row.status !== appliedFilters.posisi) {
        return false;
      }
      return true;
    });
  }, [appliedFilters]);

  /* Actions */
  const handleSearch = () => {
    setAppliedFilters(filters);
    setPagination((p) => ({ ...p, pageIndex: 0 }));
  };

  const handleExportXLS = () => {
    console.log("Export XLS", data);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddEmployee = () => {
    setIsModalOpen(true);
  };

  const handleAddSuccess = () => {
    setIsModalOpen(false);
    // Lakukan refresh data jika perlu
    console.log('Pegawai berhasil ditambahkan');
  };

  // Handler batal
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  /* =======================
     Columns Definition (dengan useMemo)
  ======================= */
  const columns = useMemo(() => [
    columnHelper.accessor("name", {
      header: "Nama Lengkap",
      cell: (info) => (
        <div>
          <div>{info.getValue()}</div>
          <div className="text-xs text-gray-500">{info.row.original.birthInfo}</div>
        </div>
      ),
      meta: { align: "left" },
    }),
    columnHelper.accessor("email", {
      header: "Email",
      meta: { align: "left" },
    }),
    columnHelper.accessor("phone", {
      header: "Phone",
      meta: { align: "center" },
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: (info) => (
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium
            ${info.getValue() === "Active"
              ? "bg-emerald-500/10 text-emerald-600"
              : "bg-gray-400/10 text-gray-500"}`}
        >
          {info.getValue()}
        </span>
      ),
      meta: { align: "center" },
    }),
    columnHelper.accessor("role", {
      header: "Role",
      cell: (info) => {
        const map = {
          Admin: "bg-rose-500/10 text-rose-600",
          Editor: "bg-amber-500/10 text-amber-600",
          Viewer: "bg-sky-500/10 text-sky-600",
        };
        const roleClass = map[info.getValue()] || "bg-gray-500/10 text-gray-600";
        return (
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${roleClass}`}>
            {info.getValue()}
          </span>
        );
      },
      meta: { align: "center" },
    }),
    // Kolom aksi
    columnHelper.display({
      id: "actions",
      header: "Aksi",
      cell: ({ row }) => (
        <ActionCell
          row={row}
          openDropdownId={openDropdownId}
          setOpenDropdownId={setOpenDropdownId}
        />
      ),
      meta: { align: "center" },
    }),
  ], [openDropdownId]);

  /* Table */
  const table = useReactTable({
    data,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  /* Helper untuk render input berdasarkan tipe */
  const renderField = (field) => {
    const baseInputClassName = "form-underline w-full";

    if (field.type === 'select') {
      return (
        <div key={field.name} className="form-field">
          <label className="form-label text-font-body">{field.label}</label>
          <select
            value={filters[field.name]}
            onChange={(e) => handleFilterChange(field.name, e.target.value)}
            className={baseInputClassName}
          >
            {field.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      );
    }

    // Default: input text
    return (
      <div key={field.name} className="form-field">
        <label className="form-label text-font-body">{field.label}</label>
        <input
          type={field.type || 'text'}
          value={filters[field.name]}
          onChange={(e) => handleFilterChange(field.name, e.target.value)}
          placeholder={field.placeholder}
          className={baseInputClassName}
        />
      </div>
    );
  };

  /* =======================
     Render
  ======================= */
  return (
    <div className="relative bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden">

      {/* Search Filters */}
      <div className="max-w-5xl mx-auto mb-4 mt-4">
        <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] p-6">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-3xl bg-brand-secondary text-white flex items-center justify-center shadow">
                <Icon path={mdiIcons.mdiMagnify} size={1} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-font-header">
                  Form Pencarian
                </h2>
                <p className="text-sm text-font-body">
                  Silahkan isi filter untuk mempermudah pencarian pegawai.
                </p>
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex gap-2">
              <button
                onClick={handleExportXLS}
                className="h-9 w-9 rounded-full bg-red-500 text-white flex items-center justify-center shadow hover:scale-105 transition"
                title="Migrasi Pegawai"
              >
                <Icon path={mdiIcons.mdiCogBox} size={0.85} />
              </button>

              <button
                onClick={handleExportXLS}
                className="h-9 w-9 rounded-full bg-green-500 text-white flex items-center justify-center shadow hover:scale-105 transition"
                title="Export XLS"
              >
                <Icon path={mdiIcons.mdiFileExcel} size={0.85} />
              </button>
              
              <button
                onClick={handleAddEmployee}
                className="h-9 w-9 rounded-full bg-brand-secondary text-white flex items-center justify-center shadow hover:scale-105 transition"
                title="Tambah Pegawai"
              >
                <Icon path={mdiIcons.mdiPlusBox} size={0.85} />
              </button>

              {collapseFields.length > 0 && (
                <button
                  onClick={() => setCollapse(!collapse)}
                  className="h-9 w-9 rounded-full bg-brand-muted text-white flex items-center justify-center shadow hover:scale-105 transition"
                  title="Toggle Filters"
                >
                  <Icon
                    path={collapse ? mdiIcons.mdiChevronDown : mdiIcons.mdiChevronUp}
                    size={0.9}
                  />
                </button>
              )}
            </div>
          </div>

          {/* Always Visible Fields (first 4) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {alwaysVisibleFields.map((field) => renderField(field))}
          </div>

          {/* Collapse Section (remaining fields) */}
          {collapseFields.length > 0 && (
            <div
              className={`overflow-hidden transition-all duration-500 ${
                collapse ? "max-h-0 opacity-0" : "max-h-96 opacity-100 mt-5"
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {collapseFields.map((field) => renderField(field))}
              </div>
            </div>
          )}

          {/* Action */}
          <div className="flex justify-end mt-6">
            <button
              onClick={handleSearch}
              className="h-10 px-3 rounded-lg bg-brand-secondary text-white font-medium
                        hover:scale-[1.02]
                        transition flex items-center gap-2"
            >
              <Icon path={mdiIcons.mdiMagnify} size={0.9} />
              Cari Data
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        
        {/* Surface */}
        <div className="relative rounded-[28px] bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden">

          {/* Header */}
          <div className="px-8 py-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-font-header">
                Daftar Pegawai
              </h1>
              <p className="text-sm text-font-body mt-1">
                Informasi lengkap mengenai data pegawai yang terdaftar dalam sistem.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Icon path={mdiIcons.mdiDatabaseOutline} size={0.9} />
              Jumlah Data {data.length}
            </div>
          </div>

          {/* Table */}
          <div className="max-h-[400px] overflow-auto relative">
            <table className="min-w-full">
              <thead className="sticky top-0 z-10 bg-brand">
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((header) => {
                      const align = header.column.columnDef.meta?.align || 'left';
                      const alignClass = align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
                      return (
                        <th
                          key={header.id}
                          className={`px-8 py-4 text-[11px] uppercase tracking-widest text-white font-semibold ${alignClass} bg-brand`}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                        </th>
                      );
                    })}
                  </tr>
                ))}
              </thead>

              <tbody className="divide-y divide-gray-200/60">
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="group transition hover:bg-white hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                  >
                    {row.getVisibleCells().map((cell) => {
                      const align = cell.column.columnDef.meta?.align || 'left';
                      const alignClass = align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
                      return (
                        <td
                          key={cell.id}
                          className={`px-8 py-5 text-sm text-gray-800 whitespace-nowrap ${alignClass}`}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">

            {/* Rows per page */}
            <div className="flex items-center gap-3">
              <span className="text-gray-500">Tampilkan</span>
              <div className="flex rounded-full bg-gray-100 p-1">
                {[25, 50, 100].map((size) => (
                  <button
                    key={size}
                    onClick={() =>
                      setPagination({ pageIndex: 0, pageSize: size })
                    }
                    className={`px-4 py-1.5 rounded-full transition
                      ${pagination.pageSize === size
                        ? "bg-white shadow text-gray-900"
                        : "text-gray-500 hover:text-gray-700"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center gap-5">
              <button
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="h-9 w-9 rounded-full flex items-center justify-center
                           hover:bg-gray-100 disabled:opacity-30 transition"
              >
                <Icon path={mdiIcons.mdiChevronLeft} size={0.9} />
              </button>

              <span className="text-gray-500">
                Halaman {table.getPageCount() ? pagination.pageIndex + 1 : 0} / {table.getPageCount()}
              </span>

              <button
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="h-9 w-9 rounded-full flex items-center justify-center
                           hover:bg-gray-100 disabled:opacity-30 transition"
              >
                <Icon path={mdiIcons.mdiChevronRight} size={0.9} />
              </button>
            </div>
          </div>

        </div>
      </div>

            <Modal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              title="Tambah Pegawai Baru"
              size="xl"
              closeOnClickOutside={false}
            >
              <TambahPegawaiForm onSuccess={handleAddSuccess} onCancel={handleCancel} />
            </Modal>
    </div>
  );
}