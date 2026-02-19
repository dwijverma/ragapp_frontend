import { useState } from 'react';
import { SidebarIcon, EditIcon, ChatIcon, KBIcon, ChevronIcon } from '../Icons';
import FileUploadPanel from '../Upload/FileUploadPanel';

// Demo history — replace with real data from your API/state
const HISTORY = [
  { id: 1, title: 'RAG pipeline setup guide', group: 'Today' },
  { id: 2, title: 'Document parsing strategies', group: 'Today' },
  { id: 3, title: 'Vector DB comparison', group: 'Yesterday' },
  { id: 4, title: 'Chunking strategies for LLMs', group: 'Yesterday' },
  { id: 5, title: 'FastAPI integration tips', group: 'Previous 7 Days' },
];

const Sidebar = ({
  isOpen,
  onClose,
  onNewChat,
  uploadedFiles,
  onUpload,
  onDelete,
  activeConvoId,
  onSelectConvo,
}) => {
  const [kbOpen, setKbOpen] = useState(true);

  // Group history items
  const grouped = HISTORY.reduce((acc, item) => {
    (acc[item.group] = acc[item.group] || []).push(item);
    return acc;
  }, {});

  return (
    <aside
      className={`flex-shrink-0 flex flex-col bg-[#171717] border-r border-[#2a2a2a] overflow-hidden transition-all duration-250 ease-in-out`}
      style={{ width: isOpen ? 260 : 0 }}
    >
      {/* Inner wrapper keeps content at full 260px so it clips cleanly */}
      <div className="w-[260px] flex flex-col h-full overflow-hidden">

        {/* Top controls */}
        <div className="flex items-center gap-1 p-3">
          <button
            onClick={onClose}
            className="w-[34px] h-[34px] flex items-center justify-center rounded-lg text-[#8e8ea0] hover:text-[#ececec] hover:bg-[#2a2a2a] transition-all duration-150"
            title="Close sidebar"
          >
            <SidebarIcon />
          </button>
          <div className="flex-1" />
          <button
            onClick={onNewChat}
            className="w-[34px] h-[34px] flex items-center justify-center rounded-lg text-[#8e8ea0] hover:text-[#ececec] hover:bg-[#2a2a2a] transition-all duration-150"
            title="New chat"
          >
            <EditIcon />
          </button>
        </div>

        {/* Chat history */}
        <nav className="flex-1 overflow-y-auto px-2 pb-2 scrollbar-thin">
          {Object.entries(grouped).map(([group, items]) => (
            <div key={group} className="mb-4">
              <p className="text-[11px] font-semibold text-[#8e8ea0] uppercase tracking-[0.06em] px-2 py-1.5">
                {group}
              </p>
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectConvo(item.id)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] truncate transition-all duration-150 text-left
                    ${activeConvoId === item.id
                      ? 'bg-[#2a2a2a] text-[#ececec]'
                      : 'text-[#b4b4b4] hover:bg-[#2a2a2a] hover:text-[#ececec]'
                    }`}
                >
                  <ChatIcon />
                  <span className="truncate">{item.title}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* Knowledge base collapsible */}
        <div className="border-t border-[#2a2a2a]">
          <button
            onClick={() => setKbOpen((o) => !o)}
            className="w-full flex items-center gap-2 px-4 py-3 text-[#8e8ea0] hover:text-[#ececec] transition-colors duration-150"
          >
            <KBIcon />
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em]">Knowledge Base</span>
            {uploadedFiles.length > 0 && (
              <span className="ml-auto mr-1 bg-[rgba(16,163,127,0.15)] border border-[rgba(16,163,127,0.3)] text-[#10a37f] text-[10px] font-bold px-2 py-0.5 rounded-full">
                {uploadedFiles.length}
              </span>
            )}
            <ChevronIcon open={kbOpen} />
          </button>

          {kbOpen && (
            <FileUploadPanel
              uploadedFiles={uploadedFiles}
              onUpload={onUpload}
              onDelete={onDelete}
            />
          )}
        </div>

        {/* User row */}
        <div className="flex items-center gap-2.5 px-4 py-3 border-t border-[#2a2a2a]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-[13px] font-bold text-white flex-shrink-0">
            U
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#ececec]">User</p>
            <p className="text-[11px] text-[#6e6e6e]">RAG Dashboard</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
