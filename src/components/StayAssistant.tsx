import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, X, Send, Trash2, ArrowRight, Minimize2 } from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import type { Hotel } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  recommendations?: { hotel: Hotel; reasons: string[] }[];
}

const SUGGESTED_PROMPTS = [
  'Find a quiet luxury hotel in Bali',
  'I need a hotel near the beach under $250',
  'Which property offers the best value?',
  'Find a family-friendly hotel with a pool',
];

export const StayAssistant: React.FC = () => {
  const { interpretAiQuery } = useDemo();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Welcome to Stay Assistant. Describe your ideal stay—destination, atmosphere, budget, or amenities—and I will match you with verified properties from our catalog.',
      timestamp: 'Just now',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const handleSend = (promptText?: string) => {
    const query = (promptText ?? input).trim();
    if (!query || typing) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: now,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const result = interpretAiQuery(query);
      const aiMsg: Message = {
        id: `a-${Date.now()}`,
        sender: 'assistant',
        text: result.explanation,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendations: result.matchedHotels,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setTyping(false);
    }, 650);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'assistant',
        text: 'Conversation cleared. How can I help you discover your next stay?',
        timestamp: 'Just now',
      },
    ]);
  };

  return (
    <>
      {/* Floating Trigger */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#243C35] text-white shadow-[0_12px_30px_rgba(36,60,53,0.28)] hover:bg-[#2F4D44] transition-all hover:scale-[1.02]"
          aria-label="Open Stay Assistant"
        >
          <Sparkles className="w-4 h-4 text-[#D5C4A1]" />
          <span className="text-sm font-medium">Stay Assistant</span>
        </button>
      )}

      {/* Assistant Panel */}
      {open && (
        <aside
          className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] sm:w-[410px] h-[580px] max-h-[82vh] bg-[#F8F7F3] border border-[#D5C4A1] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-up"
          aria-label="Stay Assistant conversational panel"
        >
          {/* Header */}
          <div className="bg-[#243C35] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#A8B7A5]/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#D5C4A1]" />
              </div>
              <div>
                <h2 className="text-sm font-semibold tracking-wide">Stay Assistant</h2>
                <p className="text-[11px] text-[#A8B7A5]">AI-guided deterministic discovery</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={clearChat}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white"
                title="Clear conversation"
                aria-label="Clear conversation"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white"
                title="Minimize"
                aria-label="Close Stay Assistant"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#243C35] text-white rounded-br-sm'
                      : 'bg-white border border-[#EAE4D9] text-[#282A27] rounded-bl-sm shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="mt-2.5 w-full space-y-2">
                    {msg.recommendations.map(({ hotel, reasons }) => (
                      <Link
                        key={hotel.id}
                        to={`/hotel/${hotel.id}`}
                        onClick={() => setOpen(false)}
                        className="block bg-white border border-[#EAE4D9] hover:border-[#243C35] rounded-xl p-2.5 transition-colors group"
                      >
                        <div className="flex gap-3">
                          <img
                            src={hotel.images[0]}
                            alt={hotel.name}
                            className="w-16 h-16 rounded-lg object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-editorial text-sm text-[#282A27] truncate group-hover:text-[#243C35]">
                                {hotel.name}
                              </h4>
                              <span className="text-xs font-semibold text-[#243C35] shrink-0">
                                ${hotel.startingPrice}/nt
                              </span>
                            </div>
                            <p className="text-[11px] text-[#85877F]">
                              {hotel.destination} · ★ {hotel.guestRating}
                            </p>
                            <p className="text-[11px] text-[#243C35] mt-1 line-clamp-1">
                              {reasons[0]}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#85877F] group-hover:text-[#243C35] self-center shrink-0" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                <span className="text-[10px] text-[#85877F] mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}

            {typing && (
              <div className="flex items-center gap-1.5 bg-white border border-[#EAE4D9] rounded-2xl px-3.5 py-2.5 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A8B7A5] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A8B7A5] animate-bounce [animation-delay:0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A8B7A5] animate-bounce [animation-delay:0.3s]" />
              </div>
            )}
          </div>

          {/* Suggested Prompts */}
          <div className="px-3 py-2 border-t border-[#EAE4D9] bg-[#F8F7F3] flex gap-1.5 overflow-x-auto">
            {SUGGESTED_PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleSend(p)}
                className="shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-white border border-[#EAE4D9] text-[#243C35] hover:border-[#243C35] transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-[#EAE4D9] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your ideal stay..."
              className="flex-1 text-sm bg-[#F8F7F3] border border-[#EAE4D9] rounded-xl px-3.5 py-2 focus:outline-none focus:border-[#243C35]"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              className="p-2.5 rounded-xl bg-[#243C35] text-white hover:bg-[#2F4D44] disabled:opacity-40 transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
};
