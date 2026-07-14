import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiGrid, 
  FiUploadCloud, 
  FiAlertTriangle, 
  FiBarChart2, 
  FiFileText, 
  FiSettings, 
  FiUser, 
  FiHelpCircle,
  FiLogOut
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export const Sidebar = () => {
  const { logout, user } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <FiGrid size={18} /> },
    { name: 'Upload Blueprint', path: '/upload', icon: <FiUploadCloud size={18} /> },
    { name: 'Violations', path: '/violations', icon: <FiAlertTriangle size={18} /> },
    { name: 'Analytics', path: '/analytics', icon: <FiBarChart2 size={18} /> },
    { name: 'Reports', path: '/reports', icon: <FiFileText size={18} /> },
    { name: 'Settings', path: '/settings', icon: <FiSettings size={18} /> },
    { name: 'Profile', path: '/profile', icon: <FiUser size={18} /> },
    { name: 'Help', path: '/help', icon: <FiHelpCircle size={18} /> },
  ];

  return (
    <aside className="w-64 border-r border-slate-200 bg-white flex flex-col h-full select-none z-10 shrink-0">
      {/* Brand Logo */}
      <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-100">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
          A
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-slate-800 text-sm tracking-wide">CodeAuditor AI</span>
          <span className="text-[10px] font-semibold text-slate-400">BUILDING CODE COMPLIANCE</span>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-4 py-6 flex flex-col gap-1.5 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${
                isActive
                  ? 'bg-blue-50 text-blue-600 border border-blue-100 shadow-xs'
                  : 'text-slate-600 border border-transparent hover:bg-slate-50 hover:text-slate-800'
              }`
            }
          >
            <span className="text-slate-400 group-hover:text-blue-500">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Footer Profile */}
      <div className="p-4 border-t border-slate-100 flex flex-col gap-3">
        {user && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 text-blue-700 font-bold flex items-center justify-center text-xs">
              {user.name.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs font-bold text-slate-800 truncate leading-none mb-1">{user.name}</span>
              <span className="text-[10px] text-slate-400 truncate leading-none">{user.role}</span>
            </div>
          </div>
        )}
        <button
          onClick={logout}
          className="flex items-center justify-center gap-2 w-full px-3 py-2 text-xs font-semibold text-rose-600 bg-rose-50/50 hover:bg-rose-50 border border-rose-100/50 hover:border-rose-100 rounded-lg transition-all"
        >
          <FiLogOut size={14} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
