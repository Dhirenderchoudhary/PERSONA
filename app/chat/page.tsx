"use client";
import React, { useState, useRef, useEffect } from "react";
import { FiSend, FiUser, FiChevronLeft, FiChevronRight, FiMenu, FiX, FiPlus, FiArrowLeft, FiCopy, FiCheck, FiThumbsUp, FiThumbsDown } from "react-icons/fi";
import { Bot } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Components } from "react-markdown";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface PersonaData {
  key: string;
  name: string;
  role: string;
  personality: string;
  image: string;
  communicationStyle: string;
  tone: string;
  expertise: string;
  additionalContext: string;
}


const CodeBlockWithCopy: React.FC<{ code: string; language: string }> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);
  
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };
  
  return (
    <div className="relative group w-full my-2 max-w-full overflow-x-auto rounded-lg bg-gray-900" style={{ WebkitOverflowScrolling: 'touch' }}>
      <button 
        onClick={copyToClipboard} 
        className="absolute top-2 right-2 z-20 p-1.5 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white rounded-md transition-all duration-200 flex items-center gap-1 text-xs"
        title="Copy code"
      >
        {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
        <span className="hidden xs:inline text-xs">
          {copied ? "Copied!" : "Copy"}
        </span>
      </button>
      <div className="w-full overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' }}>
        <SyntaxHighlighter 
          style={vscDarkPlus} 
          language={language} 
          PreTag="div" 
          className="!bg-transparent !p-2 !m-0 text-xs md:!p-3"
          customStyle={{
            margin: 0,
            padding: '0.5rem',
            background: 'transparent',
            fontSize: '0.75rem',
            lineHeight: '1.3',
            fontFamily: 'ui-monospace, SFMono-Regular, Consolas, monospace',
            minWidth: '100%',
            width: 'auto',
            overflowX: 'auto',
            whiteSpace: 'pre',
            wordBreak: 'break-word',
          }}
          codeTagProps={{
            style: {
              fontSize: '0.75rem',
              lineHeight: '1.3',
              fontFamily: 'ui-monospace, SFMono-Regular, Consolas, monospace',
              whiteSpace: 'pre',
              display: 'block',
              wordBreak: 'break-word',
            }
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};

const MarkdownMessage: React.FC<{ content: string; isUser: boolean }> = ({ content, isUser }) => {
  if (isUser) return <div className="whitespace-pre-wrap break-words">{content}</div>;
  
  const components: Components = {
    code({ inline, className, children, ...props }: any) {
      const match = /language-(\w+)/.exec(className || "");
      const codeString = String(children).replace(/\n$/, "");
      return !inline && match ? (
        <div className="w-full max-w-full overflow-hidden">
          <CodeBlockWithCopy code={codeString} language={match[1]} />
        </div>
      ) : (
        <code
          className="bg-white/10 px-1 py-0.5 rounded font-mono text-xs break-all whitespace-pre-wrap text-gray-200"
          {...props}
        >
          {children}
        </code>
      );
    },
    h1: ({ children }) => <h1 className="text-xl font-bold text-white mt-4 mb-2 break-words">{children}</h1>,
    h2: ({ children }) => <h2 className="text-lg font-semibold text-white mt-4 mb-2 break-words">{children}</h2>,
    h3: ({ children }) => <h3 className="text-base font-semibold text-white mt-3 mb-2 break-words">{children}</h3>,
    ul: ({ children }) => <ul className="list-disc list-inside space-y-1 my-2 break-words text-gray-300">{children}</ul>,
    ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 my-2 break-words text-gray-300">{children}</ol>,
    li: ({ children }) => <li className="text-gray-300 break-words">{children}</li>,
    blockquote: ({ children }) => <blockquote className="border-l-4 border-gray-600 pl-4 italic text-gray-400 my-2 break-words">{children}</blockquote>,
    a: ({ children, href }) => (
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="text-white underline hover:text-gray-300 transition-all duration-200 font-medium"
      >
        {children}
      </a>
    ),
  };
  
  return (
    <div className="prose prose-sm max-w-none prose-headings:text-white prose-p:text-gray-300 prose-strong:text-white prose-code:bg-white/10 prose-code:text-gray-200 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-sm overflow-hidden">
      <ReactMarkdown components={components}>{content}</ReactMarkdown>
    </div>
  );
};

const MessageCopyButton: React.FC<{ text: string; isAssistant: boolean }> = ({ text, isAssistant }) => {
  const [copied, setCopied] = useState(false);
  
  if (!isAssistant) return null;
  
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };
  
  return (
    <button
      onClick={copy}
      className="text-gray-500 hover:text-white transition-colors p-1.5 rounded-md hover:bg-white/10 flex items-center gap-1"
      aria-label="Copy message"
      title="Copy response"
    >
      {copied ? (
        <>
          <FiCheck size={14} className="text-green-400" />
          <span className="text-xs text-green-400">Copied!</span>
        </>
      ) : (
        <>
          <FiCopy size={14} />
          <span className="text-xs">Copy</span>
        </>
      )}
    </button>
  );
};


const ChatApp: React.FC = () => {
  const router = useRouter();
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ [id: string]: 'like' | 'dislike' | null }>({});
  const [inputValue, setInputValue] = useState("");
  
  const getWordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
  const wordCount = getWordCount(inputValue);
  const maxWords = 300;

  const [selectedPersona, setSelectedPersona] = useState<PersonaData | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedPersona = localStorage.getItem('selectedPersona');
    if (storedPersona) {
      try {
        const personaData = JSON.parse(storedPersona);
        setSelectedPersona(personaData);
      } catch (e) {
        console.error("Error parsing persona data", e);
      }
    } else {
      router.push('/persona');
    }
  }, [router]);

  useEffect(() => { 
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); 
  }, [messages]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setMobileSidebarOpen(false);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  const handleSendMessage = async (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading || !selectedPersona) return;

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: inputValue };
    setMessages(prev => [...prev, userMsg]);

    const assistantMsg: Message = { id: crypto.randomUUID(), role: "assistant", content: "" };
    setMessages(prev => [...prev, assistantMsg]);
    
    setInputValue("");
    setIsLoading(true);

    try {
      const apiEndpoint = `/api/gpt`;
      
      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
          personaInfo: selectedPersona,
        }),
      });
      
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      
      const reader = response.body!.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages(prev => prev.map(m => m.id === assistantMsg.id ? { ...m, content: acc } : m));
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => prev.map(m => m.id === assistantMsg.id ? { ...m, content: "Sorry, something went wrong." } : m));
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    if (isMobile) setMobileSidebarOpen(false);
  };

  const handleBackToPersonas = () => {
    localStorage.removeItem('selectedPersona');
    router.push('/persona');
  };

  const toggleSidebar = () => {
    if (isMobile) {
      setMobileSidebarOpen(prev => !prev);
    } else {
      setSidebarOpen(prev => !prev);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a] text-white">
      <div className="p-4 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between sticky top-0 z-50">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle sidebar"
        >
          {isMobile ? (mobileSidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />) : (sidebarOpen ? <FiChevronLeft size={20} /> : <FiChevronRight size={20} />)}
        </button>
        
        <div className="flex-1 flex items-center justify-center">
          <h1 className="text-xl md:text-2xl font-bold text-white truncate">
            {selectedPersona ? selectedPersona.name : 'Persona'}
          </h1>
        </div>
        
        {/* Empty div to balance the flex layout and keep the title centered */}
        <div className="w-10 flex-shrink-0"></div>
      </div>

      <div className="flex flex-1 min-h-0">
        <aside
          className={`hidden md:flex flex-col z-30 overflow-hidden
            ${sidebarOpen ? 'w-72' : 'w-0'} transition-[width] duration-300 ease-in-out
            bg-[#0a0a0a] border-r border-white/10`}
        >
          <div className="flex-1 flex flex-col min-h-0">
            <div className="p-6 flex-shrink-0">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center">
                    <Bot size={20} />
                  </div>
                  <h1 className="text-2xl font-bold text-white cursor-pointer"
                  onClick={() => router.push('/')}>
                    Persona
                  </h1>
                </div>
                {selectedPersona && (
                  <div className="bg-[#111] rounded-xl p-4 border border-white/10">
                    <div className="flex items-center gap-3 mb-2">
                      <img src={selectedPersona.image} alt={selectedPersona.name} className="w-10 h-10 rounded-full object-cover border-2 border-white/10" />
                      <div>
                        <h3 className="font-bold text-white text-sm">{selectedPersona.name}</h3>
                        <p className="text-xs text-gray-400">{selectedPersona.role}</p>
                      </div>
                    </div>
                    <button onClick={handleBackToPersonas} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
                      <FiArrowLeft size={12} />
                      <span>Change Persona</span>
                    </button>
                  </div>
                )}
              </div>

              <button onClick={handleNewChat} className="w-full flex items-center justify-center gap-2 bg-white text-black hover:bg-gray-200 py-3 px-4 rounded-xl transition-all duration-200 shadow-md font-medium cursor-pointer">
                <FiPlus className="text-lg" /> New chat
              </button>
            </div>
          </div>
        </aside>

        <div className={`md:hidden fixed inset-y-0 left-0 z-40 w-72 transform ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out bg-[#0a0a0a] border-r border-white/10 shadow-2xl`}>
          <div className="p-4 flex items-center justify-between border-b border-white/10">
            <h2 className="font-bold text-white">Persona</h2>
            <button onClick={() => setMobileSidebarOpen(false)} className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors" aria-label="Close sidebar">
              <FiX size={20} />
            </button>
          </div>

          <div className="p-4">
            {selectedPersona && (
              <div className="bg-[#111] rounded-xl p-4 border border-white/10 mb-4">
                <div className="flex items-center gap-3 mb-2">
                  <img src={selectedPersona.image} alt={selectedPersona.name} className="w-10 h-10 rounded-full object-cover border-2 border-white/10" />
                  <div>
                    <h3 className="font-bold text-white text-sm leading-tight">{selectedPersona.name}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{selectedPersona.role}</p>
                  </div>
                </div>
                <button onClick={handleBackToPersonas} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
                  <FiArrowLeft size={12} />
                  <span>Change Persona</span>
                </button>
              </div>
            )}

            <button onClick={handleNewChat} className="w-full flex items-center justify-center gap-2 bg-white text-black font-medium hover:bg-gray-200 transition-colors py-2 px-3 rounded-xl">
              <FiPlus /> New chat
            </button>
          </div>
        </div>
        
        {mobileSidebarOpen && <div className="md:hidden fixed inset-0 bg-black/40 z-30" onClick={() => setMobileSidebarOpen(false)} />}

        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto">
            <div className="p-2 md:p-6 w-full min-w-0">
              <div className="max-w-4xl mx-auto space-y-4 md:space-y-6 w-full min-w-0">
                {messages.length === 0 && (
                  <div className="text-center mt-10 md:mt-20">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      {selectedPersona ? `Chat with ${selectedPersona.name}` : 'Welcome to Persona'}
                    </h2>
                    {selectedPersona && (
                      <div className="max-w-2xl mx-auto flex flex-col items-center">
                        {selectedPersona.image ? (
                          <img 
                            src={selectedPersona.image} 
                            alt={selectedPersona.name} 
                            className="w-24 h-24 rounded-2xl object-cover mb-6 shadow-xl border border-white/10" 
                          />
                        ) : (
                          <div className="w-24 h-24 rounded-2xl bg-white/10 flex items-center justify-center mb-6 shadow-xl border border-white/10">
                            <Bot size={40} className="text-gray-400" />
                          </div>
                        )}
                        <p className="text-gray-400 text-base md:text-lg mb-6 text-center leading-relaxed">
                          You&apos;re chatting with <span className="text-white font-medium">{selectedPersona.name}</span>
                          <br />
                          <span className="text-sm opacity-80">{selectedPersona.role}</span>
                        </p>
                      </div>
                    )}
                    <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                      <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 transition-colors cursor-pointer text-left">
                        <h3 className="font-semibold text-white mb-2">💡 Ask me anything</h3>
                        <p className="text-sm text-gray-400">I can help with coding, writing, analysis, and more</p>
                      </div>
                      <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 transition-colors cursor-pointer text-left">
                        <h3 className="font-semibold text-white mb-2">🚀 Get started</h3>
                        <p className="text-sm text-gray-400">Try asking about a project or problem you&apos;re working on</p>
                      </div>
                    </div>
                  </div>
                )}
                {messages.map(msg => (
                  <div key={msg.id} className={`flex gap-2 md:gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    {msg.role === "assistant" && (
                      <div className="w-6 h-6 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                        {selectedPersona?.image ? (
                          <img 
                            src={selectedPersona.image} 
                            alt={selectedPersona.name} 
                            className="w-6 h-6 rounded-lg object-cover" 
                          />
                        ) : (
                          <Bot size={16} />
                        )}
                      </div>
                    )}
                    <div className={`max-w-[90vw] md:max-w-[85%] rounded-xl px-2 py-2 md:px-3 ${msg.role === "user" 
                        ? "bg-white/10 text-white border border-white/10 rounded-tr-sm" 
                        : "bg-transparent text-white border border-white/10"}`}
                    >
                      <div className="w-full overflow-x-auto" style={{ WebkitOverflowScrolling: 'touch' }}>
                        <MarkdownMessage content={msg.content} isUser={msg.role === "user"} />
                      </div>
                      {msg.role === "assistant" && msg.content === "" && isLoading && (
                        <div className="flex space-x-1 py-2">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                        </div>
                      )}
                      {msg.content && (
                        <div className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} mt-2 items-center gap-2`}>
                          <MessageCopyButton text={msg.content} isAssistant={msg.role === "assistant"} />
                          {msg.role === "assistant" && (
                            <div className="flex gap-1 ml-2">
                              <button
                                aria-label="Like"
                                className={`p-1 rounded-full border ${feedback[msg.id] === 'like' ? 'bg-green-500/20 border-transparent text-green-400' : 'bg-transparent text-gray-400 border-transparent'} hover:bg-white/10 hover:text-white transition-colors`}
                                onClick={() => setFeedback(f => ({ ...f, [msg.id]: f[msg.id] === 'like' ? null : 'like' }))}
                              >
                                <FiThumbsUp size={16} />
                              </button>
                              <button
                                aria-label="Dislike"
                                className={`p-1 rounded-full border ${feedback[msg.id] === 'dislike' ? 'bg-red-500/20 border-transparent text-red-400' : 'bg-transparent border-transparent text-gray-400'} hover:bg-white/10 hover:text-white transition-colors`}
                                onClick={() => setFeedback(f => ({ ...f, [msg.id]: f[msg.id] === 'dislike' ? null : 'dislike' }))}
                              >
                                <FiThumbsDown size={16} />
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    {msg.role === "user" && (
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <FiUser className="text-black text-sm" />
                      </div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md p-4 md:p-6">
            <div className="max-w-4xl mx-auto flex gap-3 md:gap-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => { 
                    if (e.key === "Enter" && !isLoading && wordCount <= maxWords) {
                      handleSendMessage(e); 
                    }
                  }}
                  placeholder={selectedPersona ? `Chat with ${selectedPersona.name}...` : "What's in your mind?..."}
                  disabled={isLoading}
                  className="w-full text-white border border-white/10 rounded-2xl px-4 py-3 md:px-6 md:py-4 pr-12 md:pr-14 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 disabled:opacity-50 bg-[#111] shadow-inner placeholder-gray-500"
                />
                {wordCount > maxWords && (
                  <div className="absolute left-0 -bottom-6 text-xs text-red-500 select-none">
                    Max limit is 300 words
                  </div>
                )}
                <button
                  onClick={(e) => {
                    if (wordCount <= maxWords) {
                      handleSendMessage(e);
                    }
                  }}
                  disabled={!inputValue.trim() || isLoading || wordCount > maxWords}
                  className={`absolute right-2 md:right-3 top-2 w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                    inputValue.trim() && !isLoading && wordCount <= maxWords
                      ? "bg-white text-black hover:bg-gray-200 shadow-lg hover:shadow-xl transform hover:scale-105" 
                      : "bg-white/5 text-gray-600 cursor-not-allowed"
                  }`}
                >
                  <FiSend size={16} className="md:text-base" />
                </button>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-xs mt-3 md:mt-4">
              Persona can make mistakes. Consider checking important information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatApp;
