import React from 'react';
import { FiSearch } from 'react-icons/fi';

export const SearchBar = ({
  value,
  onChange,
  placeholder = 'Search blueprint audits, code sections...',
  className = '',
}) => {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <span className="absolute left-3 text-slate-400">
        <FiSearch size={18} />
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-800 placeholder-slate-400"
      />
    </div>
  );
};

export default SearchBar;
