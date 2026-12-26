import { useState, useRef, useEffect } from "react";
import { X, Send, Bot, User } from "lucide-react";

interface ChatBotProps {
  onClose: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const quickQuestions = [
  "كيف أحجز موقف؟",
  "ما هي طرق الدفع المتاحة؟",
  "كيف ألغي الحجز؟",
  "أين موقفي؟",
];

const botResponses: Record<string, string> = {
  "كيف أحجز موقف؟":
    "يمكنك حجز موقف بسهولة من خلال: 1️⃣ اضغط على 'الخريطة' 2️⃣ اختر موقف متاح (أخضر) 3️⃣ حدد مدة الحجز 4️⃣ أكمل عملية الدفع. يمكنك أيضاً استخدام خاصية الاختيار التلقائي لأقرب موقف!",
  "ما هي طرق الدفع المتاحة؟":
    "نقبل طرق الدفع التالية: 💳 بطاقات الائتمان (Visa, Mastercard, Mada) 🍎 Apple Pay 💜 STC Pay جميع المعاملات آمنة ومشفرة.",
  "كيف ألغي الحجز؟":
    "لإلغاء الحجز: 1️⃣ اذهب إلى 'حجوزاتي' 2️⃣ اختر الحجز المراد إلغاؤه 3️⃣ اضغط على 'إلغاء الحجز' ⚠️ ملاحظة: يمكن الإلغاء قبل 30 دقيقة من بداية الحجز مع استرداد كامل المبلغ.",
  "أين موقفي؟":
    "لمعرفة موقع موقفك: 1️⃣ افتح 'حجوزاتي' 2️⃣ ستجد رقم الموقف والدور 3️⃣ اضغط على 'إظهار على الخريطة' للحصول على التوجيهات 📍",
  default:
    "شكراً لتواصلك معنا! 😊 يمكنني مساعدتك في: • الحجوزات والإلغاء • مشاكل الدفع • العثور على موقف • أي استفسارات أخرى اختر سؤالاً من الأسفل أو اكتب استفسارك مباشرة.",
};

export function ChatBot({ onClose }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "مرحباً! أنا مساعدك الذكي في موقف 👋\n\nكيف يمكنني مساعدتك اليوم؟",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputText("");

    // Simulate bot response with delay
    setTimeout(() => {
      const response =
        botResponses[text.trim()] || botResponses.default;
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center md:justify-center"
      dir="rtl"
    >
      <div className="bg-white w-full md:w-[400px] md:h-[600px] h-full md:rounded-3xl rounded-t-3xl flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3>المساعد الذكي</h3>
              <p className="text-xs text-white/80">متاح دائماً للمساعدة</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-2 ${
                message.sender === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === "user"
                    ? "bg-blue-600"
                    : "bg-gray-300"
                }`}
              >
                {message.sender === "user" ? (
                  <User className="w-4 h-4 text-white" />
                ) : (
                  <Bot className="w-4 h-4 text-gray-700" />
                )}
              </div>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                  message.sender === "user"
                    ? "bg-blue-600 text-white rounded-tr-sm"
                    : "bg-white text-gray-800 rounded-tl-sm shadow-sm"
                }`}
              >
                <p className="whitespace-pre-line">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === "user"
                      ? "text-blue-100"
                      : "text-gray-400"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString("ar-SA", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        <div className="p-4 bg-white border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-2">أسئلة شائعة:</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {quickQuestions.map((question) => (
              <button
                key={question}
                onClick={() => handleQuickQuestion(question)}
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex gap-2">
            <button
              onClick={() => handleSendMessage(inputText)}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-colors flex-shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage(inputText);
                }
              }}
              placeholder="اكتب رسالتك هنا..."
              className="flex-1 px-4 py-3 bg-gray-100 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
