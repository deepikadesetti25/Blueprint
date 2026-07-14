import React, { useState, useEffect } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import Topbar from '../components/layout/Topbar';
import Footer from '../components/layout/Footer';
import AnalyticsCards from '../components/analytics/AnalyticsCards';
import RiskStatistics from '../components/analytics/RiskStatistics';
import ComplianceChart from '../components/charts/ComplianceChart';
import ViolationChart from '../components/charts/ViolationChart';
import MonthlyReportsChart from '../components/charts/MonthlyReportsChart';
import analyticsService from '../services/analyticsService';
import Loader from '../components/common/Loader';
import { FiBarChart2 } from 'react-icons/fi';

export const Analytics = () => {
  const [loading, setLoading] = useState(true);
  const [trends, setTrends] = useState(null);
  const [violations, setViolations] = useState(null);
  const [monthly, setMonthly] = useState(null);
  const [stats, setStats] = useState(null);

  const loadAnalytics = async () => {
    try {
      const dataTrends = await analyticsService.getComplianceTrends();
      const dataViolations = await analyticsService.getViolationDistribution();
      const dataMonthly = await analyticsService.getMonthlyActivity();
      const dataStats = await analyticsService.getRiskStatistics();

      setTrends(dataTrends);
      setViolations(dataViolations);
      setMonthly(dataMonthly);
      setStats(dataStats);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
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

        <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 text-left">
          <div>
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
              <FiBarChart2 className="text-blue-600" size={20} />
              Compliance Performance Analytics
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Deep dive into historical audit reports, average blueprint compliance trends, and risk statistics.
            </p>
          </div>

          {/* Quick Metrics */}
          <AnalyticsCards trends={trends} />

          {/* Core Graphs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Historical chart */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-soft lg:col-span-2">
              <h4 className="text-xs font-bold text-slate-800 mb-4">Historical Compliance Score Trajectory</h4>
              <ComplianceChart data={trends} />
            </div>

            {/* Severity statistics cards */}
            <RiskStatistics stats={stats} />
          </div>

          {/* Second Row Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Category breakdown */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-soft">
              <h4 className="text-xs font-bold text-slate-800 mb-4">Violations Frequency by Building System</h4>
              <ViolationChart data={violations} />
            </div>

            {/* Audit volume */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-soft">
              <h4 className="text-xs font-bold text-slate-800 mb-4">Audit Pass / Deficit Monthly Ratios</h4>
              <MonthlyReportsChart data={monthly} />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Analytics;
