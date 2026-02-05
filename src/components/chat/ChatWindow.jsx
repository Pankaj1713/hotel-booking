"use client";
import { MoreVertical, Paperclip, SendHorizontal } from "lucide-react";

export default function ChatWindow() {
  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <header className="px-6 py-4 flex justify-between items-center bg-white border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden">
            <img src="https://i.pravatar.cc/150?u=William" alt="William" />
          </div>
          <span className="font-bold text-gray-800">William</span>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreVertical className="w-5 h-5" />
        </button>
      </header>

      {/* Messages Section */}
      <div className="flex-1 overflow-y-auto p-4 bg-white">
        {/* Sent Message (Dark Navy) */}
        <div className="flex flex-col items-end">
          <div className="max-w-[70%] bg-[#073A56] text-white p-4 rounded-xl rounded-br-none leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque in
            ipsum sit amet nisl gravida porttitor eget at diam.
          </div>
          <span className="text-[10px] text-gray-400 mt-2">12:00 PM</span>
        </div>

        {/* Received Message (Light Gray) */}
        <div className="flex flex-col items-start">
          <div className="max-w-[70%] bg-[#F0F0F0] text-gray-700 p-4 rounded-xl rounded-tl-none shadow-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque in
            ipsum sit amet nisl gravida porttitor eget at diam.
          </div>
          <span className="text-[10px] text-gray-400 mt-2">12:00 PM</span>
        </div>
      </div>

      {/* Message Input Area */}
      <footer className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-2 shadow-sm focus-within:border-gray-300">
          <input
            type="text"
            placeholder="Write message here..."
            className="flex-1 bg-transparent focus:outline-none text-sm text-gray-700"
          />
          <button className="text-gray-400 hover:text-gray-600">
            <Paperclip className="w-5 h-5 -rotate-45" />
          </button>
          <button className="bg-[#1e3a5a] text-white p-2 rounded-lg hover:bg-[#162d46] transition shadow-md">
            <SendHorizontal className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
