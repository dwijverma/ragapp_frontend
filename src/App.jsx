import { useState, useRef } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Chat/Header";
import ChatWindow from "./components/Chat/ChatWindow";
import ChatInput from "./components/Input/ChatInput";
import useChat from "./hooks/useChat";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [activeConvoId, setActiveConvoId] = useState(null);
  const { messages, isLoading, sendMessage, clearMessages } = useChat();
  const prefillRef = useRef(null);

  const handleNewChat = () => {
    clearMessages();
    setActiveConvoId(null);
  };

  // Called when user clicks an EmptyState suggestion chip
  const handleSuggestion = (text) => {
    if (prefillRef.current) prefillRef.current(text);
  };

  const handleSend = (payload) => {
    if (!activeConvoId) setActiveConvoId(Date.now());
    sendMessage(payload);
  };

  return (
    <div className="flex h-screen bg-[#212121] overflow-hidden text-[#ececec]">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewChat={handleNewChat}
        uploadedFiles={uploadedFiles}
        onUpload={(f) => setUploadedFiles((prev) => [...prev, f])}
        onDelete={(id) =>
          setUploadedFiles((prev) => prev.filter((f) => f.id !== id))
        }
        activeConvoId={activeConvoId}
        onSelectConvo={setActiveConvoId}
      />

      {/* Main panel */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header
          sidebarOpen={sidebarOpen}
          onOpenSidebar={() => setSidebarOpen(true)}
          onNewChat={handleNewChat}
          docCount={uploadedFiles.length}
        />

        <ChatWindow messages={messages} onSuggestion={handleSuggestion} />

        <ChatInput
          onSend={handleSend}
          isLoading={isLoading}
          uploadedFiles={uploadedFiles}
          prefillRef={prefillRef}
        />
      </div>
    </div>
  );
};

export default App;
