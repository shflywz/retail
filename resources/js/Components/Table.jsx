import React from 'react';
import { flexRender } from '@tanstack/react-table';
import { Icon } from '@mdi/react';
import { mdiChevronLeft, mdiChevronRight, mdiDatabaseOutline } from '@mdi/js';

const Table = ({ table, paginationInfo, onPageSizeChange, goToPage }) => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="relative rounded-[28px] bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden">
        {/* Header info */}
        <div className="px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-font-header">
              Daftar Data
            </h1>
            <p className="text-sm text-font-body mt-1">
              Informasi lengkap mengenai data yang terdaftar dalam sistem.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Icon path={mdiDatabaseOutline} size={0.9} />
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
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={table.getAllColumns().length} className="text-center py-10 text-gray-500">
                    Tidak ada data
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map(row => (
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
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-3">
            <span className="text-gray-500">Tampilkan</span>
            <div className="flex rounded-full bg-gray-100 p-1">
              {[25, 50, 100].map(size => (
                <button
                  key={size}
                  onClick={() => onPageSizeChange(size)}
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

          <div className="flex items-center gap-5">
            <button
              onClick={() => goToPage(paginationInfo.currentPage - 1)}
              disabled={paginationInfo.currentPage === 1}
              className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 transition"
            >
              <Icon path={mdiChevronLeft} size={0.9} />
            </button>
            <span className="text-gray-500">
              Halaman {paginationInfo.currentPage} / {paginationInfo.lastPage}
            </span>
            <button
              onClick={() => goToPage(paginationInfo.currentPage + 1)}
              disabled={paginationInfo.currentPage === paginationInfo.lastPage}
              className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 transition"
            >
              <Icon path={mdiChevronRight} size={0.9} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Table;