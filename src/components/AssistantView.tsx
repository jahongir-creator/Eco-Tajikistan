import { AlertCircle, Leaf, RotateCcw, Send, Trash2 } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { UIStrings } from '../data/translations';
import { Language } from '../data/types';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface AssistantViewProps {
  lang: Language;
  strings: UIStrings['assistant'];
}

export const AssistantView: React.FC<AssistantViewProps> = ({ lang, strings }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const isOnline = useOnlineStatus();
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = async (textToSend: string, appendUserMsg = true) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    if (!isOnline) {
      setErrorMsg(strings.offlineError);
      setLastFailedPrompt(trimmed);
      return;
    }

    setErrorMsg(null);
    setLastFailedPrompt(null);

    const historySnapshot = messages.map((m) => ({ role: m.role, text: m.text }));

    if (appendUserMsg) {
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: historySnapshot,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.error === 'MISSING_API_KEY') {
          setErrorMsg(strings.missingKeyError);
        } else {
          setErrorMsg(strings.genericError);
        }
        setLastFailedPrompt(trimmed);
        return;
      }

      const replyText = typeof data?.reply === 'string' ? data.reply.trim() : '';
      if (!replyText) {
        setErrorMsg(strings.genericError);
        setLastFailedPrompt(trimmed);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: replyText,
        },
      ]);
    } catch {
      setErrorMsg(!navigator.onLine ? strings.offlineError : strings.genericError);
      setLastFailedPrompt(trimmed);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input, true);
  };

  const handleRetry = () => {
    if (!lastFailedPrompt) return;
    sendMessage(lastFailedPrompt, false);
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#132A1E]">{strings.title}</h1>
          <p className="mt-1 text-sm text-[#4A5D52]">{strings.subtitle}</p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setErrorMsg(null);
              setLastFailedPrompt(null);
            }}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#4A5D52] bg-[#EFEAD9] hover:bg-[#E4DCC7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{strings.clearBtn}</span>
          </button>
        )}
      </div>

      {/* Chat Container */}
      <div className="rounded-3xl bg-[#FDFCF9] border border-[#E5DFD0] flex flex-col min-h-[420px] sm:min-h-[480px]">
        <div className="flex-1 p-4 sm:p-5 space-y-4 overflow-y-auto max-h-[58vh]">
          {messages.length === 0 ? (
            <div className="space-y-5 py-2">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#E5F2EA] text-[#1E6B45] flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#132A1E]">
                    {strings.welcomeTitle}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#4A5D52]">
                    {strings.welcomeText}
                  </p>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#4A5D52] mb-2.5">
                  {strings.promptsTitle}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {strings.prompts.map((promptText, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => sendMessage(promptText, true)}
                      disabled={isLoading}
                      className="text-left min-h-[48px] p-3.5 rounded-2xl bg-[#F7F4EC] border border-[#E5DFD0] hover:border-[#1E6B45] hover:bg-[#EFF6F1] text-xs sm:text-sm leading-snug text-[#23392D] transition-colors cursor-pointer"
                    >
                      {promptText}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm sm:text-[15px] leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-[#1E6B45] text-white rounded-br-sm'
                        : 'bg-[#F4F0E4] text-[#132A1E] border border-[#E5DFD0] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </>
          )}

          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-sm bg-[#F4F0E4] border border-[#E5DFD0] px-4 py-2.5 text-sm text-[#4A5D52] flex items-center gap-2">
                <span className="inline-flex gap-1" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E6B45] animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#1E6B45] animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#1E6B45] animate-bounce"
                    style={{ animationDelay: '300ms' }}
                  />
                </span>
                <span>{strings.typingLabel}</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="rounded-2xl bg-[#FDF2EE] border border-[#ECC8BC] p-3.5 text-xs sm:text-sm text-[#7D2E18] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
              {lastFailedPrompt && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-white border border-[#E2B7A9] text-xs font-semibold text-[#7D2E18] hover:bg-[#FAF0EC] whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{strings.retryBtn}</span>
                </button>
              )}
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="p-3 sm:p-4 border-t border-[#E5DFD0] bg-[#FAF8F2] rounded-b-3xl flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={strings.inputPlaceholder}
            disabled={isLoading}
            maxLength={1000}
            className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FDFCF9] border border-[#DDD5C0] text-sm sm:text-[15px] text-[#132A1E] placeholder:text-[#75867B] focus:outline-none focus:border-[#1E6B45]"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label={strings.sendLabel}
            className="min-h-[46px] min-w-[46px] px-4 rounded-xl bg-[#1E6B45] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#165335] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">{strings.sendLabel}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
