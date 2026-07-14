import React, { useState, useRef } from 'react';
import { FiUploadCloud, FiFileText } from 'react-icons/fi';

export const DragDropUpload = ({ onFileSelect }) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        onFileSelect(file);
      } else {
        alert('Invalid file format. Please upload a PDF blueprint.');
      }
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      onFileSelect(file);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer bg-slate-50/20 ${
        isDragActive ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-slate-350'
      }`}
      onClick={onButtonClick}
    >
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,application/pdf"
        onChange={handleChange}
      />
      
      <div className="p-4 bg-blue-50 text-blue-600 rounded-full mb-3 border border-blue-100 shadow-xs">
        <FiUploadCloud size={28} />
      </div>
      
      <h3 className="text-sm font-bold text-slate-800 mb-1">
        Drag & drop building blueprint PDF here
      </h3>
      <p className="text-xs text-slate-500 mb-4 max-w-xs">
        or click to browse your files. Only PDF format blueprints are accepted (Max 50MB).
      </p>
      
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-soft">
        <FiFileText size={14} className="text-slate-400" />
        Choose Blueprint PDF
      </span>
    </div>
  );
};

export default DragDropUpload;
