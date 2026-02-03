import React, { useState } from "react";
import {
  createColumnHelper,
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import * as mdiIcons from "@mdi/js";
import { Icon } from "@mdi/react";

const data = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "Admin", phone: "0812345678", status: "Active" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "Editor", phone: "0823456789", status: "Inactive" },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "Viewer", phone: "0834567890", status: "Active" },
  { id: 4, name: "David", email: "david@example.com", role: "Editor", phone: "0845678901", status: "Inactive" },
  { id: 5, name: "Eve", email: "eve@example.com", role: "Admin", phone: "0856789012", status: "Active" },
  { id: 6, name: "Frank", email: "frank@example.com", role: "Viewer", phone: "0867890123", status: "Inactive" },
];

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor("id", { header: "ID" }),
  columnHelper.accessor("name", { header: "Name" }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("phone", { header: "Phone" }),
  columnHelper.accessor("status", { header: "Status" }),
  columnHelper.accessor("role", {
    header: "Role",
    cell: (info) => {
      let color = "bg-gray-200 text-gray-800";
      if (info.getValue() === "Admin") color = "bg-red-100 text-red-700";
      else if (info.getValue() === "Editor") color = "bg-yellow-100 text-yellow-700";
      else if (info.getValue() === "Viewer") color = "bg-green-100 text-green-700";
      return (
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${color}`}>
          {info.getValue()}
        </span>
      );
    },
  }),
];

export default function Index() {
  const [searchID, setSearchID] = useState("");
  const [searchName, setSearchName] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [searchPhone, setSearchPhone] = useState("");
  const [searchRole, setSearchRole] = useState("");
  const [searchStatus, setSearchStatus] = useState("");
  const [filteredData, setFilteredData] = useState(data);
  const [collapse, setCollapse] = useState(true);

  const handleSearch = () => {
    const filtered = data.filter((row) => {
      const matchID = searchID ? row.id.toString().includes(searchID) : true;
      const matchName = row.name.toLowerCase().includes(searchName.toLowerCase());
      const matchEmail = row.email.toLowerCase().includes(searchEmail.toLowerCase());
      const matchPhone = searchPhone ? row.phone.includes(searchPhone) : true;
      const matchRole = searchRole ? row.role === searchRole : true;
      const matchStatus = searchStatus ? row.status.toLowerCase() === searchStatus.toLowerCase() : true;
      return matchID && matchName && matchEmail && matchPhone && matchRole && matchStatus;
    });
    setFilteredData(filtered);
  };

  const handleExportXLS = () => {
    alert("Export XLS triggered!");
  };

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-sans">
      {/* Search Filters */}
      <div className="max-w-5xl mx-auto mb-6 p-6 bg-white rounded-3xl shadow-lg">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold text-gray-800">Search Form</h2>
          <div className="flex gap-2">
            {/* XLS button with MDI icon */}
            <button
              onClick={handleExportXLS}
              className="p-1 h-5 w-5 bg-green-500 text-white rounded-full shadow hover:bg-green-600 transition-all flex items-center justify-center"
              title="Export XLS"
            >
              <Icon path={mdiIcons.mdiFileExcel} size={0.9} />
            </button>

            <button
              onClick={() => setCollapse(!collapse)}
              className="p-1 h-5 w-5 bg-gray-300 text-gray-800 rounded-full shadow hover:bg-gray-400 transition-all flex items-center justify-center"
              title="Toggle Collapse"
            >
              <Icon path={collapse ? mdiIcons.mdiChevronDown : mdiIcons.mdiChevronUp} size={0.9} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          {/* Always visible 4 fields */}
          <input
            type="text"
            value={searchID}
            onChange={(e) => setSearchID(e.target.value)}
            placeholder="Search by ID"
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          />
          <input
            type="text"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            placeholder="Search by Name"
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          />
          <input
            type="text"
            value={searchEmail}
            onChange={(e) => setSearchEmail(e.target.value)}
            placeholder="Search by Email"
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          />
          <input
            type="text"
            value={searchPhone}
            onChange={(e) => setSearchPhone(e.target.value)}
            placeholder="Search by Phone"
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          />

          {/* Collapse section with animation */}
          <div
            className={`col-span-1 lg:col-span-2 overflow-hidden transition-all duration-500 ${
              collapse ? "max-h-0 opacity-0" : "max-h-40 opacity-100"
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-2">
              <select
                value={searchRole}
                onChange={(e) => setSearchRole(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
              >
                <option value="">All Roles</option>
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </select>
              <select
                value={searchStatus}
                onChange={(e) => setSearchStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
              >
                <option value="">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Cari button aligned right with MDI icon */}
        <div className="flex justify-end">
          <button
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-500 text-white font-medium rounded-full shadow hover:bg-blue-600 transition-all flex items-center gap-2"
          >
            <Icon path={mdiIcons.mdiMagnify} size={0.9} />
            Cari
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="max-w-6xl mx-auto overflow-x-auto">
        <table className="min-w-full bg-white shadow-lg overflow-hidden">
          <thead className="bg-blue-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-100">
            {table.getRowModel().rows.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-400">
                  No users found
                </td>
              </tr>
            )}
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-blue-50 transition-all duration-200"
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-6 py-4 text-gray-800 text-sm font-medium"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
