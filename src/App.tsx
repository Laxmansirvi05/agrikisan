import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { CropScanner } from './components/CropScanner';
import { AIAssistant } from './components/AIAssistant';
import { Marketplace } from './components/Marketplace';
import { GovernmentSchemes } from './components/GovernmentSchemes';
import { Sprout, ArrowRight, Shield, Zap, Globe, Scan, MessageSquare } from 'lucide-react';

const Home: React.FC<{ onStart: (tab: string) => void }> = ({ onStart }) => (
  <div className="space-y-20">
    {/* Hero Section */}
    <section className="relative py-20 overflow-hidden">
      <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold">
            <Zap size={16} />
            <span>AI-Powered Agriculture</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-emerald-900 leading-[1.1] tracking-tight">
            Smart Farming for a <span className="text-emerald-600">Better Yield.</span>
          </h1>
          <p className="text-xl text-emerald-700 leading-relaxed max-w-lg">
            Diagnose crop diseases, get expert advice, and access government schemes—all in one place.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onStart('scanner')}
              className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all flex items-center space-x-2 shadow-xl shadow-emerald-200"
            >
              <span>Start Scanning</span>
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => onStart('assistant')}
              className="bg-white text-emerald-600 border-2 border-emerald-100 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-all"
            >
              Ask Assistant
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-emerald-200/50 blur-3xl rounded-full"></div>
          <img 
            src="https://picsum.photos/seed/farming/800/600" 
            alt="Smart Farming" 
            className="relative rounded-3xl shadow-2xl border-8 border-white"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>

    {/* Features Grid */}
    <section className="grid md:grid-cols-3 gap-8">
      {[
        { icon: <Scan className="text-emerald-600" />, title: "Instant Diagnosis", desc: "Upload or take a photo of your crop to identify diseases and pests instantly." },
        { icon: <MessageSquare className="text-emerald-600" />, title: "Multilingual AI", desc: "Get agricultural advice in your local language from our intelligent assistant." },
        { icon: <Shield className="text-emerald-600" />, title: "Expert Solutions", desc: "Access recommended pesticides and fertilizers directly from our shop." }
      ].map((f, i) => (
        <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-50 hover:shadow-md transition-all">
          <div className="bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
            {f.icon}
          </div>
          <h3 className="text-xl font-bold text-emerald-900 mb-2">{f.title}</h3>
          <p className="text-emerald-600 leading-relaxed">{f.desc}</p>
        </div>
      ))}
    </section>

    {/* Low Connectivity Section */}
    <section className="bg-emerald-900 rounded-[3rem] p-12 text-white overflow-hidden relative">
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center">
            <Globe size={32} />
          </div>
          <h2 className="text-4xl font-bold">Works Everywhere.</h2>
          <p className="text-emerald-100 text-lg leading-relaxed">
            Designed for low-connectivity environments. Our AI model is optimized for fast responses even on 2G/3G networks.
          </p>
          <ul className="space-y-3">
            {['Lightweight Interface', 'Offline Knowledge Retrieval', 'Compressed Image Analysis'].map((item, i) => (
              <li key={i} className="flex items-center space-x-2 text-emerald-200">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-1">
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center font-bold">AI</div>
              <div>
                <p className="font-bold">KisanAI Bot</p>
                <p className="text-xs text-emerald-300">Online • Low Bandwidth Mode</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none text-sm">
                How can I help you today?
              </div>
              <div className="bg-emerald-500 p-4 rounded-2xl rounded-tr-none text-sm ml-auto max-w-[80%]">
                What is the best time to sow wheat in Punjab?
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home onStart={setActiveTab} />;
      case 'scanner': return <CropScanner />;
      case 'assistant': return <AIAssistant />;
      case 'market': return <Marketplace />;
      case 'schemes': return <GovernmentSchemes />;
      default: return <Home onStart={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

