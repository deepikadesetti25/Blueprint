import React, { useState, useEffect } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import Topbar from '../components/layout/Topbar';
import Footer from '../components/layout/Footer';
import ComplianceHistory from '../components/analytics/ComplianceHistory';
import uploadService from '../services/uploadService';
import Loader from '../components/common/Loader';
import { FiFileText } from 'react-icons/fi';

export const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    uploadService
      .getReports()
      .then((data) => {
        setReports(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <Topbar />

        <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 text-left">
          <div>
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
              <FiFileText className="text-blue-600" size={20} />
              Compliance Reports Registry
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Access the complete archives of historical blueprints audited by the AI auditor engine.
            </p>
          </div>

          <div className="flex-grow">
            <ComplianceHistory reports={reports} />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Reports;
