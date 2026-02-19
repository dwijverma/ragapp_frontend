import { SidebarIcon, EditIcon } from '../Icons';

const Header = ({ sidebarOpen, onOpenSidebar, onNewChat, docCount }) => (
  <header className="h-[52px] flex items-center px-4 border-b border-[#2a2a2a] flex-shrink-0 gap-3">
    {!sidebarOpen && (
      <>
        <button
          onClick={onOpenSidebar}
          className="w-[34px] h-[34px] flex items-center justify-center rounded-lg text-[#8e8ea0] hover:text-[#ececec] hover:bg-[#2a2a2a] transition-all duration-150"
          title="Open sidebar"
        >
          <SidebarIcon />
        </button>
        <button
          onClick={onNewChat}
          className="w-[34px] h-[34px] flex items-center justify-center rounded-lg text-[#8e8ea0] hover:text-[#ececec] hover:bg-[#2a2a2a] transition-all duration-150"
          title="New chat"
        >
          <EditIcon />
        </button>
      </>
    )}

    {/* Centered title */}
    <div className="flex-1 flex items-center justify-center gap-2">
      <span className="text-[15px] font-semibold text-[#ececec]">RAG Agent</span>
      <span className="bg-[rgba(16,163,127,0.15)] border border-[rgba(16,163,127,0.3)] text-[#10a37f] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
        {docCount} doc{docCount !== 1 ? 's' : ''}
      </span>
    </div>

    {/* Spacer to keep title centered when sidebar is hidden */}
    {!sidebarOpen && <div className="w-[76px]" />}
  </header>
);

export default Header;
