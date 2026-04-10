import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  createColumnHelper,
  useReactTable,
  getCoreRowModel,
} from "@tanstack/react-table";
import * as mdiIcons from "@mdi/js";
import { Icon } from "@mdi/react";
import Modal from "../../Components/Modal";
import TambahPegawaiForm from './tambah_pegawai';
import FullscreenLoader from "../../Components/FullscreenLoader";
import { Toast } from "../../Components/alert";
import ActionCell from "../../components/ActionCell";
import FilterBar from "../../components/FilterBar";
import Table from "../../components/Table";
import { fetchWithCSRF, cleanObject } from "../../Utils/api";

const columnHelper = createColumnHelper();

export default function DaftarPegawai() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [paginationInfo, setPaginationInfo] = useState({
    currentPage: 1,
    perPage: 25,
    total: 0,
    lastPage: 1,
  });
  const [filters, setFilters] = useState({
    name: "", email: "", tgl_lahir: "", status: "", jabatan: "", posisi: "",
  });
  const [appliedFilters, setAppliedFilters] = useState({});
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jabatanOptions, setJabatanOptions] = useState([]);
  const [posisiOptions, setPosisiOptions] = useState([]);

  const isFirstLoad = useRef(true);

  // Ambil data jabatan dari server (hanya sekali)
  useEffect(() => {
    const fetchJabatan = async () => {
      try {
        const result = await fetchWithCSRF('/jobs_levels', { method: 'GET' });
        let options = [];
        if (Array.isArray(result)) {
          options = result;
        } else if (result.data && Array.isArray(result.data)) {
          options = result.data;
        } else {
          console.warn('Format response jabatan tidak dikenal', result);
        }

        // Tambahkan opsi "Semua Jabatan" di awal
        setJabatanOptions([{ value: "", label: "Semua Jabatan" }, ...options]);
      } catch (error) {
        console.error('Gagal mengambil data jabatan', error);
        setJabatanOptions([{ value: "", label: "Semua Jabatan" }]);
      }
    };

    fetchJabatan();
  }, []);

  // Ambil nilai jabatan yang dipilih (bisa berupa objek atau string)
  const selectedJabatanValue = useMemo(() => {
    if (!filters.jabatan) return '';
    if (typeof filters.jabatan === 'object' && filters.jabatan.value) return filters.jabatan.value;
    return filters.jabatan; // jika langsung string
  }, [filters.jabatan]);

  // Fetch posisi berdasarkan jabatan terpilih (hanya jika jabatan dipilih)
  useEffect(() => {
    // Reset nilai posisi saat jabatan berubah
    setFilters(prev => ({ ...prev, posisi: "" }));

    if (!selectedJabatanValue) {
      // Jika tidak ada jabatan terpilih, tampilkan opsi placeholder (nonaktif)
      setPosisiOptions([
        { value: "", label: "Pilih Jabatan Terlebih Dahulu", disabled: true }
      ]);
      return;
    }

    const fetchPosisiByJabatan = async () => {
      try {
        const url = `/jobs_positions?level=${encodeURIComponent(selectedJabatanValue)}`;
        const result = await fetchWithCSRF(url, { method: 'GET' });

        let options = [];
        if (Array.isArray(result)) {
          options = result;
        } else if (result.data && Array.isArray(result.data)) {
          options = result.data;
        } else {
          console.warn('Format response posisi tidak dikenal', result);
        }

        // Tambahkan opsi "Semua Posisi" di awal
        setPosisiOptions([{ value: "", label: "Semua Posisi" }, ...options]);
      } catch (error) {
        console.error('Gagal mengambil data Posisi', error);
        setPosisiOptions([{ value: "", label: "Semua Posisi" }]); // fallback sederhana
      }
    };

    fetchPosisiByJabatan();
  }, [selectedJabatanValue]);

  const filterFields = useMemo(() => [
    { name: "name", label: "Nama Lengkap", type: "text", placeholder: "Nama Lengkap . . . . ." },
    { name: "email", label: "Email Address", type: "text", placeholder: "Email Address . . . . ." },
    { name: "tgl_lahir", label: "Tanggal Lahir", type: "date", placeholder: "Tanggal Lahir . . . . ." },
    {
      name: "status",
      label: "Status",
      type: "select",
      options: [
        { value: "t", label: "Aktif" },
        { value: "f", label: "Non-Aktif" },
      ],
      debounceMs: 400,
      isClearable: true,
      placeholder: "Pilih Status . . . . .",
      noOptionsMessage: () => "Status Tidak Ditemukan"
    },
    {
      name: "jabatan",
      label: "Jabatan",
      type: "select",
      async: true,
      loadOptions: async (input, signal) => {
        // Selalu fetch ke server, termasuk saat input kosong
        const query = input ? `?q=${encodeURIComponent(input)}` : '';
        const result = await fetchWithCSRF(`/jobs_levels${query}`, { method: 'GET', signal });
        return result;
      },
      cacheOptions: false, // matikan cache agar selalu fetch ulang
      debounceMs: 400,
      isClearable: true,
      placeholder: "Pilih Jabatan . . . . .",
      noOptionsMessage: () => "Jabatan Tidak Ditemukan"
    },
    {
      name: "posisi",
      label: "Posisi",
      type: "select",
      options: posisiOptions,
      isClearable: true,
      placeholder: "Pilih Posisi . . . . .",
      noOptionsMessage: () => "Posisi Tidak Ditemukan"
    }
  ], [jabatanOptions, posisiOptions]);

  const actions = useMemo(() => [
    {
      label: 'Edit Data',
      icon: mdiIcons.mdiPencil,
      color: 'text-font-header',
      onClick: (rowData) => console.log('Edit', rowData),
    },
    {
      label: 'Hak Akses',
      icon: mdiIcons.mdiMenu,
      color: 'text-font-header',
      onClick: (rowData) => console.log('Hak Akses', rowData),
    },
    {
      label: 'Authentikasi',
      icon: mdiIcons.mdiKeyChain,
      color: 'text-font-header',
      onClick: (rowData) => console.log('Authentikasi', rowData),
    },
    {
      label: 'Hapus',
      icon: mdiIcons.mdiDelete,
      color: 'text-red-600',
      confirm: 'Data yang dihapus tidak dapat dikembalikan. Lanjutkan?',
      onClick: (rowData) => console.log('Delete', rowData),
    },
  ], []);

  // Transformasi data
  const transformData = (items) => items.map(item => ({
    ...item,
    birthInfo: item.birthInfo || 
      `${item.tempat_lahir || ''}${item.tempat_lahir && item.tanggal_lahir ? ', ' : ''}${item.tanggal_lahir || ''}`.trim(),
  }));

  const loadData = async (filterParams = {}, page = 1, perPage = 25) => {
    const isInitial = isFirstLoad.current && 
                      Object.keys(filterParams).length === 0 && 
                      page === 1 && 
                      perPage === 25;

    if (isInitial) {
      setLoading(true);
    } else {
      setIsSearching(true);
    }

    try {
      const body = cleanObject({ ...filterParams, page, per_page: perPage }, ['page', 'per_page']);
      const result = await fetchWithCSRF('/master_pegawai/list_pegawai', { body });
      const transformed = transformData(result.data);
      setData(transformed);
      setPaginationInfo({
        currentPage: result.current_page,
        perPage: result.per_page,
        total: result.total,
        lastPage: result.last_page,
      });
      Toast("success", "Berhasil menampilkan data karyawan.");
    } catch (err) {
      Toast("error", "Gagal mengambil data pegawai. Silakan coba lagi.");
      setData([]);
      setPaginationInfo({
        currentPage: 1,
        perPage: 25,
        total: 0,
        lastPage: 1,
      });
    } finally {
      setLoading(false);
      setIsSearching(false);
      if (isFirstLoad.current) {
        isFirstLoad.current = false;
      }
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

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

  const handleExportXLS = () => console.log("Export XLS", data);
  const handleMigrasi = () => console.log("Migrasi Pegawai");
  const handleAddEmployee = () => setIsModalOpen(true);
  const handleAddSuccess = () => {
    setIsModalOpen(false);
    loadData(appliedFilters, paginationInfo.currentPage, paginationInfo.perPage);
  };
  const handleCancel = () => setIsModalOpen(false);

  // Definisikan kolom tabel
  const columns = useMemo(() => [
    columnHelper.accessor("nama_lengkap", {
      header: "Nama Lengkap",
      cell: info => (
        <div className="flex flex-col">
          <span className="font-semibold text-font-header">{info.getValue()}</span>
          <span className="text-xs text-red-500">{info.row.original.birthInfo}</span>
        </div>
      ),
      meta: { align: "left", className: "py-2" },
    }),
    columnHelper.accessor("email", { 
      header: "Kontak", 
      cell: info => (
        <div className="flex flex-col">
          <span className="font-semibold text-font-header">{info.getValue()}</span>
          <span className="text-xs text-purple-500">No. HP : {info.row.original.no_hp}</span>
        </div>
      ),
      meta: { align: "left" } 
    }),
    columnHelper.accessor("jabatan", {
      header: "Pekerjaan",
      cell: info => (
        <div>
          <span className="font-semibold text-font-header">{info.getValue()}</span>
          <div className="text-md text-green-500">{info.row.original.posisi}</div>
        </div>
      ),
      meta: { align: "center" },
    }),
    columnHelper.accessor("status", {
      header: "Status",
      cell: info => (
        <span
          className={`px-2.5 py-1 rounded-full text-md font-medium
            ${info.getValue() === true
              ? "bg-emerald-500/10 text-emerald-600"
              : "bg-gray-400/10 text-gray-500"}`}
        >
          {info.getValue() === true ? 'Aktif' : 'Non-Aktif'}
        </span>
      ),
      meta: { align: "center" },
    }),
    columnHelper.display({
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <ActionCell
          row={row}
          actions={actions}
          openDropdownId={openDropdownId}
          setOpenDropdownId={setOpenDropdownId}
        />
      ),
      meta: { align: "center" },
    }),
  ], [actions, openDropdownId]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  // Header actions untuk FilterBar
  const headerActions = (
    <>
      <button
        onClick={handleMigrasi}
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
    </>
  );

  if (loading) return <FullscreenLoader text="Memuat data pegawai..." show={true} />;

  return (
    <div className="relative bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden">
      <FilterBar
        fields={filterFields}
        filters={filters}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        isSearching={isSearching}
        alwaysVisible={4}
        headerActions={headerActions}
      />

      <Table
        table={table}
        paginationInfo={paginationInfo}
        onPageSizeChange={handlePageSizeChange}
        goToPage={goToPage}
      />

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