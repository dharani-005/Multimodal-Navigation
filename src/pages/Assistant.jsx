import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, Send, Bot, User, Loader2 } from 'lucide-react';
import PlaceCard from '../components/PlaceCard';
import VoiceSearchButton from '../components/VoiceSearchButton';
import ErrorState from '../components/ErrorState';
import { sendAssistantMessage } from '../api/assistant';
import { normalizeApiError } from '../api/client';

const STARTER_PROMPTS = [
  'Suggest a cool hill station trip with waterfalls and tea estates',
  'Best 2-day Chola temple & heritage architecture loop',
  'Scenic coastal drive with sunrise beaches and sea bridges',
  'When is the best month to visit Thanjavur and Madurai?',
];

function renderFormattedText(text) {
  const parts = String(text || '').split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#17211E]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function Assistant() {
  const [searchParams] = useSearchParams();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Welcome! I am your Wayfarer AI travel guide (backed by Django + Gemini API). Ask about destinations, best visiting months, food stops, or quick weekend loops—and I will attach matching place cards you can open directly on the map.',
      places: [],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const endRef = useRef(null);
  const autoSentRef = useRef(false);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (textOverride) => {
    const content = (textOverride ?? input).trim();
    if (!content || loading) return;

    setError(null);
    const nextHistory = [...messages, { role: 'user', content }];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await sendAssistantMessage({
        message: content,
        history: nextHistory.map((m) => ({ role: m.role, content: m.content })),
      });
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: res.reply,
          places: res.places || [],
        },
      ]);
    } catch (err) {
      setError(normalizeApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialQ = searchParams.get('q');
    if (initialQ && !autoSentRef.current) {
      autoSentRef.current = true;
      sendMessage(initialQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <main className="mx-auto flex h-[calc(100vh-3.5rem)] min-h-[600px] max-w-[1040px] flex-col px-4 sm:px-6 py-5">
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C25E2E]">
            <Sparkles className="h-3.5 w-3.5" /> AI Travel Assistant
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#17211E] mt-0.5">
            Ask anything about your next route
          </h1>
        </div>
        <span className="rounded-full border border-[#17211E]/10 bg-white px-3 py-1 text-[11px] font-medium text-[#52615B]">
          Endpoint: <code className="font-mono text-[#17211E]">POST /assistant/chat/</code>
        </span>
      </header>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto soft-scroll rounded-[24px] border border-[#17211E]/10 bg-white p-4 sm:p-6 space-y-6 shadow-sm">
        {messages.map((msg, idx) => {
          const isUser = msg.role === 'user';
          return (
            <div key={idx} className={`flex flex-col gap-3 ${isUser ? 'items-end' : 'items-start'}`}>
              <div className={`flex max-w-[88%] sm:max-w-[78%] gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}>
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                    isUser ? 'bg-[#17211E] text-white' : 'bg-[#1F5A52]/12 text-[#1F5A52]'
                  }`}
                >
                  {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-[#17211E] text-[#FBF9F4] rounded-tr-sm'
                      : 'bg-[#F3EFE6] text-[#17211E] rounded-tl-sm'
                  }`}
                >
                  {renderFormattedText(msg.content)}
                </div>
              </div>

              {/* Suggested Places */}
              {!isUser && msg.places?.length > 0 && (
                <div className="w-full pl-0 sm:pl-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {msg.places.map((p) => (
                    <PlaceCard key={`${idx}-${p.id}`} place={p} />
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2.5 text-sm text-[#52615B]">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1F5A52]/12 text-[#1F5A52]">
              <Loader2 className="h-4 w-4 animate-spin" />
            </div>
            <span className="font-medium">Thinking through routes & seasonal conditions...</span>
          </div>
        )}

        {error && (
          <ErrorState
            title="Assistant unavailable"
            message={error.message}
            code={error.code}
            onRetry={() => setError(null)}
            actionLabel="Dismiss"
          />
        )}

        <div ref={endRef} />
      </div>

      {/* Prompt chips */}
      <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {STARTER_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={loading}
            onClick={() => sendMessage(prompt)}
            className="whitespace-nowrap rounded-full border border-[#17211E]/12 bg-white px-3.5 py-1.5 text-xs font-medium text-[#52615B] hover:border-[#1F5A52]/40 hover:text-[#17211E] hover:bg-[#F3EFE6] transition shrink-0 cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="mt-2.5 flex items-center gap-2 rounded-full border border-[#17211E]/14 bg-white p-1.5 pl-4 shadow-sm focus-within:border-[#1F5A52]"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about destinations, weather, stops, or budgets..."
          className="flex-1 min-w-0 bg-transparent py-2 text-sm text-[#17211E] placeholder:text-[#7D8A84] focus:outline-none"
        />
        <VoiceSearchButton
          onTranscript={(t) => {
            if (t) setInput(t);
          }}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#C25E2E] px-4 text-xs font-semibold text-white hover:bg-[#9F4920] transition disabled:opacity-50 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
          Send
        </button>
      </form>
    </main>
  );
}
