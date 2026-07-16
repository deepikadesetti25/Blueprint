import React, { useState, useEffect } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import Topbar from '../components/layout/Topbar';
import Footer from '../components/layout/Footer';
import ViolationList from '../components/report/ViolationList';
import uploadService from '../services/uploadService';
import reportService from '../services/reportService';
import { useNotifications } from '../context/NotificationContext';
import Loader from '../components/common/Loader';
import { FiAlertOctagon } from 'react-icons/fi';

export const Violations = () => {
  const [violations, setViolations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedViolation, setSelectedViolation] = useState(null);
  const [allReports, setAllReports] = useState([]);
  const { showToast } = useNotifications();

  const fetchViolations = async () => {
    try {
      const reports = await uploadService.getReports();
      setAllReports(reports);
      
      const completed = reports.filter((r) => r.status === 'Completed');
      // Compile all violations from reports with blueprint source context
      const compiled = completed.reduce((arr, report) => {
        const violsWithContext = report.violations.map((v) => ({
          ...v,
          reportId: report.id,
          blueprintName: report.name,
        }));
        return [...arr, ...violsWithContext];
      }, []);

      setViolations(compiled);
      if (compiled.length > 0) {
        setSelectedViolation(compiled[0]);
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to load violations registry', 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchViolations();
  }, []);

  const handleStatusChange = async (violationId, newStatus) => {
    try {
      // Find which report this violation belongs to
      const targetViol = violations.find((v) => v.id === violationId);
      if (!targetViol) return;

      await reportService.updateViolationStatus(targetViol.reportId, violationId, newStatus);
      showToast(`Status updated to ${newStatus}.`, 'success');
      fetchViolations(); // Reload compiled violations
    } catch (err) {
      console.error(err);
      showToast('Failed to update status', 'danger');
    }
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <Topbar />

        <main className="flex-1 overflow-hidden p-6 flex flex-col gap-5 text-left">
          <div>
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
              <FiAlertOctagon className="text-rose-500 animate-pulse" size={20} />
              Active Violations Registry
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Browse, search, and update resolution states for all code infractions discovered by CodeAuditor AI.
            </p>
          </div>

          <div className="flex-1 min-h-0 bg-white border border-slate-200 rounded-xl p-5 shadow-soft">
            <ViolationList
              violations={violations}
              selectedViolation={selectedViolation}
              onSelectViolation={setSelectedViolation}
              onStatusChange={handleStatusChange}
            />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Violations;
