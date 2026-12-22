import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  Sparkles,
  Calendar,
  ArrowRight,
  AlertCircle,
  Loader2,
  Minimize2
} from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { useBehavior } from '../context/BehaviorContext';
import { useTheme } from '../context/ThemeContext';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  shouldSuggestBooking?: boolean;
}

interface GeminiChatbotProps {
  currentPath: string;
  navigate: (path: string) => void;
}

const STARTER_QUESTIONS = [
  'What Amazon DSP & AFP services do you offer?',
  'Website design packages & pricing?',
  'How much can we save outsourcing with Wal Group?',
  'Where are your offices & WhatsApp contact?'
];

function createSessionId(): string {
  return `GEMINI-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
}

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function renderFormattedText(text: string): React.ReactNode {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={lineIdx} className="h-2" />;
    }

    const isBullet = /^[-*•]\s+/.test(trimmed);
    const content = isBullet ? trimmed.replace(/^[-*•]\s+/, '') : trimmed;

    // Parse **bold** spans safely without dangerouslySetInnerHTML
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    const renderedParts = parts.map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={pIdx} className="font-semibold text-inherit">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={pIdx}>{part}</React.Fragment>;
    });

    if (isBullet) {
      return (
        <div key={lineIdx} className="flex items-start gap-2 pl-1 my-0.5">
          <span className="text-[#ff7700] font-bold leading-5 select-none">•</span>
          <span className="leading-relaxed">{renderedParts}</span>
        </div>
      );
    }

    return (
      <p key={lineIdx} className="leading-relaxed my-0.5">
        {renderedParts}
      </p>
    );
  });
}

export const GeminiChatbot: React.FC<GeminiChatbotProps> = ({ currentPath, navigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);

  const { openBookDemo } = useBooking();
  const { behavior, getPersonalizedGreeting } = useBehavior();
  const { isDark } = useTheme();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize greeting message when first opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'welcome-msg',
          sender: 'assistant',
          text: getPersonalizedGreeting(),
          timestamp: formatTime()
        }
      ]);
    }
  }, [isOpen, messages.length, getPersonalizedGreeting]);

  // Auto-scroll chat thread on updates
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  // Focus input when opened & support Escape key to minimize
  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 150);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const sendMessage = useCallback(
    async (rawText: string, isRetry = false) => {
      const trimmed = rawText.trim();
      if (!trimmed || isLoading) return;

      setErrorMessage(null);
      setLastFailedMessage(null);

      // Build history to send to backend (exclude transient welcome-only or duplicate retry message)
      const historyPayload = messages
        .filter((m) => m.id !== 'welcome-msg')
        .map((m) => ({
          sender: m.sender,
          text: m.text
        }));

      if (!isRetry) {
        const userMsg: ChatMessage = {
          id: `user-${Date.now()}`,
          sender: 'user',
          text: trimmed,
          timestamp: formatTime()
        };
        setMessages((prev) => [...prev, userMsg]);
        setInput('');
      }

      setIsLoading(true);

      try {
        const res = await fetch('/api/gemini-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            sessionId,
            history: historyPayload,
            behavior: {
              lastPageVisited: currentPath || behavior.lastPageVisited,
              pagesVisited: behavior.pagesVisited,
              servicesViewed: behavior.servicesViewed,
              timeSpentSeconds: behavior.timeSpentSeconds
            }
          })
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok || !data?.success || !data?.response) {
          const errText =
            data?.message ||
            `Unable to reach the Gemini assistant (HTTP ${res.status}). Please try again.`;
          setErrorMessage(errText);
          setLastFailedMessage(trimmed);
          return;
        }

        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          sender: 'assistant',
          text: data.response,
          timestamp: formatTime(),
          shouldSuggestBooking: Boolean(data.shouldSuggestBooking)
        };

        setMessages((prev) => [...prev, assistantMsg]);
      } catch {
        setErrorMessage('Network error connecting to the assistant. Please check your connection and try again.');
        setLastFailedMessage(trimmed);
      } finally {
        setIsLoading(false);
      }
    },
    [behavior.lastPageVisited, behavior.pagesVisited, behavior.servicesViewed, behavior.timeSpentSeconds, currentPath, isLoading, messages, sessionId]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setSessionId(createSessionId());
    setErrorMessage(null);
    setLastFailedMessage(null);
    setMessages([
      {
        id: 'welcome-msg',
        sender: 'assistant',
        text: getPersonalizedGreeting(),
        timestamp: formatTime()
      }
    ]);
  };

  const hasUserMessages = messages.some((m) => m.sender === 'user');

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Wal Group Gemini Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`chatbot-container mb-3 w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[calc(100vh-7rem)] rounded-2xl flex flex-col overflow-hidden border shadow-2xl ${
              isDark
                ? 'bg-[#0a0f1a]/95 backdrop-blur-xl border-white/15 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Header */}
            <div className="chatbot-header flex items-center justify-between px-4 py-3.5 bg-gradient-to-r from-[#0d1628] to-[#132038] border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#ff7700]/20 border border-[#ff7700]/40 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#ff7700]" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-white truncate leading-tight">
                    Wal Group AI Consultant
                  </h2>
                  <p className="text-[11px] text-slate-300 truncate">
                    Ask about services, pricing &amp; dispatch
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="New conversation"
                  aria-label="Start new conversation"
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  aria-label="Close chat"
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Messages Thread */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 scroll-smooth">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13px] ${
                        isUser
                          ? 'bg-[#ff7700] text-black font-medium rounded-br-sm'
                          : isDark
                          ? 'bg-white/[0.06] border border-white/10 text-slate-200 rounded-bl-sm'
                          : 'bg-slate-100 border border-slate-200 text-slate-800 rounded-bl-sm'
                      }`}
                    >
                      {isUser ? (
                        <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      ) : (
                        <div className="space-y-1">{renderFormattedText(msg.text)}</div>
                      )}
                    </div>

                    {/* Quick Action Buttons when booking or pricing is discussed */}
                    {!isUser && msg.shouldSuggestBooking && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            openBookDemo();
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff7700] hover:bg-[#ff8c24] text-black text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          Book Discovery Call
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            navigate('/contact');
                            setIsOpen(false);
                          }}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                            isDark
                              ? 'border-white/15 text-slate-200 hover:bg-white/10'
                              : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          Contact Team
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    )}

                    <span
                      className={`text-[10px] mt-1 px-1 ${
                        isDark ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                );
              })}

              {/* Suggested Questions before first user message */}
              {!hasUserMessages && !isLoading && (
                <div className="pt-1 space-y-1.5">
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-wider px-1 ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    Common Questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {STARTER_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className={`text-left text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-white/[0.04] border-white/10 text-slate-200 hover:border-[#ff7700]/60 hover:bg-[#ff7700]/10'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#ff7700] hover:bg-orange-50'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-start">
                  <div
                    className={`rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs flex items-center gap-2 border ${
                      isDark
                        ? 'bg-white/[0.06] border-white/10 text-slate-300'
                        : 'bg-slate-100 border-slate-200 text-slate-600'
                    }`}
                  >
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#ff7700]" />
                    <span>Thinking...</span>
                  </div>
                </div>
              )}

              {/* Real API Error Notice */}
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-xl p-3 bg-red-500/10 border border-red-500/30 text-xs text-red-400 flex items-start justify-between gap-2"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                    <span>{errorMessage}</span>
                  </div>
                  {lastFailedMessage && (
                    <button
                      type="button"
                      onClick={() => sendMessage(lastFailedMessage, true)}
                      className="shrink-0 px-2 py-1 rounded bg-red-500/20 hover:bg-red-500/30 text-red-300 font-semibold transition-colors cursor-pointer"
                    >
                      Retry
                    </button>
                  )}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Message Composer */}
            <form
              onSubmit={handleSubmit}
              className={`p-3 border-t shrink-0 ${
                isDark
                  ? 'border-white/10 bg-[#070b14]/80'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services, pricing, offices..."
                  aria-label="Ask Wal Group AI Consultant"
                  disabled={isLoading}
                  className={`flex-1 rounded-xl px-3.5 py-2.5 text-sm outline-none border transition-colors ${
                    isDark
                      ? 'bg-white/[0.05] border-white/10 text-white placeholder:text-slate-500 focus:border-[#ff7700]'
                      : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-[#ff7700]'
                  }`}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="w-10 h-10 rounded-xl bg-[#ff7700] hover:bg-[#ff8c24] disabled:opacity-40 disabled:cursor-not-allowed text-black flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Wal Group AI Consultant' : 'Open Wal Group AI Consultant'}
        aria-expanded={isOpen}
        className="group relative flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#ff7700] hover:bg-[#ff8c24] text-black font-bold text-sm shadow-lg shadow-[#ff7700]/25 hover:shadow-[#ff7700]/40 transition-all cursor-pointer"
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <>
            <MessageSquare className="w-5 h-5" />
            <span className="hidden sm:inline">Ask Wal AI</span>
          </>
        )}
      </button>
    </div>
  );
};
