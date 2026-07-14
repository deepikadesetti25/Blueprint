import React, { useState } from 'react';
import ChatWindow from './ChatWindow';
import ChatInput from './ChatInput';
import { MOCK_CHAT_HISTORY } from '../../utils/constants';

export const AIChat = () => {
  const [messages, setMessages] = useState(MOCK_CHAT_HISTORY);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async (text) => {
    // Add user message
    const userMsg = { sender: 'user', text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Mock AI RAG lookup delay
    await new Promise((resolve) => setTimeout(resolve, 1400));

    let aiText = "I'm checking the building code standards for your query. Could you please specify which code section or blueprint room you are referring to?";
    const query = text.toLowerCase();

    if (query.includes('stair') || query.includes('riser') || query.includes('1011.5.2')) {
      aiText = "Under IBC Section 1011.5.2, riser heights must not exceed 7 inches. Your drawing shows 7.25 inches. Redesigning Stair B steps is highly recommended to satisfy safety thresholds.";
    } else if (query.includes('egress') || query.includes('corridor') || query.includes('exit') || query.includes('width')) {
      aiText = "IBC Section 1008.1.1.1 dictates that emergency exit corridors serving an occupant load greater than 50 must have a clear width of at least 44 inches. Your hallway measures 40 inches and fails this requirement.";
    } else if (query.includes('door') || query.includes('clearance') || query.includes('ada') || query.includes('restroom')) {
      aiText = "ADA Section 404.2.4 requires door openings to have a clear maneuvering space of at least 18 inches on the pull side. Room D-204 restroom entrance is restricted to 12 inches because of wall partitions.";
    } else if (query.includes('slope') || query.includes('ramp') || query.includes('1:12')) {
      aiText = "ADA Section 405.2 limits the slope of any accessible ramp run to a maximum ratio of 1:12 (8.33%). Your entry plaza ramp exceeds this threshold with a 1:10 (10%) gradient.";
    } else if (query.includes('strobe') || query.includes('alarm') || query.includes('fire')) {
      aiText = "IBC Section 907.5.2.3.1 requires visual alarm strobe appliances to be mounted between 80 inches and 96 inches above finished floor level. The strobe in Conference Room A is mount at 75 inches.";
    }

    const aiMsg = {
      sender: 'ai',
      text: aiText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft h-[420px] flex flex-col overflow-hidden text-xs">
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between text-left shrink-0">
        <div>
          <h4 className="font-bold text-slate-800">Compliance Expert Copilot</h4>
          <p className="text-[10px] text-slate-400 font-semibold">LANGCHAIN + RAG ACTIVE</p>
        </div>
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white shadow-xs" />
      </div>

      <ChatWindow messages={messages} isTyping={isTyping} />
      <ChatInput onSend={handleSendMessage} disabled={isTyping} />
    </div>
  );
};

export default AIChat;
