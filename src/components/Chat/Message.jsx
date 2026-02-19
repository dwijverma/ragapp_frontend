import { FileIcon } from '../Icons';
import TypingIndicator from './TypingIndicator';

// Very lightweight markdown-ish formatter — swap with react-markdown if you prefer
function formatContent(text) {
  return text
    .replace(/```([\s\S]*?)```/g, '<pre class="bg-[#1a1a1a] rounded-lg p-3 overflow-x-auto my-2 text-sm"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="bg-[#1a1a1a] px-1.5 py-0.5 rounded text-sm">$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>');
}

const UserMessage = ({ message }) => (
  <div className="flex justify-end mb-6 px-4 animate-slide-up">
    <div className="max-w-[80%]">
      {/* Attached file chips */}
      {message.files && message.files.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2 justify-end">
          {message.files.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-1.5 bg-[#1a1a1a] rounded-lg px-2.5 py-1 text-xs text-[#8e8ea0]"
            >
              <FileIcon type={f.name.split('.').pop()} />
              <span>{f.name}</span>
            </div>
          ))}
        </div>
      )}
      <div className="bg-[#2f2f2f] rounded-[18px_18px_4px_18px] px-4 py-3 text-[15px] leading-relaxed text-[#ececec]">
        {message.content}
      </div>
    </div>
  </div>
);

const AssistantMessage = ({ message }) => (
  <div className="flex justify-start mb-6 px-4 animate-slide-up">
    {/* Avatar */}
    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#10a37f] to-[#1a6b5a] flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mr-3 mt-0.5">
      R
    </div>

    <div className="max-w-[80%]">
      {message.loading ? (
        <TypingIndicator />
      ) : (
        <>
          <div
            className="text-[15px] leading-[1.7] text-[#ececec] prose-dark"
            dangerouslySetInnerHTML={{ __html: formatContent(message.content) }}
          />

          {/* Source citations */}
          {message.sources && message.sources.length > 0 && (
            <div className="mt-3 pt-3 border-t border-[#3f3f3f]">
              <p className="text-xs font-semibold text-[#8e8ea0] mb-2 uppercase tracking-wide">Sources</p>
              <div className="flex flex-wrap gap-1.5">
                {message.sources.map((src, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 bg-[#1a1a1a] border border-[#3f3f3f] rounded-md px-2.5 py-1 text-xs text-[#8e8ea0]"
                  >
                    <FileIcon type={src.split('.').pop()} />
                    <span>{src}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  </div>
);

const Message = ({ message }) => {
  if (message.role === 'user') return <UserMessage message={message} />;
  return <AssistantMessage message={message} />;
};

export default Message;
