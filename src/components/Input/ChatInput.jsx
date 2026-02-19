import { useRef, useState } from 'react';
import { SendIcon, AttachIcon, CloseIcon, FileIcon, SpinnerIcon } from '../Icons';

const PendingFileChip = ({ file, onRemove }) => (
  <div className="flex items-center gap-1.5 bg-[#2f2f2f] rounded-full px-3 py-1 text-xs text-[#ececec]">
    <FileIcon type={file.name.split('.').pop()} />
    <span className="max-w-[140px] truncate">{file.name}</span>
    <button
      onClick={onRemove}
      className="text-[#6e6e6e] hover:text-[#ececec] transition-colors ml-0.5 flex items-center"
    >
      <CloseIcon />
    </button>
  </div>
);

const ChatInput = ({ onSend, isLoading, uploadedFiles, prefillRef }) => {
  const [input, setInput] = useState('');
  const [pendingFiles, setPendingFiles] = useState([]);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  // Expose a setter so App can pre-fill input from suggestion chips
  if (prefillRef) {
    prefillRef.current = (text) => {
      setInput(text);
      setTimeout(() => { adjustHeight(); textareaRef.current?.focus(); }, 0);
    };
  }

  const canSend = input.trim().length > 0 && !isLoading;

  const adjustHeight = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 200) + 'px';
  };

  const handleChange = (e) => {
    setInput(e.target.value);
    adjustHeight();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (!canSend) return;
    onSend({ content: input.trim(), files: pendingFiles });
    setInput('');
    setPendingFiles([]);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files).map((f) => ({
      name: f.name,
      size: f.size,
      type: f.type,
      id: Date.now() + Math.random(),
      raw: f,
    }));
    setPendingFiles((prev) => [...prev, ...files]);
    e.target.value = '';
  };

  const placeholder =
    uploadedFiles.length > 0
      ? `Ask about your ${uploadedFiles.length} document${uploadedFiles.length > 1 ? 's' : ''}…`
      : 'Message RAG Agent…';

  return (
    <div className="px-4 pb-5 pt-3 bg-[#212121]">
      <div className="max-w-[760px] mx-auto">

        {/* Pending file chips */}
        {pendingFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2.5">
            {pendingFiles.map((f, i) => (
              <PendingFileChip
                key={f.id}
                file={f}
                onRemove={() => setPendingFiles((prev) => prev.filter((_, idx) => idx !== i))}
              />
            ))}
          </div>
        )}

        {/* Input box */}
        <div className="bg-[#2f2f2f] border border-[#3f3f3f] rounded-2xl px-4 pt-3 pb-2.5 shadow-[0_2px_16px_rgba(0,0,0,0.45)] focus-within:border-[#555] transition-colors duration-150">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={1}
            className="w-full bg-transparent border-none outline-none text-[#ececec] text-[15px] leading-relaxed resize-none min-h-6 max-h-[200px] placeholder-[#8e8ea0] caret-[#10a37f] font-sans"
          />

          {/* Bottom toolbar */}
          <div className="flex items-center justify-between mt-2">
            {/* Left — attach */}
            <div className="flex items-center gap-1">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                accept=".pdf,.txt,.docx,.doc,.csv,.md"
                onChange={handleFileChange}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-[#8e8ea0] hover:text-[#ececec] hover:bg-[#3a3a3a] transition-all duration-150"
                title="Attach file"
              >
                <AttachIcon />
              </button>
            </div>

            {/* Right — send */}
            <button
              onClick={handleSend}
              disabled={!canSend}
              title={canSend ? 'Send message' : 'Type a message first'}
              className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-150
                ${canSend
                  ? 'bg-[#ececec] text-[#212121] hover:bg-white cursor-pointer'
                  : 'bg-[#4a4a4a] text-[#6e6e6e] cursor-not-allowed'
                }`}
            >
              {isLoading ? <SpinnerIcon /> : <SendIcon size={15} />}
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-[11px] text-[#6e6e6e] mt-2.5">
          RAG Agent can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  );
};

export default ChatInput;
