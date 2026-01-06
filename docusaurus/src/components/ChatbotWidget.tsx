import React, { useState } from 'react';

type Props = {
  chapterId?: string;
};

export default function ChatbotWidget({ chapterId }: Props) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  async function askAI() {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer('PROCESSING…');

    try {
      const res = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: question,
          chapter_id: chapterId ?? 'general',
        }),
      });

      const data = await res.json();
      setAnswer(data.answer);
    } catch {
      setAnswer('⚠️ BACKEND OFFLINE (localhost:8000)');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chatbot">
      <h3>🤖 SYSTEM INTERROGATE</h3>

      <input
        placeholder="Ask about this module…"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && askAI()}
      />

      <button onClick={askAI} disabled={loading}>
        {loading ? 'PROCESSING…' : 'EXECUTE'}
      </button>

      {answer && (
        <div className="chatbot-answer">
          <strong>[AI_RESPONSE]</strong>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}
