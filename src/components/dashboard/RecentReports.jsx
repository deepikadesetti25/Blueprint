import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDate, getScoreColor } from '../../utils/helpers';
import Badge from '../common/Badge';
import { FiEye, FiDownload, FiCheckCircle } from 'react-icons/fi';
import reportService from '../../services/reportService';

export const RecentReports = ({ reports = [], onDownload }) => {
  const navigate = useNavigate();

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return <Badge variant="success">Completed</Badge>;
      case 'Auditing':
        return <Badge variant="warning" className="animate-pulse">Auditing</Badge>;
      default:
        return <Badge variant="neutral">Failed</Badge>;
    }
  };

  const handleDownload = async (e, id) => {
    e.stopPropagation();
    if (onDownload) {
      onDownload(id);
    } else {
      await reportService.downloadReportPdf(id);
      alert('Report PDF generated and download started.');
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h4 className="text-xs font-bold text-slate-800">Compliance Audit Reports</h4>
        <button 
          onClick={() => navigate('/reports')} 
          className="text-[10px] font-bold text-blue-600 hover:text-blue-800 transition-colors"
        >
          View all reports
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-5 py-3">Blueprint File</th>
              <th className="px-5 py-3">Audit Date</th>
              <th className="px-5 py-3">Standard</th>
              <th className="px-5 py-3 text-center">Score</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-150 text-xs">
            {reports.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-5 py-10 text-center text-slate-400">
                  No audits found. Upload a blueprint to begin compliance checking.
                </td>
              </tr>
            ) : (
              reports.map((report) => (
                <tr
                  key={report.id}
                  onClick={() => report.status === 'Completed' && navigate(`/report/${report.id}`)}
                  className={`hover:bg-slate-50/50 transition-colors ${
                    report.status === 'Completed' ? 'cursor-pointer' : ''
                  }`}
                >
                  <td className="px-5 py-3.5 font-bold text-slate-700 max-w-xs truncate">
                    {report.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-500">
                    {formatDate(report.uploadDate)}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded text-[10px]">
                      {report.codeStandard}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    {report.status === 'Completed' ? (
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[11px] border ${getScoreColor(report.complianceScore)}`}>
                        {report.complianceScore}%
                      </span>
                    ) : (
                      <span className="text-slate-400 font-medium">--</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    {getStatusBadge(report.status)}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                      {report.status === 'Completed' ? (
                        <>
                          <button
                            onClick={() => navigate(`/report/${report.id}`)}
                            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-all"
                            title="View Report details"
                          >
                            <FiEye size={15} />
                          </button>
                          <button
                            onClick={(e) => handleDownload(e, report.id)}
                            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-all"
                            title="Download PDF Summary"
                          >
                            <FiDownload size={15} />
                          </button>
                        </>
                      ) : (
                        <div className="flex items-center gap-1 text-[10px] text-amber-500 font-medium px-2 py-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                          Analyzing plan...
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentReports;
