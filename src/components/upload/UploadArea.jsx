import React, { useState } from 'react';
import DragDropUpload from './DragDropUpload';
import UploadProgress from './UploadProgress';
import Select from '../common/Select';
import { CODE_STANDARDS } from '../../utils/constants';

export const UploadArea = ({ onUploadStart, isUploading, progress }) => {
  const [selectedStandard, setSelectedStandard] = useState('IBC-2024');

  const handleFileSelect = (file) => {
    if (onUploadStart) {
      onUploadStart(file, selectedStandard);
    }
  };

  return (
    <div className="flex flex-col gap-5 w-full">
      {!isUploading ? (
        <>
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-soft">
            <Select
              label="Select Compliance Code Standard"
              options={CODE_STANDARDS}
              value={selectedStandard}
              onChange={(e) => setSelectedStandard(e.target.value)}
              className="max-w-md"
            />
          </div>
          <DragDropUpload onFileSelect={handleFileSelect} />
        </>
      ) : (
        <UploadProgress progress={progress} />
      )}
    </div>
  );
};

export default UploadArea;
