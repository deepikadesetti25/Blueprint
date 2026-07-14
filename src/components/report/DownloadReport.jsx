import React, { useState } from 'react';
import Button from '../common/Button';
import { FiDownload, FiLoader } from 'react-icons/fi';
import reportService from '../../services/reportService';

export const DownloadReport = ({ reportId }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await reportService.downloadReportPdf(reportId);
      alert('Your compliance audit report PDF download has started.');
    } catch (err) {
      console.error(err);
      alert('Failed to export PDF.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Button
      variant="secondary"
      size="sm"
      disabled={isDownloading}
      onClick={handleDownload}
      className="flex items-center gap-1.5"
    >
      {isDownloading ? (
        <>
          <FiLoader className="animate-spin text-slate-400" size={14} />
          <span>Exporting...</span>
        </>
      ) : (
        <>
          <FiDownload size={14} className="text-slate-500" />
          <span>Export Audit PDF</span>
        </>
      )}
    </Button>
  );
};

export default DownloadReport;
