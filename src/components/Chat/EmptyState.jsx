const SUGGESTIONS = [
  'Summarize the uploaded documents',
  'What are the key findings?',
  'Extract all action items',
  'Compare documents side by side',
];

const EmptyState = ({ onSuggestion }) => (
  <div className="flex flex-col items-center justify-center h-full px-6 pb-16">
    {/* Logo */}
    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#10a37f] to-[#1a6b5a] flex items-center justify-center text-2xl font-extrabold text-white mb-5 shadow-[0_4px_24px_rgba(16,163,127,0.35)]">
      R
    </div>

    <h1 className="text-2xl font-bold text-[#ececec] mb-2 text-center">
      How can I help you?
    </h1>
    <p className="text-[15px] text-[#8e8ea0] mb-8 text-center max-w-sm">
      Upload documents to your knowledge base, then ask me anything about them.
    </p>

    {/* Suggestion chips */}
    <div className="grid grid-cols-2 gap-2.5 w-full max-w-xl">
      {SUGGESTIONS.map((s) => (
        <button
          key={s}
          onClick={() => onSuggestion(s)}
          className="bg-[#2f2f2f] border border-[#3f3f3f] rounded-xl px-4 py-3.5 text-[13px] text-[#ececec] text-left leading-snug cursor-pointer transition-all duration-150 hover:bg-[#3a3a3a] hover:border-[#4a4a4a]"
        >
          {s}
        </button>
      ))}
    </div>
  </div>
);

export default EmptyState;
