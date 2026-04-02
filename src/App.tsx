import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  PieChart, 
  Bot, 
  History, 
  Target, 
  Bell, 
  TrendingUp, 
  Shield, 
  ArrowUpRight, 
  ArrowDownRight, 
  Plus, 
  Search, 
  ChevronRight,
  Home,
  PiggyBank,
  Car,
  AlertTriangle,
  Zap,
  Download,
  Lock,
  Mail,
  ArrowRight,
  Menu,
  X,
  User,
  MoreHorizontal,
  ArrowUp,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { NAV_ITEMS, TOP_PERFORMERS, RECENT_ACTIVITY, HOLDINGS, GOALS, TRANSACTIONS } from './constants';

// --- Gemini Setup ---
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

// --- Components ---

const Header = ({ onProfileClick }: { onProfileClick: () => void }) => (
  <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
    <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
      <div className="flex items-center gap-4">
        <button onClick={onProfileClick} className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 ring-2 ring-gray-50 flex items-center justify-center hover:opacity-80 transition-opacity">
          <img 
            alt="User Profile" 
            className="w-full h-full object-cover" 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
            referrerPolicy="no-referrer"
          />
        </button>
        <h1 className="text-xl font-black text-black tracking-tighter uppercase font-headline">Wealth Intelligence</h1>
      </div>
      <div className="flex items-center gap-6">
        <nav className="hidden md:flex gap-8">
          {NAV_ITEMS.slice(0, 3).map(item => (
            <a key={item.id} href="#" className="font-headline tracking-tight font-bold text-lg text-gray-500 hover:text-black transition-colors">
              {item.label}
            </a>
          ))}
        </nav>
        <button className="p-2 text-gray-900 hover:bg-gray-100 rounded-full transition-colors">
          <Bell size={24} />
        </button>
      </div>
    </div>
  </header>
);

const BottomNav = ({ activeTab, setActiveTab, darkMode }: { activeTab: string, setActiveTab: (tab: string) => void, darkMode: boolean }) => (
  <nav className={`fixed bottom-0 left-0 w-full flex justify-around items-end pb-6 px-4 backdrop-blur-xl shadow-[0px_-4px_20px_rgba(0,0,0,0.04)] z-50 rounded-t-3xl border-t transition-colors duration-300 ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-gray-100'}`}>
    {NAV_ITEMS.map((item) => {
      const Icon = item.icon;
      const isActive = activeTab === item.id;
      return (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`flex flex-col items-center justify-center w-12 h-12 transition-all duration-300 ${
            isActive 
              ? (darkMode ? 'bg-accent text-black' : 'bg-black text-white') + ' rounded-full mb-1 shadow-lg' 
              : (darkMode ? 'text-slate-500 hover:text-slate-300' : 'text-gray-400 hover:text-gray-600')
          }`}
        >
          <Icon size={24} />
          {!isActive && <span className="text-[10px] font-semibold uppercase tracking-wider mt-1">{item.label.split(' ')[0]}</span>}
        </button>
      );
    })}
  </nav>
);

// --- Screens ---

const Dashboard = ({ liveHoldings }: { liveHoldings: any[] }) => {
  const totalNetWorth = liveHoldings.reduce((sum, h) => sum + h.value, 0) + 124500; // Base cash + holdings
  
  return (
    <div className="space-y-12">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8">
          <p className="font-sans text-gray-500 font-semibold tracking-widest uppercase text-xs mb-2">Institutional Private Banking</p>
          <h2 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tight text-black dark:text-white leading-none">
            Portfolio <span className="text-gray-400">Overview</span>
          </h2>
        </div>
        <div className="lg:col-span-4 bg-dark p-6 rounded-2xl shadow-xl border-l-4 border-accent">
          <div className="flex justify-between items-start mb-4">
            <Bot className="text-accent" size={32} />
            <span className="bg-accent text-black font-sans text-[10px] font-bold px-2 py-1 rounded">ACTIVE INTELLIGENCE</span>
          </div>
          <p className="text-gray-300 text-sm font-medium mb-4 italic">"Your tech sector exposure is 12% above benchmark. Recommend rebalancing into defensive utilities."</p>
          <button className="w-full py-3 bg-accent text-black font-bold rounded-full text-sm active:scale-[0.98] transition-transform hover:opacity-90">
            Speak with AI Advisor
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="md:col-span-2 lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800 relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-gray-500 font-sans text-sm uppercase tracking-wide font-semibold mb-1">Total Net Worth</p>
                <h3 className="font-headline text-5xl font-extrabold text-black dark:text-white tracking-tighter">
                  ${totalNetWorth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h3>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center text-green-700 bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full font-bold text-sm">
                  <TrendingUp size={16} className="mr-1" /> +14.2%
                </span>
                <p className="text-[10px] text-gray-400 mt-1">vs. Last Quarter</p>
              </div>
            </div>
            <div className="h-64 flex items-end gap-2">
              {[40, 55, 45, 70, 85, 100].map((h, i) => (
                <div 
                  key={i} 
                  className={`flex-1 rounded-t-xl transition-all duration-500 ${i === 5 ? 'bg-black dark:bg-accent shadow-lg' : 'bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700'}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-4 font-sans text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map(m => <span key={m}>{m}</span>)}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800">
            <h4 className="font-headline text-lg font-bold mb-6 flex justify-between items-center dark:text-white">
              Top Performers
              <MoreHorizontal size={16} className="text-gray-400" />
            </h4>
            <div className="space-y-6">
              {TOP_PERFORMERS.map(item => (
                <div key={item.id} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 ${item.color} rounded-full flex items-center justify-center text-black font-bold text-xs`}>{item.id}</div>
                    <div>
                      <p className="font-bold text-sm dark:text-white">{item.name}</p>
                      <p className="text-[10px] text-gray-400 font-medium">{item.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm text-green-600">{item.change}</p>
                    <p className="text-[10px] text-gray-400">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-black text-white p-6 rounded-3xl shadow-xl">
            <p className="font-sans text-[10px] font-bold uppercase tracking-tighter opacity-70 mb-2">Market Insight</p>
            <p className="font-medium text-sm leading-relaxed">Global markets are showing a 70% correlation to recent energy shifts. Consider increasing liquidity in Portfolio C.</p>
          </div>
        </div>
      </div>

      <section className="bg-gray-50 dark:bg-slate-800/50 p-8 rounded-3xl">
        <div className="flex justify-between items-center mb-8">
          <h4 className="font-headline text-2xl font-extrabold tracking-tight dark:text-white">Recent Activity</h4>
          <button className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white transition-colors">View All Archive</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {RECENT_ACTIVITY.map(item => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-transparent hover:border-gray-200 dark:hover:border-slate-700 transition-all cursor-default shadow-sm">
                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-gray-50 dark:bg-slate-800 rounded-xl text-black dark:text-white">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">{item.time}</p>
                    <p className="font-bold text-sm mb-1 dark:text-white">{item.title}</p>
                    <p className="text-xs text-gray-500 mb-2">{item.subtitle}</p>
                    <p className={`font-headline font-bold ${item.type === 'income' ? 'text-green-600' : item.type === 'status' ? 'text-blue-600' : 'text-black dark:text-white'}`}>
                      {item.amount}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

const Portfolio = ({ liveHoldings }: { liveHoldings: any[] }) => (
  <div className="space-y-10 pb-12">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <h2 className="text-4xl font-headline font-black tracking-tighter">Portfolio Analysis</h2>
      <div className="flex gap-3">
        <button className="bg-black dark:bg-accent text-white dark:text-black px-6 py-3 rounded-xl font-bold text-xs tracking-widest uppercase active:scale-95 transition-transform">Export Report</button>
        <button className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 px-6 py-3 rounded-xl font-bold text-xs tracking-widest uppercase active:scale-95 transition-transform">Settings</button>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col items-center">
        <h3 className="font-headline text-xl font-bold mb-8 self-start">Asset Allocation</h3>
        <div className="relative w-64 h-64 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f3f4f6" strokeWidth="12" />
            <circle cx="50" cy="50" r="40" fill="transparent" stroke="#000" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="62.8" className="dark:stroke-accent" />
            <circle cx="50" cy="50" r="40" fill="transparent" stroke="#6ffbbe" strokeWidth="12" strokeDasharray="251.2" strokeDashoffset="188.4" className="dark:stroke-white" />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-headline font-black">72%</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Equity</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 mt-8 w-full">
          {[
            { label: 'Equity', value: '72%', color: 'bg-black dark:bg-accent' },
            { label: 'Fixed Income', value: '18%', color: 'bg-accent dark:bg-white' },
            { label: 'Cash', value: '6%', color: 'bg-gray-200 dark:bg-slate-700' },
            { label: 'Commodities', value: '4%', color: 'bg-gray-100 dark:bg-slate-800' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${item.color}`} />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase">{item.label}</span>
                <span className="text-sm font-bold">{item.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2 space-y-8">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-gray-100 dark:border-slate-800">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-headline text-xl font-bold">Individual Holdings</h3>
            <div className="flex gap-4 text-xs font-bold text-gray-400">
              <button className="text-black dark:text-white border-b-2 border-black dark:border-accent pb-1">All Assets</button>
              <button className="hover:text-black dark:hover:text-white transition-colors">Equities</button>
              <button className="hover:text-black dark:hover:text-white transition-colors">Crypto</button>
            </div>
          </div>
          <div className="space-y-4">
            {liveHoldings.map((item, i) => (
              <motion.div 
                key={item.ticker}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-2xl transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-slate-800 flex items-center justify-center font-headline font-black text-xs group-hover:bg-white dark:group-hover:bg-slate-700 transition-colors">{item.ticker}</div>
                  <div>
                    <p className="text-sm font-bold">{item.name}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">{item.shares} Shares</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">${item.value.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
                  <p className={`text-[10px] font-bold ${item.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{item.change}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Advisor = ({ onRebalance, isRebalancing }: { onRebalance: () => void, isRebalancing: boolean }) => {
  const [view, setView] = useState<'suggestions' | 'chat'>('suggestions');
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: "Good morning. I've finished reviewing your portfolio activity from last week. You've successfully lowered your non-essential spending by 12%. \n\nWould you like to discuss how to allocate those savings, or shall we look at your current stock performance?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;

    const userMessage = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...chatHistory, { role: 'user', text: userMessage }].map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: "You are Wealth AI, an institutional private banking advisor. You provide professional, concise, and data-driven financial insights. Your tone is elite, helpful, and secure.",
        }
      });

      const aiText = response.text || "I'm sorry, I encountered an error analyzing your request.";
      setChatHistory(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setChatHistory(prev => [...prev, { role: 'model', text: "I'm having trouble connecting to my intelligence core. Please try again in a moment." }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (view === 'chat') {
    return (
      <div className="max-w-3xl mx-auto space-y-8 pb-40">
        <button onClick={() => setView('suggestions')} className="flex items-center gap-2 text-gray-500 hover:text-black dark:hover:text-white transition-colors font-bold text-sm mb-4">
          <ArrowRight size={16} className="rotate-180" /> Back to Suggestions
        </button>
        
        <div className="flex flex-col gap-8">
          {chatHistory.map((msg, idx) => (
            <div key={idx} className={`flex flex-col gap-4 ${msg.role === 'user' ? 'items-end self-end max-w-[85%]' : 'items-start max-w-[90%]'}`}>
              {msg.role === 'model' && (
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 bg-black dark:bg-accent rounded flex items-center justify-center">
                    <Bot className="text-white dark:text-black" size={14} />
                  </div>
                  <span className="font-headline font-bold text-[11px] tracking-widest uppercase text-gray-500">Wealth AI</span>
                </div>
              )}
              <div className={`p-6 rounded-3xl shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-black text-white rounded-tr-none' 
                  : 'bg-white dark:bg-slate-900 dark:text-white rounded-tl-none border-l-4 border-black dark:border-accent'
              }`}>
                <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              </div>
              {msg.role === 'user' && <span className="text-[10px] font-semibold text-gray-400 tracking-wider">DELIVERED</span>}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 px-2 opacity-40">
              <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          )}
        </div>

        <div className="fixed bottom-32 left-0 w-full px-4 pointer-events-none">
          <div className="max-w-3xl mx-auto space-y-4 pointer-events-auto">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {['Analyze my spending', 'Investment ideas', 'Tax optimization', 'Market news'].map(chip => (
                <button 
                  key={chip} 
                  onClick={() => setChatInput(chip)}
                  className="whitespace-nowrap px-5 py-2.5 bg-white dark:bg-slate-900 dark:text-white text-black font-semibold text-xs rounded-full shadow-sm border border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors active:scale-95"
                >
                  {chip}
                </button>
              ))}
            </div>
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-[32px] p-2 shadow-xl flex items-center gap-2 border border-gray-100 dark:border-slate-800">
              <button className="w-12 h-12 flex items-center justify-center text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-full transition-colors">
                <Plus size={24} />
              </button>
              <input 
                className="flex-1 bg-transparent border-none focus:ring-0 placeholder:text-gray-300 font-medium text-sm text-black dark:text-white" 
                placeholder="Ask anything about your wealth..." 
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button 
                onClick={handleSendMessage}
                disabled={isTyping}
                className="w-12 h-12 bg-black dark:bg-accent text-white dark:text-black flex items-center justify-center rounded-full active:scale-90 transition-transform disabled:opacity-50"
              >
                <ArrowUp size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-12">
      <section>
        <h1 className="font-headline font-extrabold text-4xl md:text-5xl tracking-tight text-black dark:text-white mb-4">AI Suggestions</h1>
        <p className="text-gray-500 text-lg leading-relaxed max-w-2xl">
          Your Digital Private Banker has analyzed your portfolio. Based on current market volatility and your cash flow, we have identified 3 proactive adjustments.
        </p>
      </section>

      <div className="bg-gray-50 dark:bg-slate-800/50 px-6 py-4 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-black dark:bg-accent flex items-center justify-center">
            <Bot className="text-white dark:text-black" size={24} />
          </div>
          <div>
            <p className="text-xs font-sans uppercase tracking-widest text-gray-500">Intelligence Score</p>
            <p className="text-2xl font-headline font-bold text-green-600">98.4%</p>
          </div>
        </div>
        <button onClick={() => setView('chat')} className="bg-black dark:bg-accent text-white dark:text-black px-6 py-2 rounded-full font-bold text-sm hover:opacity-90 active:scale-95 transition-all">
          Chat with AI
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-8 flex flex-col justify-between border border-gray-100 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-12">
            <div className="space-y-1">
              <span className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 text-[10px] font-bold uppercase tracking-widest rounded-full">Potential Savings Found</span>
              <h2 className="text-3xl font-headline font-bold tracking-tight mt-4 dark:text-white">Optimization: Subscription Leakage</h2>
            </div>
            <div className="w-14 h-14 bg-gray-50 dark:bg-slate-800 rounded-full flex items-center justify-center">
              <PiggyBank className="text-green-600" size={32} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-gray-500 leading-relaxed">
                We've identified $420 in annual recurring costs for services you haven't accessed in 90 days. Redirecting this to your "Growth ETF" would yield an estimated <span className="text-green-600 font-bold">$4,200 over 5 years</span>.
              </p>
              <div className="flex items-center gap-6">
                <div>
                  <p className="text-3xl font-headline font-extrabold text-black dark:text-white">$420</p>
                  <p className="text-[10px] font-sans text-gray-400 uppercase tracking-wider">Annual Waste</p>
                </div>
                <div className="h-10 w-px bg-gray-100 dark:bg-slate-800"></div>
                <div>
                  <p className="text-3xl font-headline font-extrabold text-green-600">+12.4%</p>
                  <p className="text-[10px] font-sans text-gray-400 uppercase tracking-wider">Projected Alpha</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-4 border border-gray-100 dark:border-slate-700">
              <div className="h-32 w-full flex items-end gap-2">
                <div className="bg-gray-200 dark:bg-slate-700 w-full rounded-t-sm" style={{ height: '40%' }}></div>
                <div className="bg-gray-200 dark:bg-slate-700 w-full rounded-t-sm" style={{ height: '35%' }}></div>
                <div className="bg-gray-200 dark:bg-slate-700 w-full rounded-t-sm" style={{ height: '55%' }}></div>
                <div className="bg-accent w-full rounded-t-sm shadow-lg" style={{ height: '90%' }}></div>
              </div>
              <p className="text-center text-[10px] text-gray-400 mt-4 font-sans uppercase tracking-widest">Optimized Portfolio Projection</p>
            </div>
          </div>
          <div className="mt-12 flex justify-end">
            <button 
              onClick={onRebalance}
              disabled={isRebalancing}
              className="bg-black dark:bg-accent text-white dark:text-black px-8 py-4 rounded-full font-headline font-bold text-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isRebalancing ? 'Rebalancing...' : 'Apply Recommendation'} <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="md:col-span-4 bg-white dark:bg-slate-900 rounded-3xl p-8 flex flex-col justify-between border-t-4 border-red-500 shadow-sm border-x border-b border-gray-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle className="text-red-500" size={20} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-red-500">Budget Alert</span>
            </div>
            <h3 className="text-2xl font-headline font-bold tracking-tight mb-4 dark:text-white">Dining Cap Reached</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              You are at 94% of your monthly dining budget with 12 days remaining. AI predicts a $180 overrun if current behavior persists.
            </p>
            <div className="space-y-2 mb-8">
              <div className="flex justify-between text-xs font-sans uppercase tracking-wider">
                <span className="text-gray-400">Used: $752</span>
                <span className="text-gray-400">Limit: $800</span>
              </div>
              <div className="h-2 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
          </div>
          <button className="w-full bg-gray-100 dark:bg-slate-800 text-black dark:text-white py-4 rounded-2xl font-headline font-bold text-sm hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors active:scale-[0.98]">
            Adjust Limit
          </button>
        </div>
      </div>
    </div>
  );
};

const HistoryScreen = () => (
  <div className="max-w-2xl mx-auto space-y-8">
    <header className="mb-8">
      <h1 className="text-4xl font-extrabold tracking-tight text-black mb-2">Transactions</h1>
      <p className="text-gray-500 text-sm font-medium">Manage your financial flow with institutional precision.</p>
    </header>

    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-6">
      {['All Activity', 'Dining', 'Rent', 'Subscriptions', 'Investments'].map((cat, i) => (
        <button key={cat} className={`px-5 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${i === 0 ? 'bg-dark text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
          {cat}
        </button>
      ))}
    </div>

    <div className="space-y-8">
      {['Today', 'Yesterday'].map(day => (
        <div key={day} className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">{day}</h2>
          {TRANSACTIONS.filter(t => t.date === day).map(t => {
            const Icon = t.icon;
            return (
              <div key={t.id} className="group relative overflow-hidden bg-white rounded-2xl p-4 flex items-center justify-between transition-all hover:bg-gray-50 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-black">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-black font-bold">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.category} • {t.time}</p>
                  </div>
                </div>
                <p className={`font-black text-lg ${t.amount.startsWith('+') ? 'text-green-600' : 'text-black'}`}>{t.amount}</p>
              </div>
            );
          })}
        </div>
      ))}
    </div>

    <div className="mt-12 p-8 bg-gray-50 rounded-[40px] border border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
      <History size={40} className="text-gray-300 mb-2" />
      <p className="text-gray-400 text-xs font-medium">End of recent history. Pull to load older records.</p>
    </div>

    <button className="fixed bottom-32 right-6 w-14 h-14 rounded-full bg-black text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all z-50">
      <Plus size={32} />
    </button>
  </div>
);

const Goals = () => (
  <div className="max-w-4xl mx-auto space-y-12">
    <section>
      <div className="flex items-end justify-between mb-4">
        <div>
          <span className="font-sans text-sm uppercase tracking-widest text-gray-500 font-semibold">Total Progress</span>
          <h2 className="font-headline text-4xl font-extrabold tracking-tighter mt-1 text-black">64.2%</h2>
        </div>
        <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-semibold shadow-lg active:scale-95 transition-all">
          <Plus size={20} />
          <span>Add New Goal</span>
        </button>
      </div>
      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-black w-[64.2%] rounded-full"></div>
      </div>
      <p className="mt-4 text-gray-500 text-sm font-medium">You are $142,500 away from your collective milestones. Excellent momentum this month.</p>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {GOALS.map(goal => {
        const Icon = goal.icon;
        return (
          <div key={goal.id} className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex flex-col justify-between min-h-[320px]">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-gray-100 text-black rounded-2xl flex items-center justify-center">
                  <Icon size={24} />
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${goal.progress > 80 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                  {goal.status}
                </span>
              </div>
              <h3 className="font-headline text-2xl font-bold tracking-tight text-black">{goal.title}</h3>
              <p className="text-gray-500 text-sm mt-1">Projected completion: {goal.completion}</p>
            </div>
            <div className="mt-8">
              <div className="flex justify-between items-end mb-3">
                <span className="font-sans text-sm font-semibold text-gray-400">Progress</span>
                <div className="text-right">
                  <span className="text-xl font-bold text-black">{goal.current}</span>
                  <span className="text-xs text-gray-400 font-medium"> / {goal.target}</span>
                </div>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${goal.progress > 80 ? 'bg-accent' : 'bg-black'}`} style={{ width: `${goal.progress}%` }}></div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="md:col-span-2 bg-gray-50 p-8 rounded-[40px] flex flex-col md:flex-row items-center gap-8 border border-white">
        <div className="flex-shrink-0 relative">
          <div className="w-32 h-32 rounded-full border-8 border-gray-200 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-8 border-black" style={{ clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 50% 0%)' }}></div>
            <span className="font-headline text-2xl font-bold">90%</span>
          </div>
        </div>
        <div className="flex-grow text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-headline text-2xl font-bold tracking-tight text-black">Emergency Savings</h3>
              <p className="text-gray-500 text-sm mt-1">Target: 6 months of expenses ($30,000)</p>
            </div>
            <div className="bg-white px-6 py-3 rounded-full flex items-center justify-center gap-4 shadow-sm">
              <div className="text-center">
                <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-widest">Current</span>
                <span className="text-lg font-bold">$27,000</span>
              </div>
              <div className="w-px h-8 bg-gray-100"></div>
              <div className="text-center">
                <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-widest">To Go</span>
                <span className="text-lg font-bold text-black">$3,000</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black text-white p-8 rounded-[40px] flex flex-col justify-center items-center text-center shadow-xl">
        <Zap className="text-accent mb-4" size={40} />
        <h4 className="font-headline text-xl font-bold mb-2">AI Optimization Available</h4>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">Based on your spending habits, you can reach your 'Home Down Payment' goal 2 months earlier by adjusting your dining budget.</p>
        <button className="bg-white text-black px-8 py-3 rounded-full font-bold text-sm tracking-tight active:scale-95 transition-all">Optimize Strategy</button>
      </div>
    </div>
  </div>
);

const Login = ({ onLogin }: { onLogin: () => void }) => (
  <div className="fixed inset-0 bg-dark z-[100] flex flex-col items-center justify-center p-6 overflow-hidden">
    <div className="absolute inset-0 z-0 opacity-20 overflow-hidden pointer-events-none">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px]"></div>
    </div>
    
    <main className="w-full max-w-[420px] z-10 space-y-12">
      <header className="text-center space-y-6">
        <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-white/5 border border-white/10">
          <Lock className="text-accent" size={32} />
        </div>
        <div className="space-y-1">
          <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-white">Wealth Intelligence</h1>
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-gray-500 font-medium">Secure Login</p>
        </div>
      </header>

      <section className="space-y-8">
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <div className="space-y-2">
            <label className="font-sans text-[11px] font-semibold uppercase tracking-widest text-gray-500 ml-1">Account Identifier</label>
            <div className="relative group">
              <input 
                className="w-full bg-white/5 border-none ring-1 ring-white/10 rounded-xl py-4 px-5 text-white placeholder:text-gray-600 focus:ring-accent/40 focus:bg-white/10 transition-all outline-none" 
                placeholder="name@firm.com" 
                type="email"
              />
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="font-sans text-[11px] font-semibold uppercase tracking-widest text-gray-500">Security Key</label>
              <a className="font-sans text-[10px] uppercase tracking-wider text-accent hover:opacity-80 transition-opacity" href="#">Forgot Access?</a>
            </div>
            <div className="relative group">
              <input 
                className="w-full bg-white/5 border-none ring-1 ring-white/10 rounded-xl py-4 px-5 text-white placeholder:text-gray-600 focus:ring-accent/40 focus:bg-white/10 transition-all outline-none" 
                placeholder="••••••••" 
                type="password"
              />
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
            </div>
          </div>
          <button 
            type="submit"
            className="w-full bg-white text-black font-headline font-bold py-4 rounded-2xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
          >
            <span>Authenticate Account</span>
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest">
            <span className="bg-dark px-4 text-gray-500 font-semibold">Or biometric bypass</span>
          </div>
        </div>

        <div className="flex justify-center">
          <button onClick={onLogin} className="group flex flex-col items-center space-y-3 transition-all duration-300">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center ring-1 ring-white/10 group-hover:ring-accent/50 group-active:scale-90 transition-all duration-300">
              <Smartphone className="text-accent" size={32} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 group-hover:text-white transition-colors">Sign in with FaceID</span>
          </button>
        </div>
      </section>

      <footer className="pt-8 text-center space-y-4">
        <p className="text-xs text-gray-500">
          New to the platform? <a className="text-accent font-bold hover:underline underline-offset-4" href="#">Inquire for Private Access</a>
        </p>
        <div className="flex justify-center space-x-6 text-[10px] font-semibold uppercase tracking-widest text-gray-600">
          <a className="hover:text-white transition-colors" href="#">Privacy Charter</a>
          <a className="hover:text-white transition-colors" href="#">Contact Advisor</a>
        </div>
      </footer>
    </main>
    
    <div className="fixed bottom-8 flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
      <ShieldCheck className="text-accent" size={14} />
      <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Military-Grade Encryption Active</span>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [profileImage, setProfileImage] = useState('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showMessagesModal, setShowMessagesModal] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, title: 'Security Alert', body: 'New login detected from Safari on macOS.', time: '2m ago', type: 'alert', read: false },
    { id: 2, title: 'OTP Code', body: 'Your verification code is 882-194. Valid for 5 minutes.', time: '5m ago', type: 'otp', read: false },
    { id: 3, title: 'Portfolio Update', body: 'Your weekly summary is now available for review.', time: '1h ago', type: 'info', read: true },
  ]);

  const unreadCount = messages.filter(m => !m.read).length;

  const markAllRead = () => {
    setMessages(messages.map(m => ({ ...m, read: true })));
  };

  const [rebalancing, setRebalancing] = useState(false);
  const [liveHoldings, setLiveHoldings] = useState(HOLDINGS);

  // --- Live Data Simulation ---
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveHoldings(prev => prev.map(h => ({
        ...h,
        value: h.value + (Math.random() - 0.5) * 100,
        change: (Math.random() > 0.5 ? '+' : '-') + (Math.random() * 2).toFixed(1) + '%'
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleRebalance = () => {
    setRebalancing(true);
    setTimeout(() => {
      setRebalancing(false);
      setMessages(prev => [
        { id: Date.now(), title: 'Portfolio Rebalanced', body: 'Your assets have been successfully re-allocated to your target risk profile.', time: 'Just now', type: 'info', read: false },
        ...prev
      ]);
    }, 2000);
  };

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-slate-950 text-white' : 'bg-surface text-primary'} pb-32`}>
      <header className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b transition-colors duration-300 ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-gray-100'}`}>
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowProfileModal(true)} 
              className={`w-10 h-10 rounded-full overflow-hidden ring-2 flex items-center justify-center hover:opacity-80 transition-opacity relative group ${darkMode ? 'bg-slate-800 ring-slate-700' : 'bg-gray-100 ring-gray-50'}`}
            >
              <img 
                alt="User Profile" 
                className="w-full h-full object-cover" 
                src={profileImage}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <User size={16} className="text-white" />
              </div>
            </button>
            <h1 className={`text-xl font-black tracking-tighter uppercase font-headline ${darkMode ? 'text-white' : 'text-black'}`}>Wealth Intelligence</h1>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <nav className="hidden md:flex gap-8">
              {NAV_ITEMS.slice(0, 3).map(item => (
                <button 
                  key={item.id} 
                  onClick={() => setActiveTab(item.id)}
                  className={`font-headline tracking-tight font-bold text-lg transition-colors ${activeTab === item.id ? (darkMode ? 'text-accent' : 'text-black') : 'text-gray-400 hover:text-black dark:hover:text-white'}`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-full transition-colors ${darkMode ? 'text-accent hover:bg-slate-800' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                {darkMode ? <Zap size={20} /> : <Lock size={20} />}
              </button>
              <button 
                onClick={() => setShowMessagesModal(true)}
                className={`p-2 rounded-full transition-colors relative ${darkMode ? 'text-white hover:bg-slate-800' : 'text-gray-900 hover:bg-gray-100'}`}
              >
                <Bell size={24} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="pt-28 px-6 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {activeTab === 'dashboard' && <Dashboard liveHoldings={liveHoldings} />}
            {activeTab === 'portfolio' && <Portfolio liveHoldings={liveHoldings} />}
            {activeTab === 'advisor' && <Advisor onRebalance={handleRebalance} isRebalancing={rebalancing} />}
            {activeTab === 'history' && <HistoryScreen />}
            {activeTab === 'goals' && <Goals />}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} darkMode={darkMode} />

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfileModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProfileModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`relative w-full max-w-md rounded-[32px] p-8 shadow-2xl overflow-hidden transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-black'}`}
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-headline text-2xl font-bold">Profile Settings</h3>
                <button onClick={() => setShowProfileModal(false)} className={`p-2 rounded-full transition-colors ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}>
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col items-center gap-6">
                <div className="relative group">
                  <div className={`w-32 h-32 rounded-full overflow-hidden ring-4 shadow-lg ${darkMode ? 'ring-slate-800' : 'ring-gray-50'}`}>
                    <img src={profileImage} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <label className={`absolute bottom-0 right-0 p-2 rounded-full cursor-pointer shadow-lg hover:scale-110 transition-transform ${darkMode ? 'bg-accent text-black' : 'bg-black text-white'}`}>
                    <Plus size={20} />
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = URL.createObjectURL(file);
                          setProfileImage(url);
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="w-full space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Display Name</label>
                    <input className={`w-full border-none rounded-2xl py-4 px-5 font-medium focus:ring-2 outline-none transition-colors ${darkMode ? 'bg-slate-800 text-white focus:ring-accent/20' : 'bg-gray-50 text-black focus:ring-black/5'}`} defaultValue="Alexander Wealth" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Profile Image URL</label>
                    <input 
                      className={`w-full border-none rounded-2xl py-4 px-5 font-medium focus:ring-2 outline-none transition-colors ${darkMode ? 'bg-slate-800 text-white focus:ring-accent/20' : 'bg-gray-50 text-black focus:ring-black/5'}`} 
                      placeholder="Paste image URL here..."
                      value={profileImage}
                      onChange={(e) => setProfileImage(e.target.value)}
                    />
                  </div>
                </div>

                <div className="w-full grid grid-cols-2 gap-4 pt-4">
                  <button onClick={() => setIsLoggedIn(false)} className="py-4 rounded-2xl font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">Sign Out</button>
                  <button onClick={() => setShowProfileModal(false)} className={`py-4 rounded-2xl font-bold hover:opacity-90 transition-all ${darkMode ? 'bg-accent text-black' : 'bg-black text-white'}`}>Save Changes</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Messages Modal */}
      <AnimatePresence>
        {showMessagesModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMessagesModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className={`relative w-full max-w-md h-[80vh] rounded-[32px] shadow-2xl flex flex-col overflow-hidden transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-black'}`}
            >
              <div className={`p-8 border-b flex justify-between items-center sticky top-0 z-10 transition-colors duration-300 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
                <div>
                  <h3 className="font-headline text-2xl font-bold">Messages</h3>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">{unreadCount} New Notifications</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={markAllRead} className={`p-2 transition-colors ${darkMode ? 'text-slate-500 hover:text-accent' : 'text-gray-400 hover:text-black'}`} title="Mark all as read">
                    <ShieldCheck size={24} />
                  </button>
                  <button onClick={() => setShowMessagesModal(false)} className={`p-2 rounded-full transition-colors ${darkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}>
                    <X size={24} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
                {messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`p-5 rounded-3xl border transition-all ${
                      msg.read 
                        ? (darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100') 
                        : (darkMode ? 'bg-slate-800 border-accent/20 shadow-lg' : 'bg-gray-50 border-black/5 shadow-sm')
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        {msg.type === 'otp' ? <Lock size={14} className="text-accent" /> : <Bell size={14} className="text-gray-400" />}
                        <span className="font-bold text-sm">{msg.title}</span>
                      </div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase">{msg.time}</span>
                    </div>
                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>{msg.body}</p>
                    {msg.type === 'otp' && (
                      <button 
                        onClick={() => {
                          const code = msg.body.match(/\d+-\d+/)?.[0];
                          if (code) {
                            navigator.clipboard.writeText(code.replace('-', ''));
                          }
                        }}
                        className={`mt-4 w-full py-2 rounded-xl text-xs font-bold hover:opacity-90 active:scale-95 transition-all ${darkMode ? 'bg-accent text-black' : 'bg-black text-white'}`}
                      >
                        Copy OTP Code
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className={`p-6 border-t transition-colors duration-300 ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-gray-50 border-gray-100'}`}>
                <button className={`w-full py-4 border rounded-2xl text-xs font-bold uppercase tracking-widest transition-colors ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-500 hover:text-white' : 'bg-white border-gray-200 text-gray-500 hover:text-black'}`}>
                  Clear All History
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
