import React from 'react';

export const Footer = () => {
  return (
    <footer className="py-4 border-t border-slate-100 bg-white px-6 text-center text-[10px] font-semibold text-slate-400 select-none">
      <div className="flex items-center justify-between">
        <span>© {new Date().getFullYear()} CodeAuditor AI Corp. All rights reserved.</span>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-600 transition-colors">API System Status</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
