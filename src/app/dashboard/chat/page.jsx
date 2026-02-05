import ChatSidebar from "../../../components/chat/ChatSidebar";
import ChatWindow from "../../../components/chat/ChatWindow";

export default function ChatPage() {
  return (
    <div className="flex h-[calc(100vh-100px)] w-full bg-white overflow-hidden font-sans">
      <aside className="w-[350px] border-r border-gray-200 flex flex-col h-full shrink-0">
        <ChatSidebar />
      </aside>

      <main className="flex-1 flex flex-col h-full min-h-0 overflow-hidden">
        <ChatWindow />
      </main>
    </div>
  );
}
