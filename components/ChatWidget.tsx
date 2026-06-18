import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { CHATBOT_SYSTEM_INSTRUCTION } from '../chatbotKnowledge';
import { BUSINESS_INFO } from '../constants';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const QUICK_REPLIES = [
  'Paljonko rakennekynnet maksavat?',
  'Mitä ripsienpidennyksiä teette?',
  'Miten varaan ajan?',
  'Missä sijaitsette?',
];

const GREETING = `Hei! ✨ Olen ${BUSINESS_INFO.name}:n virtuaaliapuri. Voin kertoa palveluista, hinnoista ja auttaa ajanvarauksessa. Kuinka voin auttaa? 💅`;

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: 'model', text: GREETING }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingMessage, isOpen]);

  const handleSend = async (textOverride?: string) => {
    const messageText = (textOverride ?? input).trim();
    if (!messageText || isLoading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: messageText }]);
    setIsLoading(true);
    setStreamingMessage('');

    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: `Virtuaaliapuri ei ole juuri nyt käytettävissä. Soita meille numeroon ${BUSINESS_INFO.phone}, niin autamme mielellämme! 📞`,
        },
      ]);
      setIsLoading(false);
      return;
    }

    try {
      if (!chatRef.current) {
        const ai = new GoogleGenAI({ apiKey });
        chatRef.current = ai.chats.create({
          model: 'gemini-3-flash-preview',
          config: {
            systemInstruction: CHATBOT_SYSTEM_INSTRUCTION,
            temperature: 0.7,
          },
        });
      }

      const responseStream = await chatRef.current.sendMessageStream({ message: messageText });

      let fullText = '';
      for await (const chunk of responseStream) {
        fullText += chunk.text || '';
        setStreamingMessage(fullText);
      }

      setMessages((prev) => [...prev, { role: 'model', text: fullText }]);
      setStreamingMessage('');
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: `Hups, pieni yhteysvirhe. 😕 Kokeile uudelleen tai soita meille numeroon ${BUSINESS_INFO.phone}.`,
        },
      ]);
      chatRef.current = null;
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? 'Sulje chat' : 'Avaa chat'}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center hover:scale-110 active:scale-95 ${
          isOpen ? 'bg-white text-dark' : 'bg-primary text-white'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
      </button>

      {/* Chat panel */}
      {isOpen && (
        <div className="fixed inset-0 md:inset-auto md:bottom-24 md:right-6 w-full md:w-96 h-[100dvh] md:h-[600px] md:max-h-[calc(100vh-120px)] bg-white md:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.18)] z-[60] md:z-50 overflow-hidden border-0 md:border md:border-primary/20 flex flex-col animate-[fadeIn_0.2s_ease-out]">
          {/* Header */}
          <div className="bg-dark p-4 md:p-5 flex items-center justify-between text-white shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 bg-primary/20 rounded-2xl flex items-center justify-center border border-white/10">
                <MessageCircle size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="font-serif font-semibold text-base leading-tight">{BUSINESS_INFO.name} · Asiakaspalvelu</h3>
                <p className="text-xs text-gray-300 flex items-center">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1.5 animate-pulse"></span>
                  Paikalla – vastaamme heti
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors text-gray-300 hover:text-white">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-4 bg-light/60">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-primary text-white rounded-br-none font-medium'
                      : 'bg-white text-dark border border-gray-100 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {streamingMessage && (
              <div className="flex justify-start">
                <div className="max-w-[85%] bg-white text-dark border border-gray-100 rounded-2xl rounded-bl-none px-4 py-3 text-sm leading-relaxed shadow-sm whitespace-pre-wrap">
                  {streamingMessage}
                </div>
              </div>
            )}

            {isLoading && !streamingMessage && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-none px-5 py-3 shadow-sm flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies */}
          {!isLoading && messages.length < 3 && (
            <div className="px-4 md:px-5 py-2 flex flex-wrap gap-2 bg-light/60">
              {QUICK_REPLIES.map((reply, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(reply)}
                  className="px-3 py-1.5 bg-white border border-primary/30 rounded-full text-xs text-dark hover:bg-primary hover:text-white transition-all shadow-sm"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-4 md:p-5 pb-6 md:pb-5 bg-white border-t border-gray-100 shrink-0">
            <div className="relative flex items-center">
              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Kirjoita viesti..."
                className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl pl-4 pr-12 py-3 text-sm focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none resize-none min-h-[46px] max-h-32"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="absolute right-2 p-2 bg-primary text-white rounded-xl hover:bg-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
              >
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              </button>
            </div>
            <p className="text-[10px] text-center text-gray-400 mt-3 uppercase tracking-widest font-bold">
              Lumino AI · Tekoälyavustaja
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
