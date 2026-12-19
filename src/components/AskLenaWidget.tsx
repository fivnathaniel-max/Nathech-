import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MessageSquare, Minus, Send, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getLenaResponse, LENA_QUICK_REPLIES } from '../data/studioData';

interface ChatMessage {
  id: string;
  sender: 'lena' | 'user';
  text: string;
  linkLabel?: string;
  linkTo?: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    sender: 'lena',
    text: 'Hi, I’m Lena at NathechStudio. Ask me anything about Rufus & COSMO SEO, high-converting Amazon storefronts, 3D book trailers, or Netflix-grade pitch decks.',
    linkLabel: 'Book a Free Storefront Audit',
    linkTo: '/audit',
  },
];

export const AskLenaWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = getLenaResponse(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `l-${Date.now()}`,
          sender: 'lena',
          text: reply.text,
          linkLabel: reply.linkLabel,
          linkTo: reply.linkTo,
        },
      ]);
      setIsTyping(false);
    }, 520);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-[380px] rounded-2xl bg-[#12100C] border border-[#D4AF37]/40 shadow-2xl shadow-black/70 overflow-hidden flex flex-col"
            role="dialog"
            aria-label="Lena — NathechStudio AI Assistant"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 bg-[#0E0D0A] border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-9 h-9 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span
                    className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#D4AF37] border-2 border-[#0E0D0A]"
                    title="Online"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    Lena — NathechStudio AI Assistant
                  </p>
                  <p className="text-xs text-[#D4AF37]">Online · Instant answers</p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize chat"
                  className="p-1.5 rounded-md text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="p-1.5 rounded-md text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="p-4 space-y-3 max-h-[320px] min-h-[220px] overflow-y-auto scrollbar-thin">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#D4AF37] text-[#0A0A0A] font-medium'
                        : 'bg-[#1C1812] text-white/90 border border-white/10'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.linkLabel && msg.linkTo && (
                      <Link
                        to={msg.linkTo}
                        onClick={() => setIsOpen(false)}
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-white transition-colors"
                      >
                        {msg.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-[#1C1812] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white/60">
                    Lena is typing...
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Reply Chips */}
            <div className="px-4 pb-3 flex flex-wrap gap-1.5">
              {LENA_QUICK_REPLIES.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="text-xs px-2.5 py-1.5 rounded-md bg-white/5 hover:bg-[#D4AF37]/15 border border-white/10 hover:border-[#D4AF37]/50 text-white/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 p-3 border-t border-white/10 bg-[#0E0D0A]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Lena about your book..."
                aria-label="Message Lena"
                className="flex-1 bg-[#191611] border border-white/10 focus:border-[#D4AF37]/60 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="w-9 h-9 rounded-lg bg-[#D4AF37] text-[#0A0A0A] flex items-center justify-center disabled:opacity-40 hover:bg-[#F5C542] transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Pill + Circular Pulse Button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-expanded={isOpen}
        aria-label="Ask Lena studio assistant"
        className="group relative flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-[#12100C] border border-[#D4AF37]/50 shadow-xl shadow-black/60 hover:border-[#D4AF37] transition-all cursor-pointer"
      >
        <span className="text-sm font-semibold text-white whitespace-nowrap">
          Ask Lena
        </span>
        <span className="relative w-11 h-11 rounded-full bg-[#F5C542] hover:bg-[#EAB308] text-[#0A0A0A] flex items-center justify-center lena-pulse transition-colors shrink-0">
          {isOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <MessageSquare className="w-5 h-5" />
          )}
        </span>
      </button>
    </div>
  );
};
