import { useState, useRef, useEffect } from 'react';
import { ENV } from '../config/env';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'ai';
};

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Merhaba! Finansal konularda size nasıl yardımcı olabilirim?',
      sender: 'ai',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = input.trim();
    if (!prompt) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: prompt,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch(`${ENV.API_URL}/api/ai-chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('authToken')}`,
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.answer || 'Bağlantı kurulamıyor.',
        sender: 'ai',
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sunucuya bağlanılamadı.',
        sender: 'ai',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
        AI Finansal Danışman
      </h2>
      <div className="bg-white p-6 rounded-xl shadow-md flex flex-col h-[60vh] max-h-[600px]">
        <div className="flex-grow overflow-y-auto space-y-4 p-4 border-b border-gray-100">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`p-3 rounded-xl max-w-xs shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-50 text-indigo-800'
                }`}
              >
                {msg.sender === 'ai' && <p className="font-semibold">AI Danışman</p>}
                <p className="text-sm mt-1">{msg.text}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="pt-4 flex space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Finansal bir soru sorun..."
            required
            className="flex-grow px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-indigo-600 text-white px-4 py-3 rounded-xl font-bold hover:bg-indigo-700 transition disabled:opacity-50"
          >
            Gönder
          </button>
        </form>
        {isLoading && (
          <div className="mt-2 text-sm text-center text-gray-500">Yapay zeka yanıt oluşturuyor...</div>
        )}
      </div>
    </section>
  );
}