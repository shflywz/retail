import React, { useState } from 'react';
import { Icon } from '@mdi/react';
import { mdiMagnify, mdiChevronDown, mdiChevronUp, mdiLoading } from '@mdi/js';
import DatePicker from './DatePicker'; // Sesuaikan path
import CustomSelect from './CustomSelect'; // Sesuaikan path

/**
 * FilterBar – Komponen filter dinamis.
 * @param {Object} props
 * @param {Array} props.fields - Daftar field filter, setiap field memiliki:
 *   - name: string
 *   - label: string
 *   - type: 'text'|'select'|'date'|dll
 *   - placeholder?: string
 *   - options?: array untuk select [{ value, label }]
 *   - isMulti?: boolean (untuk select multi)
 *   - isClearable?: boolean (default true untuk select)
 *   - async?: boolean (untuk select async)
 *   - loadOptions?: function (input, signal) => Promise (untuk async)
 *   - debounceMs?: number (default 400)
 *   - isLoading?: boolean (loading state manual)
 *   - dateProps?: object (opsional props tambahan untuk DatePicker)
 * @param {Object} props.filters - State filter saat ini
 * @param {function} props.onFilterChange - Callback saat nilai berubah (name, value)
 * @param {function} props.onSearch - Callback saat tombol cari diklik
 * @param {boolean} props.isSearching - Status loading pencarian
 * @param {number} props.alwaysVisible - Jumlah field yang selalu tampil (default 4)
 * @param {React.ReactNode} props.headerActions - Elemen aksi tambahan di header (opsional)
 */
const FilterBar = ({
  fields,
  filters,
  onFilterChange,
  onSearch,
  isSearching = false,
  alwaysVisible = 4,
  headerActions = null,
}) => {
  const [collapse, setCollapse] = useState(true);
  const alwaysFields = fields.slice(0, alwaysVisible);
  const collapseFields = fields.slice(alwaysVisible);

  const renderField = (field) => {
    const baseClassName = "form-underline w-full";

    // Handle tipe select dengan CustomSelect
    if (field.type === 'select') {
      const isMulti = field.isMulti || false;
      const isClearable = field.isClearable !== undefined ? field.isClearable : true;
      const options = field.options || [];

      // Tentukan selectedValue berdasarkan apakah field async
      const selectedValue = field.async
        ? (filters[field.name] && typeof filters[field.name] === 'object' ? filters[field.name] : null)
        : isMulti
          ? options.filter(opt => filters[field.name]?.includes(opt.value))
          : options.find(opt => opt.value === filters[field.name]) || null;

      const handleSelectChange = (newValue) => {
        if (isMulti) {
          const values = newValue ? newValue.map(opt => opt.value) : [];
          onFilterChange(field.name, values);
        } else {
          if (field.async) {
            // Simpan objek penuh jika ada, null jika clear
            onFilterChange(field.name, newValue ? newValue : null);
          } else {
            const value = newValue ? newValue.value : '';
            onFilterChange(field.name, value);
          }
        }
      };

      return (
        <div key={field.name} className="form-field">
          <label className="form-label text-font-body">{field.label}</label>
          <CustomSelect
            value={selectedValue}
            onChange={handleSelectChange}
            options={options}
            placeholder={field.placeholder || "Pilih..."}
            isClearable={isClearable}
            isMulti={isMulti}
            className="w-full"
            // Props async
            async={field.async}
            loadOptions={field.loadOptions}
            debounceMs={field.debounceMs}
            isLoading={field.isLoading}
            noOptionsMessage={field.noOptionsMessage}
          />
        </div>
      );
    }

    // Handle tipe date dengan DatePicker
    if (field.type === 'date') {
      const datePickerProps = field.dateProps || {};
      return (
        <div key={field.name} className="form-field">
          <DatePicker
            label={field.label}
            placeholder={field.placeholder || "Pilih tanggal"}
            value={filters[field.name] || null}
            onChange={(value) => onFilterChange(field.name, value)}
            className="w-full"
            {...datePickerProps}
          />
        </div>
      );
    }

    // Default untuk tipe text, number, email, dll
    return (
      <div key={field.name} className="form-field">
        <label className="form-label text-font-body">{field.label}</label>
        <input
          type={field.type || 'text'}
          value={filters[field.name] || ''}
          onChange={(e) => onFilterChange(field.name, e.target.value)}
          placeholder={field.placeholder}
          className={`${baseClassName} 
          placeholder:text-gray-400 
          placeholder:text-md`}
        />
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto mb-4 mt-4">
      <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-3xl bg-brand text-white flex items-center justify-center shadow">
              <Icon path={mdiMagnify} size={1} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-font-header">Form Pencarian</h2>
              <p className="text-sm text-font-body">
                Silahkan isi filter untuk mempermudah pencarian.
              </p>
            </div>
          </div>

          {/* Header Actions */}
          <div className="flex gap-2">
            {headerActions}
            {collapseFields.length > 0 && (
              <button
                onClick={() => setCollapse(!collapse)}
                className="h-9 w-9 rounded-full bg-brand-muted text-white flex items-center justify-center shadow hover:scale-105 transition"
                title="Toggle Filters"
              >
                <Icon
                  path={collapse ? mdiChevronDown : mdiChevronUp}
                  size={0.9}
                />
              </button>
            )}
          </div>
        </div>

        {/* Fields always visible */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {alwaysFields.map(field => renderField(field))}
        </div>

        {/* Collapsible fields */}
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

        {/* Search Button */}
        <div className="flex justify-end mt-6">
          <button
            onClick={onSearch}
            disabled={isSearching}
            className="h-10 px-3 rounded-lg bg-brand text-white font-medium
                      hover:scale-[1.02] transition flex items-center gap-2
                      disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSearching ? (
              <Icon path={mdiLoading} size={0.9} className="animate-spin" />
            ) : (
              <Icon path={mdiMagnify} size={0.9} />
            )}
            {isSearching ? "Mencari..." : "Cari Data"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;