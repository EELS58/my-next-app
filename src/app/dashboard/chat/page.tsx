'use client';

import { useState, useRef, useEffect } from 'react';

type Message = {
  id: number;
  user: string;
  text: string;
  time: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, user: 'Alice', text: 'Hello!', time: '10:00 AM' },
    { id: 2, user: 'Bob', text: 'Hi there!', time: '10:01 AM' },
  ]);
  const [input, setInput] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Send a new message
  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, user: 'You', text: input, time: 'Just now' },
    ]);
    setInput('');
  };

  // Clear chat
  const clearChat = () => setMessages([]);

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'} flex flex-col h-screen p-4`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Real-Time Chat</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 border rounded"
          >
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button
            onClick={clearChat}
            className="px-3 py-1 border rounded text-red-600"
          >
            Clear Chat
          </button>
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 overflow-y-auto mb-4 p-4 rounded-xl shadow bg-white dark:bg-gray-800 flex flex-col gap-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`max-w-xs p-2 rounded ${
              msg.user === 'You'
                ? 'bg-blue-100 dark:bg-blue-700 self-end'
                : 'bg-gray-200 dark:bg-gray-700 self-start'
            }`}
          >
            <p className="font-semibold">{msg.user}</p>
            <p>{msg.text}</p>
            <span className="text-xs text-gray-500 dark:text-gray-300">{msg.time}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border rounded px-3 py-2 bg-white dark:bg-gray-700 dark:text-white"
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
