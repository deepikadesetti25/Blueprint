import React from 'react';
import { useNotifications } from '../../context/NotificationContext';
import { formatDate } from '../../utils/helpers';
import { FiCheckCircle, FiAlertTriangle, FiInfo, FiTrash2 } from 'react-icons/fi';

export const NotificationList = ({ onClose }) => {
  const { notifications, markAsRead, deleteNotification, markAllAsRead } = useNotifications();

  const icons = {
    success: <FiCheckCircle className="text-emerald-500" size={16} />,
    danger: <FiAlertTriangle className="text-red-500" size={16} />,
    info: <FiInfo className="text-blue-500" size={16} />,
  };

  return (
    <div className="w-80 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden text-left z-50">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <h4 className="text-xs font-bold text-slate-800">Notifications</h4>
        {notifications.length > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-[10px] font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* List */}
      <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
        {notifications.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-400">
            No notifications yet
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markAsRead(notif.id)}
              className={`p-3 transition-colors cursor-pointer hover:bg-slate-50/80 flex items-start gap-2.5 ${
                !notif.read ? 'bg-blue-50/30' : ''
              }`}
            >
              <div className="mt-0.5">{icons[notif.type] || icons.info}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <span className={`text-xs font-bold ${!notif.read ? 'text-slate-850' : 'text-slate-700'}`}>
                    {notif.title}
                  </span>
                  <span className="text-[9px] text-slate-400 shrink-0">{formatDate(notif.timestamp)}</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal">{notif.message}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteNotification(notif.id);
                }}
                className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-md"
              >
                <FiTrash2 size={12} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationList;
