import { useState, useEffect, useRef } from "react";
import {
  Send,
  Bot,
  User,
  Clock,
  BookOpen,
  Lightbulb,
  CheckCircle,
  MessageCircle,
} from "lucide-react";

interface Message {
  id: number;
  type: "student" | "assistant";
  text: string;
  timestamp: string;
  isTyping?: boolean;
}

const demoConversation: Message[] = [
  // {
  //   id: 1,
  //   type: "student",
  //   text: "Can you explain the Krebs Cycle in simple terms?",
  //   timestamp: "2:30 PM",
  // },
  // {
  //   id: 2,
  //   type: "assistant",
  //   text: "",
  //   timestamp: "2:30 PM",
  //   isTyping: true,
  // },
];

const assistantResponse =
  "The Krebs Cycle (Citric Acid Cycle) is a series of chemical reactions that cells use to break down glucose and generate energy. Think of it as a cellular power plant: Acetyl-CoA enters the cycle and goes through 8 steps, producing ATP (energy), NADH, and FADH2. These electron carriers then feed into the electron transport chain to create even more ATP. Key inputs: Acetyl-CoA. Key outputs: 2 ATP, 6 NADH, 2 FADH2 per glucose molecule.";

export default function ChatDemoSection() {
  const [messages, setMessages] = useState<Message[]>(demoConversation);
  const [inputValue, setInputValue] = useState("");
  const [, setIsTyping] = useState(false);
  const [showFullResponse, setShowFullResponse] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const timer = setTimeout(() => {
      setIsTyping(true);
      let currentText = "";
      const words = assistantResponse.split(" ");
      let wordIndex = 0;

      const typeInterval = setInterval(() => {
        if (wordIndex < words.length) {
          currentText += (wordIndex > 0 ? " " : "") + words[wordIndex];
          wordIndex++;
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === 2
                ? {
                    ...msg,
                    text: currentText,
                    isTyping: wordIndex < words.length,
                  }
                : msg,
            ),
          );
        } else {
          clearInterval(typeInterval);
          setIsTyping(false);
          setShowFullResponse(true);
        }
      }, 40);

      return () => clearInterval(typeInterval);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now(),
      type: "student",
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue("");

    // Add temporary typing message
    const typingMessageId = Date.now() + 1;

    setMessages((prev) => [
      ...prev,
      {
        id: typingMessageId,
        type: "assistant",
        text: "",
        timestamp: "",
        isTyping: true,
      },
    ]);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: newMessage.text }),
      });

      const data = await res.json();

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === typingMessageId
            ? {
                ...msg,
                text: data.reply,
                isTyping: false,
                timestamp: new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              }
            : msg,
        ),
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section
      id="course-qa"
      className="relative min-h-screen bg-brand-cream"
      style={{ zIndex: 20 }}
    >
      <div className="sticky top-0 h-screen flex flex-col">
        {/* Section Header */}
        <div className="flex-none pt-8 pb-4 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-brand-green/10 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-brand-green" />
              </div>
              <span className="font-mono text-xs text-brand-green uppercase tracking-wider">
                Feature 01
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Course Q&A
            </h2>
            <p className="text-gray-600 mt-2 max-w-xl">
              Ask anything about your courses. Our AI analyzes your textbooks,
              lecture slides, and notes to give personalized answers.
            </p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 px-6 md:px-12 pb-6 overflow-hidden">
          <div className="max-w-7xl mx-auto h-full flex gap-8">
            {/* Left: Knowledge Graph Image */}
            <div className="hidden lg:flex flex-col w-1/3 gap-4">
              <div className="flex-1 rounded-2xl overflow-hidden bg-white shadow-card relative">
                <img
                  src="/knowledge-graph.jpg"
                  alt="Knowledge Graph"
                  className="w-full h-full object-contain p-4"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Lightbulb className="w-4 h-4 text-brand-amber" />
                      <span className="text-xs font-semibold text-gray-800">
                        Knowledge Graph
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      Connecting concepts across your course materials
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-card">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-gray-800">
                    Quick Stats
                  </span>
                  <Clock className="w-4 h-4 text-gray-400" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-brand-green/5 rounded-lg p-3">
                    <div className="text-2xl font-bold text-brand-green">
                      0.2s
                    </div>
                    <div className="text-xs text-gray-500">Avg Response</div>
                  </div>
                  <div className="bg-brand-amber/5 rounded-lg p-3">
                    <div className="text-2xl font-bold text-brand-amber">
                      98%
                    </div>
                    <div className="text-xs text-gray-500">Accuracy</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Chat Interface */}
            <div className="flex-1 bg-white rounded-2xl shadow-card flex flex-col overflow-hidden">
              {/* Chat Header */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
                <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    Academic Assistant
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-gray-500">Online</span>
                  </div>
                </div>
                <div className="ml-auto flex items-center gap-1 text-xs text-gray-400 font-mono">
                  <BookOpen className="w-3 h-3" />
                  <span>Biochemistry 301</span>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto scrollbar-hide px-5 py-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === "student" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] ${
                        message.type === "student"
                          ? "bg-brand-amber text-white rounded-2xl rounded-tr-sm"
                          : "bg-gray-100 text-gray-800 rounded-2xl rounded-tl-sm"
                      } px-4 py-3`}
                    >
                      <div className="flex items-start gap-2">
                        {message.type === "assistant" && (
                          <Bot className="w-4 h-4 mt-0.5 flex-shrink-0 text-brand-green" />
                        )}
                        {message.type === "student" && (
                          <User className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/70" />
                        )}
                        <div>
                          <p className="text-sm leading-relaxed">
                            {message.text}
                          </p>
                          {message.isTyping && (
                            <div className="flex gap-1 mt-2">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-brand-green animate-bounce"
                                style={{ animationDelay: "0ms" }}
                              />
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-brand-green animate-bounce"
                                style={{ animationDelay: "150ms" }}
                              />
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-brand-green animate-bounce"
                                style={{ animationDelay: "300ms" }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          message.type === "student"
                            ? "text-white/60"
                            : "text-gray-400"
                        }`}
                      >
                        {message.timestamp}
                      </div>
                    </div>
                  </div>
                ))}

                {showFullResponse && (
                  <div className="bg-brand-green/5 rounded-xl p-4 border border-brand-green/10">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-brand-green" />
                      <span className="text-xs font-semibold text-brand-green">
                        {/* Sources from your materials */}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-gray-600 flex items-center gap-2">
                        <BookOpen className="w-3 h-3" />
                        {/* Chapter 7: Cellular Respiration (pp. 142-158) */}
                      </div>
                      <div className="text-xs text-gray-600 flex items-center gap-2">
                        <BookOpen className="w-3 h-3" />
                        {/* Lecture Slides Week 5 - Metabolism */}
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="px-5 py-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      placeholder="Ask anything about your course..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 transition-all"
                    />
                    <svg
                      className="absolute bottom-0 left-0 w-full h-0.5"
                      viewBox="0 0 400 2"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0,1 Q100,0 200,1 T400,1"
                        fill="none"
                        stroke="#3D5A40"
                        strokeWidth="2"
                        className="animate-draw-line"
                        style={{ opacity: 0.3 }}
                      />
                    </svg>
                  </div>
                  <button
                    onClick={handleSend}
                    className="w-11 h-11 rounded-xl bg-brand-green text-white flex items-center justify-center hover:bg-brand-green/90 active:scale-95 transition-all duration-200"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-4 mt-2 px-1">
                  <span className="text-xs text-gray-400">Try:</span>
                  {[
                    "Explain photosynthesis",
                    "Solve this equation",
                    "Summarize Chapter 3",
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => {
                        setInputValue(suggestion);
                      }}
                      className="text-xs text-brand-green/70 hover:text-brand-green transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
