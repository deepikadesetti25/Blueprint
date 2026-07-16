import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronRight, FiUser } from 'react-icons/fi';
import NotificationBell from '../notifications/NotificationBell';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../common/Avatar';

export const Navbar = () => {
  const { user } = useAuth();
  const location = useLocation();

  // Create simple breadcrumb labels based on route path
  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter((p) => p);
    if (paths.length === 0) return [{ name: 'Home', path: '/' }];

    const breadcrumbs = [{ name: 'Portal', path: '/dashboard' }];
    let currentPath = '';

    paths.forEach((path, index) => {
      currentPath += `/${path}`;
      let name = path.charAt(0).toUpperCase() + path.slice(1);
      if (path.startsWith('rep-') || path === ':id') {
        name = 'Report Details';
      }
      breadcrumbs.push({ name, path: currentPath });
    });

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 select-none shrink-0 z-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
        {breadcrumbs.map((crumb, idx) => {
          const isLast = idx === breadcrumbs.length - 1;
          return (
            <React.Fragment key={crumb.path}>
              {idx > 0 && <FiChevronRight className="text-slate-300" size={14} />}
              {isLast ? (
                <span className="text-slate-800 font-bold">{crumb.name}</span>
              ) : (
                <Link to={crumb.path} className="hover:text-blue-600 transition-colors">
                  {crumb.name}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        <NotificationBell />
        
        <div className="h-5 w-px bg-slate-200" />
        
        {user && (
          <Link to="/profile" className="flex items-center gap-2 hover:opacity-85 transition-opacity">
            <Avatar name={user.name} size="sm" />
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-800 leading-tight">{user.name}</span>
              <span className="text-[10px] text-slate-400 leading-tight">{user.company}</span>
            </div>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
