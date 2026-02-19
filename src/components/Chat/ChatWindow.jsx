import { useEffect, useRef } from 'react';
import Message from './Message';
import EmptyState from './EmptyState';

const ChatWindow = ({ messages, onSuggestion }) => {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin">
      {messages.length === 0 ? (
        <EmptyState onSuggestion={onSuggestion} />
      ) : (
        <div className="max-w-[760px] mx-auto pt-6 pb-4">
          {messages.map((msg) => (
            <Message key={msg.id} message={msg} />
          ))}
          <div ref={endRef} />
        </div>
      )}
    </div>
  );
};

export default ChatWindow;
