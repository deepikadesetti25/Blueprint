import React, { useState, useEffect } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import Topbar from '../components/layout/Topbar';
import Footer from '../components/layout/Footer';
import StatisticsCards from '../components/dashboard/StatisticsCards';
import DashboardCards from '../components/dashboard/DashboardCards';
import RecentReports from '../components/dashboard/RecentReports';
import RecentUploads from '../components/dashboard/RecentUploads';
import QuickActions from '../components/dashboard/QuickActions';
import ComplianceOverview from '../components/dashboard/ComplianceOverview';
import ComplianceChart from '../components/charts/ComplianceChart';
import StatusPieChart from '../components/charts/StatusPieChart';
import MonthlyReportsChart from '../components/charts/MonthlyReportsChart';
import uploadService from '../services/uploadService';
import analyticsService from '../services/analyticsService';
import { calculateViolationStats } from '../utils/helpers';
import { useNotifications } from '../context/NotificationContext';
import Loader from '../components/common/Loader';

export const Dashboard = () => {
  const [reports, setReports] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addNotification } = useNotifications();

  const fetchDashboardData = async () => {
    try {
      const data = await uploadService.getReports();
      setReports(data);
      const trends = await analyticsService.getComplianceTrends();
      const activity = await analyticsService.getMonthlyActivity();
      setAnalytics({ trends, activity });
    } catch (err) {
      console.error('Failed to fetch dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();

    // Listen for custom background audit completed events!
    // This gives the application an extremely premium, reactive feel!
    const handleAuditComplete = (e) => {
      const { reportName, violationsCount } = e.detail;
      addNotification(
        'Compliance Check Complete',
        `Blueprint "${reportName}" has completed auditing. ${violationsCount} violations identified.`,
        'success'
      );
      fetchDashboardData(); // Refresh list to show newly audited report
    };

    window.addEventListener('audit_completed', handleAuditComplete);
    return () => window.removeEventListener('audit_completed', handleAuditComplete);
  }, []);

  if (loading) {
    return <Loader fullScreen />;
  }

  // Calculate high risk and total counts for pie chart
  const completed = reports.filter((r) => r.status === 'Completed');
  const allViolations = completed.reduce((arr, r) => [...arr, ...r.violations], []);
  const violationStats = calculateViolationStats(allViolations);

  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <Topbar />
        
        {/* Scrollable Dashboard Panel */}
        <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {/* Quick Actions */}
          <QuickActions />

          {/* Core Metrics */}
          <StatisticsCards reports={reports} />

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Compliance Trend Chart */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-soft lg:col-span-2 text-left">
              <h4 className="text-xs font-bold text-slate-800 mb-4">Historical Compliance Score Trajectory</h4>
              <ComplianceChart data={analytics?.trends} />
            </div>

            {/* Severity Doughnut Chart */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-soft text-left">
              <h4 className="text-xs font-bold text-slate-800 mb-4 font-black">Active Severity Breakdown</h4>
              <StatusPieChart
                high={violationStats.high || 4}
                medium={violationStats.medium || 6}
                low={violationStats.low || 8}
              />
            </div>
          </div>

          {/* Second Row Charts & Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Activity Chart */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-soft text-left">
              <h4 className="text-xs font-bold text-slate-800 mb-4 font-black">Monthly Blueprint Auditing Volume</h4>
              <MonthlyReportsChart data={analytics?.activity} />
            </div>

            {/* Compliance Failures Deficit List */}
            <div className="lg:col-span-2">
              <ComplianceOverview reports={reports} />
            </div>
          </div>

          {/* Recent list layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RecentReports reports={reports} />
            </div>
            <div>
              <RecentUploads reports={reports} />
            </div>
          </div>

          {/* Info/Guide banner cards */}
          <DashboardCards />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
