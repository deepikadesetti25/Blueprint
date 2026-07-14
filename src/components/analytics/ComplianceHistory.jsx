import React, { useState } from 'react';
import { formatDate, getScoreColor } from '../../utils/helpers';
import SearchBar from '../common/SearchBar';
import Pagination from '../common/Pagination';
import Badge from '../common/Badge';

export const ComplianceHistory = ({ reports = [] }) => {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filtered = reports.filter((r) => 
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.codeStandard.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return <Badge variant="success">Passed</Badge>;
      case 'Auditing':
        return <Badge variant="warning">Checking</Badge>;
      default:
        return <Badge variant="neutral">Failed</Badge>;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft overflow-hidden flex flex-col gap-4">
      {/* Header controls */}
      <div className="px-5 py-4 border-b border-slate-100 flex flex-col gap-3">
        <h4 className="text-xs font-bold text-slate-800 text-left">Compliance Archives Registry</h4>
        <SearchBar value={search} onChange={setSearch} placeholder="Filter logs by blueprint name or code standard..." />
      </div>

      {/* Grid Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-5 py-3">Blueprint Plan</th>
              <th className="px-5 py-3">Audit Date</th>
              <th className="px-5 py-3">Standards Reference</th>
              <th className="px-5 py-3 text-center">Score</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-150">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-5 py-8 text-center text-slate-400">
                  No historical reports match search criteria.
                </td>
              </tr>
            ) : (
              paginated.map((report) => (
                <tr key={report.id} className="hover:bg-slate-50/30 transition-colors">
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
                      <span className="text-slate-400">--</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    {getStatusBadge(report.status)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        className="border-t border-slate-100"
      />
    </div>
  );
};

export default ComplianceHistory;
