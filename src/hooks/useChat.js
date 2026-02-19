import { useState } from 'react';

const API_BASE = 'http://localhost:8000'; // 👈 point at your FastAPI server

/**
 * useChat — manages messages, loading state, and FastAPI calls.
 *
 * POST /query  →  { query: string }
 *              ←  { answer: string, sources: string[] }
 */
const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async ({ content, files }) => {
    if (!content.trim()) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content,
      files: files?.length ? files : undefined,
    };

    const loadingId = Date.now() + 1;
    const loadingMsg = { id: loadingId, role: 'assistant', content: '', loading: true };

    setMessages((prev) => [...prev, userMsg, loadingMsg]);
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE}/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: content }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();
      // Expected shape: { answer: string, sources?: string[] }

      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingId
            ? { ...m, content: data.answer, sources: data.sources ?? [], loading: false }
            : m
        )
      );
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingId
            ? {
                ...m,
                content: `⚠️ Could not reach the RAG backend.\n\n\`\`\`\n${err.message}\n\`\`\`\n\nMake sure your FastAPI server is running at \`${API_BASE}\`.`,
                loading: false,
              }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const clearMessages = () => setMessages([]);

  return { messages, isLoading, sendMessage, clearMessages };
};

export default useChat;
