import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import Topbar from '../components/layout/Topbar';
import Footer from '../components/layout/Footer';
import UploadCard from '../components/upload/UploadCard';
import uploadService from '../services/uploadService';
import { useNotifications } from '../context/NotificationContext';
import RecentUploads from '../components/dashboard/RecentUploads';

export const UploadBlueprint = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [reports, setReports] = useState([]);
  const { addNotification } = useNotifications();
  const navigate = useNavigate();

  const handleUploadStart = async (file, codeStandard) => {
    setIsUploading(true);
    setProgress(0);
    try {
      const newReport = await uploadService.uploadBlueprint(
        file,
        codeStandard,
        (percent) => setProgress(percent)
      );
      
      addNotification(
        'Upload Successful',
        `Blueprint "${file.name}" uploaded successfully. Egress & safety checks initialized.`,
        'info'
      );
      
      // Delay slightly for visual effect then redirect
      setTimeout(() => {
        setIsUploading(false);
        navigate('/dashboard');
      }, 800);
      
    } catch (err) {
      console.error(err);
      addNotification('Upload Failed', 'Failed to process blueprint PDF. Please try again.', 'danger');
      setIsUploading(false);
    }
  };

  // Fetch recent uploads to display on uploader sidebar
  React.useEffect(() => {
    uploadService.getReports().then(setReports).catch(console.error);
  }, []);

  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden">
      <Sidebar />
      
      <div className="flex-grow flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <Topbar />
        
        <main className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Upload Card Section */}
          <div className="lg:col-span-2">
            <UploadCard
              onUploadStart={handleUploadStart}
              isUploading={isUploading}
              progress={progress}
            />
          </div>

          {/* Sidebar recent uploads view */}
          <div>
            <RecentUploads reports={reports} />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default UploadBlueprint;
