import React from 'react';
import { FiCpu, FiUser } from 'react-icons/fi';

export const MessageBubble = ({ message = {} }) => {
  const { sender, text, timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } = message;
  const isAI = sender === 'ai';

  return (
    <div className={`flex gap-3 max-w-[85%] ${isAI ? 'self-start' : 'self-end flex-row-reverse'}`}>
      {/* Icon */}
      <div
        className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs border ${
          isAI
            ? 'bg-blue-100 border-blue-200 text-blue-700'
            : 'bg-slate-100 border-slate-200 text-slate-700'
        }`}
      >
        {isAI ? <FiCpu size={14} /> : <FiUser size={14} />}
      </div>

      {/* Bubble text */}
      <div className="flex flex-col gap-1 text-xs">
        <div
          className={`px-4 py-2.5 rounded-xl border text-left leading-relaxed ${
            isAI
              ? 'bg-slate-50 border-slate-200 text-slate-800 rounded-tl-none'
              : 'bg-blue-600 border-blue-600 text-white rounded-tr-none'
          }`}
        >
          <p>{text}</p>
        </div>
        <span className={`text-[9px] text-slate-400 font-semibold px-1 ${!isAI ? 'text-right' : ''}`}>
          {timestamp}
        </span>
      </div>
    </div>
  );
};

export default MessageBubble;
