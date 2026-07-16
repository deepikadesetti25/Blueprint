import React, { useState } from 'react';
import ViolationCard from './ViolationCard';
import { SearchBar } from '../common/SearchBar';
import { FiFilter, FiSliders } from 'react-icons/fi';

export const ViolationList = ({
  violations = [],
  selectedViolation,
  onSelectViolation,
  onStatusChange,
}) => {
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Filter conditions
  const filteredViolations = violations.filter((v) => {
    const matchesSearch =
      v.title.toLowerCase().includes(search.toLowerCase()) ||
      v.codeSection.toLowerCase().includes(search.toLowerCase()) ||
      v.location.toLowerCase().includes(search.toLowerCase());

    const matchesSeverity = severityFilter === 'All' || v.severity === severityFilter;
    const matchesStatus = statusFilter === 'All' || v.status === statusFilter;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-4 text-left h-full">
      {/* Controls panel */}
      <div className="flex flex-col gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Filter violations..." />
        
        <div className="flex items-center gap-2 flex-wrap text-xs">
          {/* Severity selector */}
          <div className="flex items-center gap-1.5 border border-slate-200 bg-white px-2.5 py-1.5 rounded-lg text-slate-600">
            <FiFilter className="text-slate-400" size={13} />
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-transparent focus:outline-none font-semibold text-slate-700 cursor-pointer"
            >
              <option value="All">All Severities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Status selector */}
          <div className="flex items-center gap-1.5 border border-slate-200 bg-white px-2.5 py-1.5 rounded-lg text-slate-600">
            <FiSliders className="text-slate-400" size={13} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent focus:outline-none font-semibold text-slate-700 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="Resolved">Resolved</option>
              <option value="Disputed">Disputed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Map list */}
      <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-3">
        {filteredViolations.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400 bg-slate-50/55 border border-slate-200 border-dashed rounded-xl">
            No compliance violations matched your criteria.
          </div>
        ) : (
          filteredViolations.map((viol) => (
            <ViolationCard
              key={viol.id}
              violation={viol}
              isSelected={selectedViolation?.id === viol.id}
              onClick={() => onSelectViolation(viol)}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ViolationList;
