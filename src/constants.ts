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
  ArrowRight
} from 'lucide-react';

export const COLORS = {
  primary: '#000000',
  surface: '#f7f9fb',
  accent: '#6ffbbe',
  dark: '#131b2e',
  textSecondary: '#45464d',
  error: '#ba1a1a',
  success: '#009668',
};

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'portfolio', label: 'Portfolio', icon: PieChart },
  { id: 'advisor', label: 'AI Advisor', icon: Bot },
  { id: 'history', label: 'History', icon: History },
  { id: 'goals', label: 'Goals', icon: Target },
];

export const TOP_PERFORMERS = [
  { id: 'NV', name: 'NVIDIA Corp', type: 'Equities • Tech', change: '+8.21%', price: '$842.10', color: 'bg-blue-100' },
  { id: 'BT', name: 'Bitcoin (BTC)', type: 'Digital • Alt', change: '+5.42%', price: '$62,110', color: 'bg-orange-100' },
  { id: 'PL', name: 'Palantir', type: 'Equities • SaaS', change: '+3.88%', price: '$24.32', color: 'bg-purple-100' },
];

export const RECENT_ACTIVITY = [
  { id: 1, title: 'Dividend Received', subtitle: 'Apple Inc. (AAPL)', amount: '+$1,420.00', time: 'Yesterday, 14:20', icon: Home, type: 'income' },
  { id: 2, title: 'Buy Order Executed', subtitle: '12.5 Units VOO', amount: '-$5,800.00', time: 'Yesterday, 09:12', icon: History, type: 'expense' },
  { id: 3, title: 'AI Rebalancing', subtitle: 'Portfolio Optimized', amount: 'Completed', time: '2 Days Ago', icon: Zap, type: 'status' },
  { id: 4, title: 'Tax Report Ready', subtitle: 'Q1 Fiscal Summary', amount: 'Download', time: '3 Days Ago', icon: Mail, type: 'action' },
];

export const HOLDINGS = [
  { id: 'NV', name: 'NVIDIA Corporation', ticker: 'NVDA • Technology', amount: '$412,840.10', change: '24.2%', risk: 'High', riskColor: 'bg-red-100 text-red-800' },
  { id: 'AP', name: 'Apple Inc.', ticker: 'AAPL • Consumer Elect.', amount: '$308,122.50', change: '8.5%', risk: 'Medium', riskColor: 'bg-blue-100 text-blue-800' },
  { id: 'VG', name: 'Vanguard Total Bond', ticker: 'BND • ETF', amount: '$285,420.00', change: '1.2%', risk: 'Low', riskColor: 'bg-green-100 text-green-800' },
  { id: 'TS', name: 'Tesla Motors', ticker: 'TSLA • Automotive', amount: '$192,450.12', change: '-4.2%', risk: 'High', riskColor: 'bg-red-100 text-red-800' },
  { id: 'RE', name: 'Real Estate Fund', ticker: 'REIT • Property', amount: '$85,259.70', change: '6.8%', risk: 'Medium', riskColor: 'bg-blue-100 text-blue-800' },
];

export const GOALS = [
  { id: 1, title: 'Retirement Fund', completion: 'Oct 2045', current: '$412,000', target: '$1.2M', progress: 34, icon: PiggyBank, status: 'On Track' },
  { id: 2, title: 'Home Down Payment', completion: 'June 2024', current: '$65,600', target: '$80,000', progress: 82, icon: Home, status: '82% Reached' },
];

export const TRANSACTIONS = [
  { id: 1, name: "L'Artisan Bistro", category: 'Dining', time: '12:45 PM', amount: '-$84.20', date: 'Today', icon: Zap },
  { id: 2, name: 'Cloud Analytics Pro', category: 'Subscriptions', time: '09:00 AM', amount: '-$29.00', date: 'Today', icon: History },
  { id: 3, name: 'Manhattan Residencies', category: 'Rent', time: 'Oct 24', amount: '-$3,450.00', date: 'Yesterday', icon: Home },
  { id: 4, name: 'Global ETF Dividend', category: 'Investments', time: 'Oct 24', amount: '+$142.18', date: 'Yesterday', icon: TrendingUp },
];
