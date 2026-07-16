import React, { useState } from 'react';
import { FiSend } from 'react-icons/fi';

export const ChatInput = ({ onSend, disabled = false }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || disabled) return;
    onSend(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-3 flex gap-2 items-center">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
        placeholder="Ask the AI compliance copilot a question..."
        className="flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-800 placeholder-slate-400"
      />
      <button
        type="submit"
        disabled={!text.trim() || disabled}
        className="p-2 bg-blue-600 hover:bg-blue-700 text-white disabled:bg-blue-300 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <FiSend size={15} />
      </button>
    </form>
  );
};

export default ChatInput;
