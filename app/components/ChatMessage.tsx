'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useState } from 'react';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === 'user';

  const [copied, setCopied] = useState(false);

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-fadeIn`}>
      <div
        className={`max-w-[80%] rounded-lg px-4 py-3 relative ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-transparent text-gray-100'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{content}</p>
        ) : (
          <>
            <button
              onClick={() => {
                navigator.clipboard.writeText(content);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="absolute right-2 bottom-2 p-1.5 rounded bg-[#1f1f1f] text-white hover:bg-[#2a2a2a] transition-colors"
              aria-label="Copy answer"
              title={copied ? 'Copied' : 'Copy'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="14" height="14" viewBox="0 0 640 640" className="text-white">
                <path fill="currentColor" d="M480 400H288c-8.8 0-16-7.2-16-16V128c0-8.8 7.2-16 16-16h133.5c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3V384c0 8.8-7.2 16-16 16m-192 48h192c35.3 0 64-28.7 64-64V186.5c0-17-6.7-33.3-18.7-45.3l-58.6-58.5c-12-12-28.2-18.7-45.2-18.7H288c-35.3 0-64 28.7-64 64v256c0 35.3 28.7 64 64 64M160 192c-35.3 0-64 28.7-64 64v256c0 35.3 28.7 64 64 64h192c35.3 0 64-28.7 64-64v-16h-48v16c0 8.8-7.2 16-16 16H160c-8.8 0-16-7.2-16-16V256c0-8.8 7.2-16 16-16h16v-48z"></path>
              </svg>
            </button>
            <div className="prose prose-invert prose-sm max-w-none">
              <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ node, ...props }) => <h1 className="text-xl font-bold mb-2 mt-4" {...props} />,
                h2: ({ node, ...props }) => <h2 className="text-lg font-bold mb-2 mt-3" {...props} />,
                h3: ({ node, ...props }) => <h3 className="text-base font-bold mb-1 mt-2" {...props} />,
                p: ({ node, ...props }) => <p className="mb-3 leading-relaxed" {...props} />,
                ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-3 space-y-1" {...props} />,
                ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-3 space-y-1" {...props} />,
                li: ({ node, ...props }) => <li className="ml-2" {...props} />,
                code: ({ node, inline, className, children, ...props }: any) => {
                  const [copied, setCopied] = useState(false);
                  const match = /language-(\w+)/.exec(className || '');
                  
                  if (!inline && match) {
                    return (
                      <div className="relative my-3">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(String(children));
                            setCopied(true);
                            setTimeout(() => setCopied(false), 2000);
                          }}
                          className="absolute right-2 top-2 px-2 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded"
                        >
                          {copied ? '✓ Copied' : 'Copy'}
                        </button>
                        <pre className="bg-gray-900 p-4 rounded overflow-x-auto">
                          <code className={className} {...props}>
                            {children}
                          </code>
                        </pre>
                      </div>
                    );
                  }
                  
                  return (
                    <code className="bg-gray-900 px-1.5 py-0.5 rounded text-sm" {...props}>
                      {children}
                    </code>
                  );
                },
                strong: ({ node, ...props }) => <strong className="font-bold" {...props} />,
                em: ({ node, ...props }) => <em className="italic" {...props} />,
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
          </>
        )}
      </div>
    </div>
  );
}
