import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiShield, FiTrendingUp, FiCpu } from 'react-icons/fi';

export const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Vector-Based PDF Extraction',
      description: 'Our engine extracts room layouts, corridor clearances, egress channels, and stair dimensions directly from vector blueprints.',
      icon: <FiCpu className="text-blue-600" size={22} />,
    },
    {
      title: 'LangGraph RAG Audits',
      description: 'Cross-checks geometry maps against updated municipal code registries (IBC, NFPA, ADA) utilizing semantic search reasoning.',
      icon: <FiShield className="text-emerald-600" size={22} />,
    },
    {
      title: 'Real-time Remediation Playbooks',
      description: 'Provides exact coordinate highlight overlays on blueprints along with step-by-step remediation advice to satisfy city inspectors.',
      icon: <FiTrendingUp className="text-amber-600" size={22} />,
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Header navbar */}
      <header className="h-16 border-b border-slate-100 px-6 md:px-12 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
            A
          </div>
          <span className="font-bold text-slate-800 tracking-wide text-sm">CodeAuditor AI</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/login')}
            className="text-xs font-bold text-slate-600 hover:text-blue-600 transition-colors"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate('/register')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-all shadow-sm"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero section */}
      <main className="flex-1 flex flex-col items-center">
        {/* Banner section */}
        <section className="w-full max-w-7xl px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[10px] font-bold text-blue-700 border border-blue-100 self-start uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping" />
              Automated Building Compliance
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
              Audit Blueprint Code Compliance <span className="text-blue-600">With AI Precision</span>
            </h1>
            
            <p className="text-sm md:text-base text-slate-500 leading-relaxed max-w-xl">
              Upload vector blueprint PDFs, run automated municipal compliance audits, map corridor clearances, and resolve regulatory violations before city inspection. Powered by LangGraph + RAG.
            </p>

            <div className="flex items-center gap-3.5 flex-wrap">
              <button
                onClick={() => navigate('/register')}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center gap-2"
              >
                <span>Get Started Now</span>
                <FiArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-sm rounded-xl transition-all shadow-sm"
              >
                Explore Demo View
              </button>
            </div>
          </div>

          {/* Construction Blueprint Illustration Mock */}
          <div className="relative w-full h-[320px] md:h-[400px] bg-slate-50 border border-slate-200 rounded-2xl shadow-soft flex items-center justify-center p-6 overflow-hidden">
            {/* Blueprint Grid Lines Background */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
            
            {/* Visual SVG blueprint representing design theme */}
            <svg viewBox="0 0 400 250" className="w-full h-full text-slate-400 select-none z-10">
              <rect x="30" y="30" width="340" height="190" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="3 3" />
              <line x1="150" y1="30" x2="150" y2="220" stroke="#3B82F6" strokeWidth="1.5" />
              <line x1="30" y1="120" x2="370" y2="120" stroke="#3B82F6" strokeWidth="1.5" />
              
              {/* Doors/Stairs mocks */}
              <rect x="60" y="50" width="70" height="50" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
              <text x="65" y="65" className="text-[8px] font-bold fill-slate-400">ROOM A</text>
              <rect x="230" y="140" width="100" height="60" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
              <text x="235" y="155" className="text-[8px] font-bold fill-slate-400">STAIRWELL B</text>

              {/* Code tags */}
              <circle cx="280" cy="170" r="10" fill="rgba(239, 68, 68, 0.15)" stroke="#EF4444" strokeWidth="1.5" />
              <circle cx="280" cy="170" r="2" fill="#EF4444" />
              
              <rect x="100" y="150" width="30" height="20" fill="none" stroke="#10B981" strokeWidth="1.5" />
              <circle cx="115" cy="160" r="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10B981" strokeWidth="1.5" />
            </svg>
            <div className="absolute bottom-5 left-5 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm z-20 flex items-center gap-1.5 text-[10px] font-bold text-slate-700">
              <FiCheckCircle className="text-emerald-500" />
              <span>IBC 2026 Code Checks: 94% Pass</span>
            </div>
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section className="w-full bg-slate-50 border-t border-slate-100 py-20 flex justify-center">
          <div className="w-full max-w-7xl px-6 md:px-12 flex flex-col gap-12 text-center">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-black text-slate-800">Complete E2E Building Audit Infrastructure</h2>
              <p className="text-xs text-slate-500">Accelerate regulatory approvals by verifying layout configurations early in project timelines.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-250/60 shadow-soft flex flex-col gap-4 text-left">
                  <span className="p-3 bg-slate-50 border border-slate-100 rounded-xl self-start">{feat.icon}</span>
                  <h4 className="text-sm font-bold text-slate-800">{feat.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-150 bg-white px-6 md:px-12 text-center text-xs text-slate-400 select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-bold text-slate-700 text-sm">CodeAuditor AI</span>
          <span className="text-[10px]">© {new Date().getFullYear()} CodeAuditor. Built strictly for secure municipal validation compliance.</span>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
