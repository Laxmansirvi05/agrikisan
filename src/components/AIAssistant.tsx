import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Loader2, Sprout } from 'lucide-react';
import { askFarmerQuery } from '../services/gemini';
import { db, auth } from '../firebase';
import { collection, addDoc, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore';
import ReactMarkdown from 'react-markdown';

export const AIAssistant: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (auth.currentUser) {
      const q = query(
        collection(db, 'queries'),
        where('userId', '==', auth.currentUser.uid),
        orderBy('timestamp', 'desc'),
        limit(20)
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const history = snapshot.docs.map(doc => ({
          role: 'user' as const,
          text: doc.data().question
        })).reverse();
        // This is a bit simplified, ideally we'd store bot responses too
      });

      return () => unsubscribe();
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const response = await askFarmerQuery(userMessage);
      setMessages(prev => [...prev, { role: 'bot', text: response }]);

      if (auth.currentUser) {
        await addDoc(collection(db, 'queries'), {
          userId: auth.currentUser.uid,
          question: userMessage,
          answer: response,
          timestamp: new Date().toISOString(),
          category: 'crop' // Default category
        });
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: "I'm sorry, I'm having trouble connecting. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-emerald-100">
      <div className="bg-emerald-600 p-4 flex items-center space-x-3 text-white">
        <div className="bg-white/20 p-2 rounded-lg">
          <Sprout size={24} />
        </div>
        <div>
          <h2 className="font-bold">KisanAI Assistant</h2>
          <p className="text-xs text-emerald-100">Ask me anything about farming</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-emerald-50/30">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
            <Bot size={48} className="text-emerald-600" />
            <p className="text-emerald-800">Hello! I'm your AI farming assistant.<br/>How can I help you today?</p>
            <div className="grid grid-cols-2 gap-2 max-w-sm">
              {['Best fertilizer for rice?', 'How to control wheat rust?', 'Current govt schemes?', 'Organic pest control'].map(q => (
                <button
                  key={q}
                  onClick={() => setInput(q)}
                  className="text-xs bg-white border border-emerald-200 p-2 rounded-lg hover:bg-emerald-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-none' 
                : 'bg-white text-emerald-900 shadow-sm border border-emerald-100 rounded-tl-none'
            }`}>
              <div className="flex items-center space-x-2 mb-1 opacity-70">
                {msg.role === 'bot' ? <Bot size={14} /> : <User size={14} />}
                <span className="text-[10px] uppercase font-bold tracking-wider">
                  {msg.role === 'bot' ? 'KisanAI' : 'You'}
                </span>
              </div>
              <div className="prose prose-sm prose-emerald max-w-none">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-emerald-100 rounded-tl-none">
              <Loader2 className="animate-spin text-emerald-600" size={20} />
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-4 bg-white border-t border-emerald-100 flex space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question here..."
          className="flex-1 bg-emerald-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-emerald-600 text-white p-3 rounded-xl hover:bg-emerald-700 disabled:opacity-50 transition-colors"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};
