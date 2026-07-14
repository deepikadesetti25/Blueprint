import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import Topbar from '../components/layout/Topbar';
import Footer from '../components/layout/Footer';
import PDFViewer from '../components/pdf/PDFViewer';
import ComplianceScoreCard from '../components/report/ComplianceScoreCard';
import ComplianceSummary from '../components/report/ComplianceSummary';
import RecommendationCard from '../components/report/RecommendationCard';
import ViolationList from '../components/report/ViolationList';
import DownloadReport from '../components/report/DownloadReport';
import AIChat from '../components/chat/AIChat';
import reportService from '../services/reportService';
import Loader from '../components/common/Loader';
import { useNotifications } from '../context/NotificationContext';
import { FiSliders, FiMessageSquare, FiInfo, FiChevronLeft } from 'react-icons/fi';

export const ComplianceReport = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useNotifications();

  const [report, setReport] = useState(null);
  const [selectedViolation, setSelectedViolation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('violations'); // violations, chat, recommendations

  const fetchReport = async () => {
    try {
      const data = await reportService.getReportById(id);
      if (data) {
        setReport(data);
        if (data.violations && data.violations.length > 0) {
          setSelectedViolation(data.violations[0]);
        }
      } else {
        showToast('Report not found', 'danger');
        navigate('/dashboard');
      }
    } catch (err) {
      console.error(err);
      showToast('Error loading report', 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [id]);

  const handleStatusChange = async (violationId, newStatus) => {
    try {
      const updatedReport = await reportService.updateViolationStatus(id, violationId, newStatus);
      setReport(updatedReport);
      
      // Update selected violation reference
      const updatedViol = updatedReport.violations.find((v) => v.id === violationId);
      setSelectedViolation(updatedViol);

      showToast(`Violation status updated to ${newStatus}.`, 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to update status', 'danger');
    }
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  if (!report) {
    return null;
  }

  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <Topbar />
        
        {/* Main interactive split workspace */}
        <div className="flex-grow flex flex-col md:flex-row min-h-0 overflow-hidden">
          
          {/* Left blueprint workspace */}
          <div className="flex-1 flex flex-col min-h-0 border-r border-slate-200">
            <div className="p-4 bg-white border-b border-slate-200 flex items-center justify-between shrink-0">
              <button
                onClick={() => navigate('/dashboard')}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
              >
                <FiChevronLeft size={16} />
                <span>Return to Dashboard</span>
              </button>
              <DownloadReport reportId={report.id} />
            </div>

            {/* Interactive Drawing Canvas */}
            <PDFViewer
              report={report}
              selectedViolation={selectedViolation}
              onSelectViolation={setSelectedViolation}
            />
          </div>

          {/* Right compliance report inspector drawer */}
          <div className="w-full md:w-96 flex flex-col bg-slate-50 shrink-0 h-full overflow-hidden border-l border-slate-200">
            
            {/* Quick Summary Cards (Score and metadata summary) */}
            <div className="p-4 bg-white border-b border-slate-250 flex flex-col gap-4 shrink-0">
              <ComplianceScoreCard score={report.complianceScore} />
              <ComplianceSummary report={report} />
            </div>

            {/* Controls Tabs */}
            <div className="flex bg-white border-b border-slate-200 text-xs shrink-0 select-none font-bold">
              <button
                onClick={() => setActiveTab('violations')}
                className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'violations'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <FiSliders size={13} />
                <span>Violations</span>
              </button>
              
              <button
                onClick={() => setActiveTab('recommendations')}
                className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'recommendations'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <FiInfo size={13} />
                <span>Remediation</span>
              </button>

              <button
                onClick={() => setActiveTab('chat')}
                className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'chat'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <FiMessageSquare size={13} />
                <span>AI Copilot</span>
              </button>
            </div>

            {/* Scrollable Tab Panels */}
            <div className="flex-1 overflow-y-auto p-4 min-h-0">
              {activeTab === 'violations' && (
                <ViolationList
                  violations={report.violations}
                  selectedViolation={selectedViolation}
                  onSelectViolation={setSelectedViolation}
                  onStatusChange={handleStatusChange}
                />
              )}
              {activeTab === 'recommendations' && (
                <RecommendationCard report={report} />
              )}
              {activeTab === 'chat' && (
                <AIChat />
              )}
            </div>
            
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default ComplianceReport;
