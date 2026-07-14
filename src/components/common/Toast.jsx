import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotifications } from '../../context/NotificationContext';
import { FiCheckCircle, FiAlertTriangle, FiXCircle, FiInfo } from 'react-icons/fi';

export const ToastContainer = () => {
  const { toasts } = useNotifications();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  );
};

const ToastItem = ({ toast }) => {
  const icons = {
    success: <FiCheckCircle className="text-emerald-500" size={18} />,
    warning: <FiAlertTriangle className="text-amber-500" size={18} />,
    danger: <FiXCircle className="text-rose-500" size={18} />,
    info: <FiInfo className="text-blue-500" size={18} />,
  };

  const bgStyles = {
    success: 'bg-emerald-50 border-emerald-150',
    warning: 'bg-amber-50 border-amber-150',
    danger: 'bg-rose-50 border-rose-150',
    info: 'bg-blue-50 border-blue-150',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: -10 }}
      className={`flex items-start gap-3 p-4 bg-white border rounded-xl shadow-lg border-slate-100 ${bgStyles[toast.type] || 'bg-white'}`}
    >
      <div className="mt-0.5">{icons[toast.type] || icons.info}</div>
      <div className="flex-1">
        <p className="text-xs font-semibold text-slate-800">{toast.message}</p>
      </div>
    </motion.div>
  );
};

export default ToastContainer;
