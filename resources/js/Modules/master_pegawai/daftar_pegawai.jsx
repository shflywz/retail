import ReactDOM from 'react-dom';
import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  createColumnHelper,
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import * as mdiIcons from "@mdi/js";
import { Icon } from "@mdi/react";
import Modal from "../../Components/Modal";
import TambahPegawaiForm from './tambah_pegawai';
import FullscreenLoader from "../../Components/FullscreenLoader";
import { Toast } from "../../Components/alert";

/* =======================
   Column Helper
======================= */
const columnHelper = createColumnHelper();

/* =======================
   Komponen ActionCell
======================= */
const ActionCell = ({ row, openDropdownId, setOpenDropdownId }) => {
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });

  const isOpen = openDropdownId === row.id;
  const dropdownWidth = 160;
  const dropdownHeight = 100;

  useEffect(() => {
    const updatePosition = () => {
      if (isOpen && buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();

        let left = rect.right + window.scrollX - dropdownWidth;
        if (left < window.scrollX) left = window.scrollX;
        if (left + dropdownWidth > window.innerWidth + window.scrollX)
          left = window.innerWidth + window.scrollX - dropdownWidth;

        let top = rect.bottom + window.scrollY;
        if (rect.bottom + dropdownHeight > window.innerHeight + window.scrollY)
          top = rect.top + window.scrollY - dropdownHeight;

        setDropdownPosition({ top, left });
      }
    };

    if (isOpen) {
      updatePosition();
      window.addEventListener("scroll", updatePosition, true);
      window.addEventListener("resize", updatePosition);
    }
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen, dropdownWidth, dropdownHeight]);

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
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, setOpenDropdownId]);

  const toggleDropdown = () => setOpenDropdownId(isOpen ? null : row.id);

  const handleAction = (action) => {
    console.log(action, row.original);
    setOpenDropdownId(null);
    // implementasi aksi edit/hapus di sini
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
  // State data
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);

  // Pagination info from server
  const [paginationInfo, setPaginationInfo] = useState({
    currentPage: 1,
    perPage: 25,
    total: 0,
    lastPage: 1,
  });

  // Filters
  const [filters, setFilters] = useState({
    name: "", email: "", tgl_lahir: "", status: "", jabatan: "", posisi: "",
  });
  const [appliedFilters, setAppliedFilters] = useState({ ...filters });

  // UI state
  const [collapse, setCollapse] = useState(true);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  /* =======================
     Fetch Data dari API dengan filter (POST)
  ======================= */
  const loadData = async (filterParams = {}, page = 1, perPage = 25) => {
    const isInitialLoad = Object.keys(filterParams).length === 0 && page === 1 && perPage === 25;
    if (isInitialLoad) {
      setLoading(true);
    } else {
      setIsSearching(true);
    }

    try {
      // Bangun body request
      const body = {
        ...filterParams,
        page: page,
        per_page: perPage,
      };

      // Hapus nilai kosong (optional, tergantung backend)
      // Kita hanya filter untuk field selain page & per_page
      const cleanBody = {};
      Object.entries(body).forEach(([key, value]) => {
        if (key === 'page' || key === 'per_page') {
          cleanBody[key] = value;
        } else if (value !== undefined && value !== null && value !== '') {
          cleanBody[key] = value;
        }
      });

      const csrfToken = window.parent.document.querySelector('meta[name="csrf-token"]')?.content;
      const response = await fetch('/master_pegawai/list_pegawai', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'X-CSRF-TOKEN': csrfToken,
        },
        body: JSON.stringify(cleanBody),
      });

      if (!response.ok) throw new Error('Gagal mengambil data');

      const result = await response.json();

      // Transformasi data
      const transformed = result.data.map(item => ({
        ...item,
        birthInfo: item.birthInfo || 
          `${item.tempat_lahir || ''}${item.tempat_lahir && item.tanggal_lahir ? ', ' : ''}${item.tanggal_lahir || ''}`.trim(),
      }));
      setData(transformed);
      setPaginationInfo({
        currentPage: result.current_page,
        perPage: result.per_page,
        total: result.total,
        lastPage: result.last_page,
      });
    } catch (err) {
      Toast("error", "Gagal mengambil data pegawai. Silakan coba lagi.");
      setData([]);
    } finally {
      if (isInitialLoad) {
        setLoading(false);
      } else {
        setIsSearching(false);
      }
      Toast("success", "Berhasil menampilkan data karyawan.");
    }
  };

  // Initial load
  useEffect(() => {
    loadData({}, 1, 25);
  }, []);

  /* =======================
     Definisi Field Filter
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

  const alwaysVisibleFields = filterFields.slice(0, 4);
  const collapseFields = filterFields.slice(4);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  /* Actions */
  const handleSearch = () => {
    setAppliedFilters(filters);
    loadData(filters, 1, paginationInfo.perPage);
  };

  const handlePageSizeChange = (size) => {
    loadData(appliedFilters, 1, size);
  };

  const goToPage = (newPage) => {
    if (newPage >= 1 && newPage <= paginationInfo.lastPage) {
      loadData(appliedFilters, newPage, paginationInfo.perPage);
    }
  };

  const handleExportXLS = () => {
    console.log("Export XLS", data);
  };

  const handleAddEmployee = () => setIsModalOpen(true);

  const handleAddSuccess = () => {
    setIsModalOpen(false);
    // Refresh data dengan filter yang sedang aktif
    loadData(appliedFilters, paginationInfo.currentPage, paginationInfo.perPage);
  };

  const handleCancel = () => setIsModalOpen(false);

  /* =======================
     Columns Definition
  ======================= */
  const columns = useMemo(() => [
    columnHelper.accessor("fullname", {
      header: "Nama Lengkap",
      cell: info => (
        <div>
          <div>{info.getValue()}</div>
          <div className="text-xs text-gray-500">{info.row.original.birthInfo}</div>
        </div>
      ),
      meta: { align: "left" },
    }),
    columnHelper.accessor("email", { header: "Email", meta: { align: "left" } }),
    columnHelper.accessor("phone", { header: "Phone", meta: { align: "center" } }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: info => (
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
      cell: info => {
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

  /* Table - tanpa pagination internal */
  const table = useReactTable({
    data: data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  /* Helper render input filter */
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
            {field.options.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      );
    }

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

  if (loading) {
    return <FullscreenLoader text="Memuat data pegawai..." show={true} />;
  }

  return (
    <div className="relative bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden">

      {/* Search Filters */}
      <div className="max-w-5xl mx-auto mb-4 mt-4">
        <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] p-6">
          {/* Header filter */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-3xl bg-brand text-white flex items-center justify-center shadow">
                <Icon path={mdiIcons.mdiMagnify} size={1} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-font-header">Form Pencarian</h2>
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

          {/* Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {alwaysVisibleFields.map(field => renderField(field))}
          </div>

          {collapseFields.length > 0 && (
            <div
              className={`overflow-hidden transition-all duration-500 ${
                collapse ? "max-h-0 opacity-0" : "max-h-96 opacity-100 mt-5"
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {collapseFields.map(field => renderField(field))}
              </div>
            </div>
          )}

          {/* Tombol Cari dengan loader */}
          <div className="flex justify-end mt-6">
            <button
              onClick={handleSearch}
              disabled={isSearching}
              className="h-10 px-3 rounded-lg bg-brand text-white font-medium
                        hover:scale-[1.02] transition flex items-center gap-2
                        disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSearching ? (
                <Icon path={mdiIcons.mdiLoading} size={0.9} className="animate-spin" />
              ) : (
                <Icon path={mdiIcons.mdiMagnify} size={0.9} />
              )}
              {isSearching ? "Mencari..." : "Cari Data"}
            </button>
          </div>
        </div>
      </div>

      {/* Tabel */}
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-[28px] bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden">
          {/* Header tabel */}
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
              Jumlah Data {paginationInfo.total}
            </div>
          </div>

          {/* Table */}
          <div className="max-h-[400px] overflow-auto relative">
            <table className="min-w-full">
              <thead className="sticky top-0 z-10 bg-brand">
                {table.getHeaderGroups().map(hg => (
                  <tr key={hg.id}>
                    {hg.headers.map(header => {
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
                {table.getRowModel().rows.map(row => (
                  <tr key={row.id} className="group transition hover:bg-white hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
                    {row.getVisibleCells().map(cell => {
                      const align = cell.column.columnDef.meta?.align || 'left';
                      const alignClass = align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
                      return (
                        <td key={cell.id} className={`px-8 py-5 text-sm text-gray-800 whitespace-nowrap ${alignClass}`}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer pagination */}
          <div className="px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
            {/* Rows per page */}
            <div className="flex items-center gap-3">
              <span className="text-gray-500">Tampilkan</span>
              <div className="flex rounded-full bg-gray-100 p-1">
                {[25, 50, 100].map(size => (
                  <button
                    key={size}
                    onClick={() => handlePageSizeChange(size)}
                    className={`px-4 py-1.5 rounded-full transition ${
                      paginationInfo.perPage === size
                        ? "bg-white shadow text-gray-900"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center gap-5">
              <button
                onClick={() => goToPage(paginationInfo.currentPage - 1)}
                disabled={paginationInfo.currentPage === 1}
                className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 transition"
              >
                <Icon path={mdiIcons.mdiChevronLeft} size={0.9} />
              </button>
              <span className="text-gray-500">
                Halaman {paginationInfo.currentPage} / {paginationInfo.lastPage}
              </span>
              <button
                onClick={() => goToPage(paginationInfo.currentPage + 1)}
                disabled={paginationInfo.currentPage === paginationInfo.lastPage}
                className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 transition"
              >
                <Icon path={mdiIcons.mdiChevronRight} size={0.9} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Tambah Pegawai */}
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