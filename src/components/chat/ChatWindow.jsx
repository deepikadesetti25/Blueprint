import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import { FiCpu } from 'react-icons/fi';

export const ChatWindow = ({ messages = [], isTyping = false }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  return (
    <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-4 min-h-0 bg-slate-50/50">
      {messages.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-400">
          <div className="p-3 bg-blue-50 text-blue-500 rounded-full mb-3 border border-blue-100">
            <FiCpu size={24} />
          </div>
          <h4 className="text-xs font-bold text-slate-800">Compliance Assistant Chat</h4>
          <p className="text-[10px] text-slate-500 max-w-[200px] mt-1 leading-normal">
            Ask any questions regarding code violations, IBC rules, or ADA guidelines.
          </p>
        </div>
      ) : (
        messages.map((msg, idx) => <MessageBubble key={idx} message={msg} />)
      )}

      {/* Typing loader */}
      {isTyping && (
        <div className="flex gap-3 self-start max-w-[80%] items-center animate-pulse">
          <div className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center bg-blue-50 border border-blue-100 text-blue-500 text-xs">
            <FiCpu size={14} className="animate-spin" />
          </div>
          <div className="bg-slate-100 border border-slate-200 px-3 py-2 rounded-xl rounded-tl-none text-slate-500 text-[10px] font-semibold">
            Assistant is querying code base...
          </div>
        </div>
      )}

      <div ref={scrollRef} />
    </div>
  );
};

export default ChatWindow;
