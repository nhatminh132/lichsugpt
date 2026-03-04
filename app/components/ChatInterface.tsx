'use client';

import { useState, useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTED_QUESTIONS = [
  'Chủ quyền biển đảo được xác lập thế nào theo luật quốc tế?',
  'Các vùng biển được phân chia ra sao?',
  'Quyền chủ quyền khác gì chủ quyền?',
  'Giải quyết tranh chấp biển bằng cách nào?',
  'Tòa án quốc tế có vai trò gì trong tranh chấp biển?',
];

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState<number | null>(null);
  const [rateLimitMessage, setRateLimitMessage] = useState<string | null>(null);
  const [followUpSuggestions, setFollowUpSuggestions] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const streamBufferRef = useRef('');
  const streamTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastFlushRef = useRef<number>(0);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (cooldownSeconds === null) return;
    if (cooldownSeconds <= 0) {
      setCooldownSeconds(null);
      return;
    }
    const timer = setTimeout(() => {
      setCooldownSeconds((prev) => (prev ? prev - 1 : null));
    }, 1000);
    return () => clearTimeout(timer);
  }, [cooldownSeconds]);

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || isStreaming) return;

    setRateLimitMessage(null);

    // Add user message
    const userMessage: Message = { role: 'user', content: messageText };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    // Start streaming
    setIsStreaming(true);
    setFollowUpSuggestions([]);
    
    // Create abort controller
    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: messageText }),
        signal: abortControllerRef.current.signal,
      });

      // Handle rate limiting
      if (response.status === 429) {
        const errorText = await response.text();
        const retryAfter = Number(response.headers.get('Retry-After') || '0');

        setRateLimitMessage(errorText);
        if (retryAfter > 0) {
          setCooldownSeconds(retryAfter);
        }

        setMessages(prev => [
          ...prev,
          {
            role: 'assistant',
            content: errorText,
          },
        ]);
        setIsStreaming(false);
        abortControllerRef.current = null;
        return;
      }

      if (!response.ok) {
        throw new Error('API request failed');
      }

      // Handle streaming response
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = '';

      if (reader) {
        // Add empty assistant message
        setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

        while (true) {
          const { done, value } = await reader.read();
          
          if (done) break;
          
          const chunk = decoder.decode(value, { stream: true });
          assistantMessage += chunk;
          streamBufferRef.current = assistantMessage;

          const now = Date.now();
          const shouldFlush = now - lastFlushRef.current > 60;

          if (shouldFlush) {
            lastFlushRef.current = now;
            setMessages(prev => {
              const newMessages = [...prev];
              newMessages[newMessages.length - 1] = {
                role: 'assistant',
                content: streamBufferRef.current,
              };
              return newMessages;
            });
          } else if (!streamTimerRef.current) {
            streamTimerRef.current = setTimeout(() => {
              setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = {
                  role: 'assistant',
                  content: streamBufferRef.current,
                };
                return newMessages;
              });
              streamTimerRef.current = null;
              lastFlushRef.current = Date.now();
            }, 60);
          }
        }

        // Final flush
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            role: 'assistant',
            content: assistantMessage,
          };
          return newMessages;
        });

        setFollowUpSuggestions(getFollowUpSuggestions(assistantMessage));
      }
    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log('Request aborted');
      } else {
        // Add error message
        setMessages(prev => [
          ...prev,
          {
            role: 'assistant',
            content: 'Hệ thống đang gặp lỗi kết nối. Vui lòng thử lại sau.',
          },
        ]);
      }
    } finally {
      setIsStreaming(false);
      abortControllerRef.current = null;
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    
    // Auto-resize textarea
    e.target.style.height = 'auto';
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  const handleSuggestedClick = (question: string) => {
    handleSend(question);
  };

  const getFollowUpSuggestions = (content: string): string[] => {
    const lower = content.toLowerCase();

    if (lower.includes('eez') || lower.includes('vùng đặc quyền kinh tế')) {
      return [
        'EEZ khác gì lãnh hải?',
        'Quốc gia ven biển có quyền gì trong EEZ?',
        'EEZ được tính từ đường cơ sở như thế nào?',
      ];
    }

    if (lower.includes('lãnh hải') || lower.includes('territorial')) {
      return [
        'Quyền qua lại vô hại trong lãnh hải là gì?',
        'Lãnh hải rộng bao nhiêu hải lý?',
        'Lãnh hải khác gì vùng tiếp giáp?',
      ];
    }

    if (lower.includes('tranh chấp') || lower.includes('trọng tài') || lower.includes('tòa án')) {
      return [
        'Vai trò của trọng tài quốc tế là gì?',
        'Cơ chế giải quyết tranh chấp theo UNCLOS?',
        'Có ví dụ án lệ nổi bật nào không?',
      ];
    }

    return [
      'Các vùng biển được phân chia ra sao?',
      'Quyền chủ quyền khác gì chủ quyền?',
      'UNCLOS quy định gì về thềm lục địa?',
    ];
  };

  const handleClearChat = () => {
    setMessages([]);
    setFollowUpSuggestions([]);
    setRateLimitMessage(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-[900px] h-[90vh] bg-[#1e1e1e] rounded-2xl shadow-2xl flex flex-col border border-gray-800">
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-2xl font-bold text-white">LichSuGPT ×</span>
              <a
                href="https://krozai.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center"
                title="Kroz AI"
              >
                <img
                  src="https://pimnoojbtmrxuhxckinc.supabase.co/storage/v1/object/public/public-assets/Kroz-logo.png"
                  alt="Kroz"
                  className="h-6 w-auto select-none"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              Chatbox tìm hiểu luật quốc tế về chủ quyền biển đảo
            </p>
          </div>
          <button
            onClick={handleClearChat}
            className="p-2 rounded-full bg-[#1f1f1f] text-gray-300 hover:bg-[#2a2a2a] transition-colors border border-gray-700"
            aria-label="Clear chat"
            title="Clear chat"
          >
            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="18" height="18" viewBox="0 0 48 48" className="text-[#4a5565]">
              <g fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="4">
                <path strokeLinecap="round" d="M20 5.914h8v8h15v8H5v-8h15z" clipRule="evenodd"></path>
                <path d="M8 40h32V22H8z"></path>
                <path strokeLinecap="round" d="M16 39.898v-5.984m8 5.984v-6m8 6v-5.984M12 40h24"></path>
              </g>
            </svg>
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-gray-500 mt-20">
              <p className="text-lg mb-2">👋 Xin chào!</p>
              <p className="text-sm">Hãy đặt câu hỏi về luật quốc tế liên quan đến chủ quyền biển đảo.</p>
            </div>
          )}
          
          {messages.map((message, index) => (
            <ChatMessage key={index} role={message.role} content={message.content} />
          ))}
          
          {isStreaming && messages[messages.length - 1]?.content === '' && (
            <div className="flex justify-start">
              <div className="rounded-lg px-4 py-3 w-full max-w-md space-y-2">
                <div className="h-3 w-3/4 rounded-full skeleton-shimmer"></div>
                <div className="h-3 w-full rounded-full skeleton-shimmer"></div>
                <div className="h-3 w-5/6 rounded-full skeleton-shimmer"></div>
              </div>
            </div>
          )}

          {!isStreaming && followUpSuggestions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {followUpSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSend(suggestion)}
                  className="px-3 py-1.5 bg-[#1f1f1f] hover:bg-[#2a2a2a] text-xs text-gray-300 rounded-full transition-colors border border-gray-700"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gray-800">
          {/* Suggested Questions - Small Bubbles */}
          {messages.length === 0 && (
            <div className="mb-3">
              <p className="text-xs text-gray-500 mb-2">💡 Câu hỏi gợi ý:</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestedClick(question)}
                    disabled={isStreaming}
                    className="px-3 py-1.5 bg-[#1f1f1f] hover:bg-[#2a2a2a] disabled:hover:bg-[#1f1f1f] disabled:opacity-50 disabled:cursor-not-allowed text-xs text-gray-300 rounded-full transition-colors border border-gray-700"
                  >
                    {question.length > 50 ? question.substring(0, 50) + '...' : question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {cooldownSeconds !== null && (
            <div className="flex items-center justify-end mb-2">
              <span className="text-xs px-2 py-1 rounded-full bg-[#1f1f1f] text-blue-300 border border-blue-500/40">
                ⏳ Cooldown: {cooldownSeconds}s
              </span>
            </div>
          )}

          <div className="relative">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleTextareaChange}
              onKeyDown={handleKeyDown}
              disabled={isStreaming}
              placeholder="Nhập câu hỏi của bạn... (Enter để gửi, Shift+Enter để xuống dòng)"
              className="w-full resize-none bg-[#1f1f1f] text-white rounded-lg pl-4 pr-14 py-3 border border-[#2b2b2b] focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed min-h-[50px] max-h-[200px]"
              rows={1}
            />

            {isStreaming ? (
              <button
                onClick={handleStop}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                ⬛ Stop
              </button>
            ) : (
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isStreaming}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-[#dbdbdb] hover:bg-[#cfcfcf] disabled:bg-[#474747] disabled:cursor-not-allowed text-[#4a5565] disabled:text-white transition-colors"
                aria-label="Send"
              >
                <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="16" height="16" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12 4a1 1 0 0 1 .707.293l6 6a1 1 0 0 1-1.414 1.414L13 7.414V19a1 1 0 1 1-2 0V7.414l-4.293 4.293a1 1 0 0 1-1.414-1.414l6-6A1 1 0 0 1 12 4"></path>
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
