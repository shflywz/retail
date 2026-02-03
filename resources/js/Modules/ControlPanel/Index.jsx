import React, { useState, useMemo } from "react";
import {
  createColumnHelper,
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import * as mdiIcons from "@mdi/js";
import { Icon } from "@mdi/react";

/* =======================
   Dummy Data
======================= */
const rawData = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "Admin", phone: "0812345678", status: "Active" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "Editor", phone: "0823456789", status: "Inactive" },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "Viewer", phone: "0834567890", status: "Active" },
  { id: 4, name: "David", email: "david@example.com", role: "Editor", phone: "0845678901", status: "Inactive" },
  { id: 5, name: "Eve", email: "eve@example.com", role: "Admin", phone: "0856789012", status: "Active" },
  { id: 6, name: "Frank", email: "frank@example.com", role: "Viewer", phone: "0867890123", status: "Inactive" },
];

/* =======================
   Columns
======================= */
const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor("id", { header: "#" }),
  columnHelper.accessor("name", { header: "Name" }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("phone", { header: "Phone" }),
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
  }),
  columnHelper.accessor("role", {
    header: "Role",
    cell: (info) => {
      const map = {
        Admin: "bg-rose-500/10 text-rose-600",
        Editor: "bg-amber-500/10 text-amber-600",
        Viewer: "bg-sky-500/10 text-sky-600",
      };
      return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${map[info.getValue()]}`}>
          {info.getValue()}
        </span>
      );
    },
  }),
];

/* =======================
   Component
======================= */
export default function Index() {
  /* Pagination */
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 25,
  });

  /* Filters */
  const [collapse, setCollapse] = useState(false);
  const [searchID, setSearchID] = useState("");
  const [searchName, setSearchName] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [searchPhone, setSearchPhone] = useState("");
  const [searchRole, setSearchRole] = useState("");
  const [searchStatus, setSearchStatus] = useState("");

  // state filter YANG SUDAH DI APPLY
  const [appliedSearchID, setAppliedSearchID] = useState("");
  const [appliedSearchName, setAppliedSearchName] = useState("");
  const [appliedSearchEmail, setAppliedSearchEmail] = useState("");
  const [appliedSearchPhone, setAppliedSearchPhone] = useState("");
  const [appliedSearchRole, setAppliedSearchRole] = useState("");
  const [appliedSearchStatus, setAppliedSearchStatus] = useState("");

  /* Filtered Data (concept tetap: client-side) */
  const data = useMemo(() => {
    return rawData.filter((row) => {
      return (
        (!appliedSearchID || String(row.id).includes(appliedSearchID)) &&
        (!appliedSearchName || row.name.toLowerCase().includes(appliedSearchName.toLowerCase())) &&
        (!appliedSearchEmail || row.email.toLowerCase().includes(appliedSearchEmail.toLowerCase())) &&
        (!appliedSearchPhone || row.phone.includes(appliedSearchPhone)) &&
        (!appliedSearchRole || row.role === appliedSearchRole) &&
        (!appliedSearchStatus || row.status === appliedSearchStatus)
      );
    });
  }, [
    appliedSearchID,
    appliedSearchName,
    appliedSearchEmail,
    appliedSearchPhone,
    appliedSearchRole,
    appliedSearchStatus,
  ]);

  /* Actions */
  const handleSearch = () => {
    setAppliedSearchID(searchID);
    setAppliedSearchName(searchName);
    setAppliedSearchEmail(searchEmail);
    setAppliedSearchPhone(searchPhone);
    setAppliedSearchRole(searchRole);
    setAppliedSearchStatus(searchStatus);

    setPagination((p) => ({ ...p, pageIndex: 0 }));
  };

  const handleExportXLS = () => {
    console.log("Export XLS", data);
  };

  /* Table */
  const table = useReactTable({
    data,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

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
              <div className="h-10 w-10 rounded-2xl bg-blue-500 text-white flex items-center justify-center shadow">
                <Icon path={mdiIcons.mdiMagnify} size={1} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Search Filters
                </h2>
                <p className="text-sm text-gray-500">
                  Refine Control Panel based on specific criteria
                </p>
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex gap-2">
              <button
                onClick={handleExportXLS}
                className="h-9 w-9 rounded-full bg-green-500 text-white flex items-center justify-center shadow hover:scale-105 transition"
                title="Export XLS"
              >
                <Icon path={mdiIcons.mdiFileExcel} size={0.85} />
              </button>

              <button
                onClick={() => setCollapse(!collapse)}
                className="h-9 w-9 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center shadow hover:bg-gray-200 transition"
                title="Toggle Filters"
              >
                <Icon
                  path={collapse ? mdiIcons.mdiChevronDown : mdiIcons.mdiChevronUp}
                  size={0.9}
                />
              </button>
            </div>
          </div>

          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { value: searchID, set: setSearchID, placeholder: "User ID" },
              { value: searchName, set: setSearchName, placeholder: "Full Name" },
              { value: searchEmail, set: setSearchEmail, placeholder: "Email Address" },
              { value: searchPhone, set: setSearchPhone, placeholder: "Phone Number" },
            ].map((item, i) => (
              <input
                key={i}
                type="text"
                value={item.value}
                onChange={(e) => item.set(e.target.value)}
                placeholder={item.placeholder}
                className="w-full h-11 px-4 rounded-2xl bg-gray-50 border border-gray-200
                          focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400
                          transition text-sm"
              />
            ))}
          </div>

          {/* Collapse Section */}
          <div
            className={`overflow-hidden transition-all duration-500 ${
              collapse ? "max-h-0 opacity-0" : "max-h-48 opacity-100 mt-5"
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                value={searchRole}
                onChange={(e) => setSearchRole(e.target.value)}
                className="h-11 px-4 rounded-2xl bg-gray-50 border border-gray-200
                          focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition"
              >
                <option value="">All Roles</option>
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </select>

              <select
                value={searchStatus}
                onChange={(e) => setSearchStatus(e.target.value)}
                className="h-11 px-4 rounded-2xl bg-gray-50 border border-gray-200
                          focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition"
              >
                <option value="">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Action */}
          <div className="flex justify-end mt-6">
            <button
              onClick={handleSearch}
              className="h-11 px-6 rounded-full bg-blue-500 text-white font-medium
                        shadow-lg shadow-blue-500/30 hover:bg-blue-600 hover:scale-[1.02]
                        transition flex items-center gap-2"
            >
              <Icon path={mdiIcons.mdiMagnify} size={0.9} />
              Cari
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        
        {/* Surface */}
        <div className="relative rounded-[28px] bg-white/70 backdrop-blur-xlborder border-white/40 shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden">

          {/* Header */}
          <div className="px-8 py-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                Users
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Manage internal users & roles
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Icon path={mdiIcons.mdiDatabaseOutline} size={0.9} />
              {data.length} records
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((header) => (
                      <th
                        key={header.id}
                        className="px-8 py-4 text-left text-[11px]
                                   uppercase tracking-widest text-gray-500 font-semibold"
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>

              <tbody className="divide-y divide-gray-200/60">
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="group transition hover:bg-white hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-8 py-5 text-sm text-gray-800 whitespace-nowrap"
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">

            {/* Rows */}
            <div className="flex items-center gap-3">
              <span className="text-gray-500">Rows</span>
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
                Page {pagination.pageIndex + 1} / {table.getPageCount()}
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

    </div>
  );
}
