import React, { useState, useRef, useEffect } from 'react';

const ChatPage = ({ apiConnected }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hi! 👋 I'm HealthAI, your AI Health Guardian.\n\n💬 I can help you with:\n• Disease symptoms and information\n• Prevention methods\n• Vaccination schedules\n• Treatment options\n\nTry asking: 'Tell me about dengue' or 'How to prevent malaria?'",
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!inputValue.trim() || !apiConnected) return;

    const userInput = inputValue.trim();

    // Add user message to chat
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: userInput,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Send to Flask backend as JSON
      const response = await fetch('http://localhost:5000/whatsapp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          Body: userInput,
          From: 'web:user',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Extract bot response from JSON
      let botResponse = "Sorry, I couldn't process your message. Please try again.";

      if (data.status === 'success' && data.message) {
        botResponse = data.message;
      } else if (data.message) {
        botResponse = data.message;
      }

      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: botResponse,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: `❌ Error: ${error.message}\n\nPlease make sure the backend server is running on http://localhost:5000`,
      };
      setMessages((prev) => [...prev, errorMessage]);
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen pt-8 pb-24 bg-gradient-to-br from-slate-50 to-emerald-50 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-primary to-emerald-500 rounded-2xl p-6 mb-6 shadow-xl text-white transform transition-all hover:scale-[1.02]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white shadow-lg animate-pulse">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  HealthAI Chat
                  {apiConnected && (
                    <span className="inline-flex items-center gap-1 text-xs bg-green-500/20 px-2 py-1 rounded-full">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
                      Live
                    </span>
                  )}
                </h2>
                <p className="text-sm text-white/90 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${apiConnected ? 'bg-green-400' : 'bg-red-400'}`}></span>
                  {apiConnected ? '🟢 AI-Powered & Connected' : '🔴 Offline'}
                </p>
              </div>
            </div>
            <span className="text-4xl animate-bounce">💬</span>
          </div>
        </div>

        {/* Messages Container */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/50 dark:border-slate-800/50 h-[600px] overflow-y-auto p-6 space-y-4 mb-6 scrollbar-thin scrollbar-thumb-primary/30 scrollbar-track-transparent">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`flex ${
                message.type === 'user' ? 'justify-end' : 'justify-start'
              } animate-slideIn`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`max-w-xs lg:max-w-md px-6 py-4 rounded-2xl text-sm leading-relaxed transform transition-all duration-300 hover:scale-[1.02] ${
                  message.type === 'user'
                    ? 'bg-gradient-to-r from-primary to-emerald-500 text-white rounded-br-none shadow-lg shadow-primary/30'
                    : 'bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-700 text-slate-900 dark:text-slate-100 rounded-bl-none shadow-md border border-slate-200/50 dark:border-slate-700/50'
                }`}
              >
                <p className="whitespace-pre-wrap break-words">
                  {message.content}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-700 px-6 py-4 rounded-2xl rounded-bl-none shadow-md border border-slate-200/50 dark:border-slate-700/50">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Section */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/50 dark:border-slate-800/50 p-6 transform transition-all hover:shadow-2xl">
          {!apiConnected && (
            <div className="bg-red-50 dark:bg-red-900/30 border-2 border-red-300 dark:border-red-700 rounded-xl p-4 mb-4 text-sm text-red-700 dark:text-red-200 animate-pulse">
              ⚠️ <strong>Backend Offline:</strong> Make sure to run the Flask server first!
              <br />
              <code className="text-xs bg-red-100 dark:bg-red-900 px-3 py-2 rounded-lg mt-2 block font-mono">python app.py</code>
            </div>
          )}

          <form onSubmit={handleSendMessage} className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about diseases, symptoms, prevention..."
              disabled={!apiConnected || isLoading}
              className="flex-1 px-5 py-4 rounded-full border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-base"
            />
            <button
              type="submit"
              disabled={!apiConnected || isLoading || !inputValue.trim()}
              className="px-8 py-4 bg-gradient-to-r from-primary to-emerald-500 text-white rounded-full font-bold hover:scale-110 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2 whitespace-nowrap shadow-xl shadow-primary/40 hover:shadow-2xl hover:shadow-primary/60"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.41,22.99 3.50612381,23.1 4.13399899,22.8429026 L21.714504,14.0454487 C22.6563168,13.5741566 23.1272231,12.6315722 22.9702544,11.6889879 L4.13399899,1.16584224 C3.34915502,0.9 2.40734225,0.9 1.77946707,1.4429045 C0.994623095,2.13399899 0.837654326,3.0765833 1.15159189,3.86404468 L3.03521743,10.305038 C3.03521743,10.4621354 3.34915502,10.619233 3.50612381,10.619233 L16.6915026,11.4047198 C16.6915026,11.4047198 17.1624089,11.4047198 17.1624089,11.89 C17.1624089,12.3752802 16.6915026,12.4744748 16.6915026,12.4744748 Z" />
                  </svg>
                  Send
                </>
              )}
            </button>
          </form>

          {/* Help Text */}
          <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
            <button
              type="button"
              onClick={() => setInputValue("What are the symptoms of dengue?")}
              className="p-3 bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-700 rounded-xl hover:from-primary/20 hover:to-emerald-500/20 hover:text-primary dark:hover:text-emerald-400 transition-all duration-300 text-left border border-slate-200 dark:border-slate-700 hover:scale-105 hover:shadow-lg"
            >
              💊 Dengue symptoms
            </button>
            <button
              type="button"
              onClick={() => setInputValue("How to prevent malaria?")}
              className="p-3 bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-700 rounded-xl hover:from-primary/20 hover:to-emerald-500/20 hover:text-primary dark:hover:text-emerald-400 transition-all duration-300 text-left border border-slate-200 dark:border-slate-700 hover:scale-105 hover:shadow-lg"
            >
              🦟 Prevent malaria
            </button>
            <button
              type="button"
              onClick={() => setInputValue("Tell me about COVID-19 vaccination")}
              className="p-3 bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-700 rounded-xl hover:from-primary/20 hover:to-emerald-500/20 hover:text-primary dark:hover:text-emerald-400 transition-all duration-300 text-left border border-slate-200 dark:border-slate-700 hover:scale-105 hover:shadow-lg"
            >
              💉 COVID-19 vaccine
            </button>
            <button
              type="button"
              onClick={() => setInputValue("What is measles?")}
              className="p-3 bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-700 rounded-xl hover:from-primary/20 hover:to-emerald-500/20 hover:text-primary dark:hover:text-emerald-400 transition-all duration-300 text-left border border-slate-200 dark:border-slate-700 hover:scale-105 hover:shadow-lg"
            >
              🔴 About measles
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
