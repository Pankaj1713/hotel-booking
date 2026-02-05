"use client";
import { Search, ListFilter } from "lucide-react";

const CHATS = [
  {
    id: 1,
    name: "Brenda",
    msg: "Nulla venenatis ullamcorper dui..",
    time: "12:00 PM",
    unread: 1,
  },
  {
    id: 2,
    name: "William",
    msg: "Nulla venenatis ullamcorper dui..",
    time: "12:00 PM",
    active: true,
  },
  {
    id: 3,
    name: "Olivia",
    msg: "Nulla venenatis ullamcorper dui..",
    time: "12:00 PM",
  },
  {
    id: 4,
    name: "Jenny",
    msg: "Nulla venenatis ullamcorper...",
    time: "12:00 PM",
  },
  {
    id: 5,
    name: "James",
    msg: "Nulla venenatis ullamcorper dui..",
    time: "12:00 PM",
  },
];

export default function ChatSidebar() {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Search Header */}
      <div className="p-4 flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none text-sm"
          />
        </div>
        <button className="p-2 bg-[#1e3a5a] text-white rounded-lg hover:bg-opacity-90 transition">
          <ListFilter className="w-5 h-5" />
        </button>
      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto">
        {CHATS.map((chat) => (
          <div
            key={chat.id}
            className={`flex items-center gap-3 px-4 py-4 cursor-pointer transition-all border-l-4 
              ${
                chat.active
                  ? "bg-gray-100 border-[#1e3a5a]"
                  : "bg-white border-transparent hover:bg-gray-50"
              }`}
          >
            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
              <img
                src={`https://i.pravatar.cc/150?u=${chat.name}`}
                alt={chat.name}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <span className="font-bold text-gray-800 text-sm">
                  {chat.name}
                </span>
                <span className="text-[10px] text-gray-400">{chat.time}</span>
              </div>
              <p className="text-xs text-gray-500 truncate pr-2">{chat.msg}</p>
            </div>
            {chat.unread > 0 && (
              <div className="bg-[#1e3a5a] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {chat.unread}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
