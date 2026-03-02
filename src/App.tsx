import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Zap, 
  Headphones, 
  TrendingUp, 
  Globe, 
  ChevronRight, 
  Calculator,
  ArrowUpRight,
  Menu,
  X,
  Eye,
  EyeOff,
  Lock,
  Mail,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Users,
  Clock,
  Settings,
  MessageCircle,
  Home,
  Wallet,
  History,
  User,
  LogOut,
  Bell,
  Copy,
  ExternalLink,
  CreditCard,
  ArrowDownLeft,
  PieChart
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip as RechartsTooltip,
  CartesianGrid
} from 'recharts';

const chartData = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 500 },
  { name: 'Sat', value: 900 },
  { name: 'Sun', value: 1100 },
];

const PLANS = [
  { name: 'BASIC', daily: '1.5%', min: 'RS. 5,000', max: 'RS. 10,000', duration: '1 MONTH', color: 'from-emerald-500 to-teal-500', icon: Zap },
  { name: 'BASIC PRO', daily: '2.5%', min: 'RS. 11,000', max: 'RS. 20,000', duration: '2 MONTHS', color: 'from-blue-500 to-indigo-500', icon: TrendingUp },
  { name: 'SUPREME BASIC', daily: '3.5%', min: 'RS. 25,000', max: 'RS. 50,000', duration: '4 MONTHS', color: 'from-purple-500 to-pink-500', icon: Shield },
  { name: 'SUPREME EDGE', daily: '5%', min: 'RS. 55,000', max: 'RS. 100,000', duration: '6 MONTHS', color: 'from-orange-500 to-red-500', icon: Zap },
  { name: 'SUPREME PRO', daily: '7.5%', min: 'RS. 110,000', max: 'RS. 500,000', duration: '12 MONTHS', color: 'from-amber-500 to-yellow-500', icon: TrendingUp },
  { name: 'SUPREME Pro Max', daily: '10%', min: 'RS. 550,000', max: 'RS. 2,000,000', duration: '15 MONTHS', color: 'from-red-500 to-rose-500', icon: Shield },
];
import { translations, Language } from './translations';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [authStatus, setAuthStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [loggedInUser, setLoggedInUser] = useState<{ role: 'admin' | 'user' } | null>(null);
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [calcAmount, setCalcAmount] = useState<number>(1000);
  const [calcResult, setCalcResult] = useState<number>(0);

  const t = translations[lang];
  const isRtl = lang === 'ur' || lang === 'ar';

  const AdminDashboard = () => (
    <div className="pt-24 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Shield className="text-black w-6 h-6" />
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tighter font-display uppercase">
                Admin Control
              </h1>
            </div>
            <p className="text-zinc-500 font-medium">System Overview & Management</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 bg-emerald-500 text-black rounded-full text-[10px] sm:text-xs font-black uppercase tracking-widest">
              Master Admin
            </div>
            <button 
              onClick={handleLogout}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest hover:bg-red-500/20 hover:text-red-500 transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {[
            { label: 'Total Platform Users', value: '1,240', icon: Users, color: 'text-blue-500' },
            { label: 'Total Deposits', value: 'RS. 1,240,500', icon: ArrowUpRight, color: 'text-emerald-500' },
            { label: 'Pending Approvals', value: '12', icon: Clock, color: 'text-amber-500' },
            { label: 'System Health', value: '99.9%', icon: Zap, color: 'text-purple-500' },
          ].map((stat, i) => (
            <div key={i} className="p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-white/10 hover:border-white/20 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div className="text-zinc-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest">{stat.label}</div>
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <div className="text-2xl sm:text-3xl font-black font-display tracking-tight">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-white/10">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-black uppercase tracking-tight font-display">User Management</h3>
                <button className="text-xs font-bold text-emerald-500 hover:underline">View All Users</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest border-b border-white/5">
                      <th className="pb-4">User</th>
                      <th className="pb-4">Balance</th>
                      <th className="pb-4">Status</th>
                      <th className="pb-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      { name: 'John Doe', email: 'john@example.com', balance: 'RS. 12,400', status: 'Active' },
                      { name: 'Sarah Smith', email: 'sarah@example.com', balance: 'RS. 8,200', status: 'Active' },
                      { name: 'Mike Ross', email: 'mike@example.com', balance: 'RS. 0', status: 'Pending' },
                    ].map((user, i) => (
                      <tr key={i} className="border-b border-white/5 last:border-0">
                        <td className="py-4">
                          <div className="font-bold">{user.name}</div>
                          <div className="text-xs text-zinc-500">{user.email}</div>
                        </td>
                        <td className="py-4 font-bold">{user.balance}</td>
                        <td className="py-4">
                          <span className={cn("px-2 py-1 rounded-md text-[10px] font-bold uppercase", user.status === 'Active' ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500")}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                            <Settings className="w-4 h-4 text-zinc-500" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-white/10">
              <h3 className="text-xl font-black uppercase tracking-tight font-display mb-8">Pending Deposits</h3>
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-white/5 rounded-2xl border border-white/5 gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
                        <Clock className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <div className="font-bold">Deposit Request #829{i}</div>
                        <div className="text-xs text-zinc-500">User ID: GTC_928{i} • RS. 5,000.00</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button className="flex-1 sm:flex-none px-4 py-2 bg-emerald-500 text-black rounded-xl font-bold text-xs hover:bg-emerald-400 transition-all">Approve</button>
                      <button className="flex-1 sm:flex-none px-4 py-2 bg-white/5 border border-white/10 rounded-xl font-bold text-xs hover:bg-red-500/20 hover:text-red-500 transition-all">Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-white/10">
              <h3 className="text-xl font-black uppercase tracking-tight font-display mb-8">System Settings</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-zinc-400">Maintenance Mode</span>
                  <div className="w-10 h-5 bg-zinc-800 rounded-full relative cursor-pointer">
                    <div className="absolute left-1 top-1 w-3 h-3 bg-zinc-500 rounded-full" />
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-zinc-400">New Registrations</span>
                  <div className="w-10 h-5 bg-emerald-500/20 rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-3 h-3 bg-emerald-500 rounded-full" />
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-zinc-400">Auto-Withdraw</span>
                  <div className="w-10 h-5 bg-zinc-800 rounded-full relative cursor-pointer">
                    <div className="absolute left-1 top-1 w-3 h-3 bg-zinc-500 rounded-full" />
                  </div>
                </div>
                <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all text-sm mt-4">
                  Global Configuration
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-400 text-black shadow-xl shadow-emerald-500/20">
              <h3 className="text-xl font-black uppercase tracking-tight font-display mb-4">Support Tickets</h3>
              <div className="text-4xl font-black mb-2">08</div>
              <p className="text-black/60 text-sm font-medium mb-6">Active tickets requiring your immediate attention.</p>
              <button className="w-full py-3 bg-black text-white rounded-xl font-bold text-xs hover:bg-zinc-900 transition-all">
                Open Support Center
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );

  const UserDashboard = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const referralLink = `https://gtc.com/ref/${email.split('@')[0]}`;

    return (
      <div className="min-h-screen bg-black flex flex-col text-zinc-100">
        {/* User Dashboard Navbar */}
        <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center gap-2.5 group cursor-pointer" onClick={() => setView('landing')}>
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <Shield className="text-black w-5 h-5" />
                </div>
                <div className="flex flex-col leading-none hidden sm:flex">
                  <span className="text-sm font-black tracking-tighter font-display">
                    GLOBAL TRUST
                  </span>
                  <span className="text-[10px] font-bold text-emerald-500 tracking-[0.2em] uppercase">
                    CASH
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button className="p-2 text-zinc-400 hover:text-white transition-colors relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-zinc-950" />
                </button>
                <div className="h-6 w-px bg-white/10 mx-1" />
                
                <button 
                  onClick={handleLogout}
                  className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-zinc-400 text-xs font-bold uppercase tracking-widest hover:bg-red-500/20 hover:text-red-500 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-grow pt-20 pb-24 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-8"
              >
                {/* Welcome Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                  <div>
                    <h1 className="text-2xl sm:text-4xl font-black tracking-tight font-display uppercase">
                      Welcome back, <span className="text-emerald-500">{email.split('@')[0]}</span>
                    </h1>
                    <p className="text-zinc-500 text-sm font-medium">Your portfolio is up <span className="text-emerald-500">+12.5%</span> this week</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-3">
                    <button 
                      onClick={() => setActiveTab('deposit')}
                      className="px-4 py-2 bg-emerald-500 text-black rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-emerald-400 transition-all flex items-center gap-2"
                    >
                      <Wallet className="w-4 h-4" />
                      Deposit
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-zinc-400 text-xs font-bold uppercase tracking-widest hover:bg-red-500/20 hover:text-red-500 transition-all flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: 'Total Balance', value: 'RS. 24,500.00', color: 'text-emerald-500', icon: Wallet, trend: '+5.2%' },
                    { label: 'Active Deposits', value: 'RS. 12,000.00', color: 'text-white', icon: Shield, trend: '0.0%' },
                    { label: 'Total Earnings', value: 'RS. 4,200.00', color: 'text-emerald-500', icon: TrendingUp, trend: '+12.4%' },
                    { label: 'Referral Bonus', value: 'RS. 850.00', color: 'text-white', icon: Users, trend: '+2.1%' },
                  ].map((stat, i) => (
                    <div key={i} className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-emerald-500/30 transition-all group relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <stat.icon className="w-16 h-16" />
                      </div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">{stat.label}</div>
                        <div className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">{stat.trend}</div>
                      </div>
                      <div className={cn("text-2xl font-bold font-display tracking-tight", stat.color)}>{stat.value}</div>
                    </div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Chart & Transactions */}
                  <div className="lg:col-span-2 space-y-8">
                    {/* Earnings Chart */}
                    <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/50 border border-white/5">
                      <div className="flex justify-between items-center mb-8">
                        <div>
                          <h3 className="text-lg font-bold">Earnings Analytics</h3>
                          <p className="text-xs text-zinc-500">Your profit growth over the last 7 days</p>
                        </div>
                        <div className="flex gap-2">
                          {['1D', '1W', '1M', 'ALL'].map(t => (
                            <button key={t} className={cn("px-3 py-1 rounded-lg text-[10px] font-bold transition-all", t === '1W' ? "bg-emerald-500 text-black" : "bg-white/5 text-zinc-500 hover:text-white")}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={chartData}>
                            <defs>
                              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                            <XAxis 
                              dataKey="name" 
                              stroke="#52525b" 
                              fontSize={10} 
                              tickLine={false} 
                              axisLine={false} 
                            />
                            <YAxis 
                              stroke="#52525b" 
                              fontSize={10} 
                              tickLine={false} 
                              axisLine={false} 
                              tickFormatter={(value) => `RS. ${value}`}
                            />
                            <RechartsTooltip 
                              contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '12px' }}
                              itemStyle={{ color: '#10b981' }}
                            />
                            <Area 
                              type="monotone" 
                              dataKey="value" 
                              stroke="#10b981" 
                              strokeWidth={3}
                              fillOpacity={1} 
                              fill="url(#colorValue)" 
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Recent Transactions */}
                    <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/50 border border-white/5">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold">Recent Activity</h3>
                        <button 
                          onClick={() => setActiveTab('history')}
                          className="text-xs text-emerald-500 font-bold hover:underline uppercase tracking-widest"
                        >
                          View History
                        </button>
                      </div>
                      <div className="space-y-3">
                        {[
                          { type: 'Deposit', amount: '+RS. 1,200.00', date: 'March 02, 2026', icon: Wallet, color: 'text-emerald-500' },
                          { type: 'Profit', amount: '+RS. 45.20', date: 'March 01, 2026', icon: TrendingUp, color: 'text-emerald-500' },
                          { type: 'Withdraw', amount: '-RS. 200.00', date: 'Feb 28, 2026', icon: ArrowDownLeft, color: 'text-red-500' },
                          { type: 'Referral', amount: '+RS. 50.00', date: 'Feb 27, 2026', icon: Users, color: 'text-emerald-500' },
                        ].map((tx, i) => (
                          <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                                <tx.icon className="w-5 h-5 text-zinc-400 group-hover:text-emerald-500" />
                              </div>
                              <div>
                                <div className="font-bold text-sm">{tx.type}</div>
                                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">{tx.date}</div>
                              </div>
                            </div>
                            <div className={cn("font-bold text-sm", tx.color)}>{tx.amount}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Sidebar Actions */}
                  <div className="space-y-6">
                    {/* Referral Card */}
                    <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/50 border border-white/5 relative overflow-hidden group">
                      <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all" />
                      <h3 className="text-lg font-bold mb-2">Refer & Earn</h3>
                      <p className="text-xs text-zinc-500 mb-6 leading-relaxed">Invite your friends and earn <span className="text-emerald-500 font-bold">10% commission</span> on their first deposit.</p>
                      
                      <div className="space-y-4">
                        <div className="relative">
                          <input 
                            readOnly 
                            value={referralLink}
                            className="w-full bg-black border border-white/10 rounded-xl py-3 pl-4 pr-12 text-xs text-zinc-400 focus:outline-none"
                          />
                          <button 
                            onClick={() => navigator.clipboard.writeText(referralLink)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-500 text-black rounded-lg hover:bg-emerald-400 transition-all"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                          <span>Total Referrals: <span className="text-white">12</span></span>
                          <span>Earned: <span className="text-emerald-500">RS. 850.00</span></span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions Grid */}
                    <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/50 border border-white/5">
                      <h3 className="text-lg font-bold mb-6">Operations</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { label: 'Deposit', icon: Wallet, color: 'bg-emerald-500 text-black', id: 'deposit' },
                          { label: 'Withdraw', icon: ArrowDownLeft, color: 'bg-white/5 text-white hover:bg-white/10', id: 'withdraw' },
                          { label: 'Plans', icon: PieChart, color: 'bg-white/5 text-white hover:bg-white/10', id: 'plans' },
                          { label: 'Support', icon: Headphones, color: 'bg-white/5 text-white hover:bg-white/10', id: 'support' },
                        ].map((action, i) => (
                          <button 
                            key={i} 
                            onClick={() => setActiveTab(action.id)}
                            className={cn("flex flex-col items-center justify-center gap-3 p-4 rounded-2xl transition-all font-bold text-xs", action.color)}
                          >
                            <action.icon className="w-5 h-5" />
                            {action.label}
                          </button>
                        ))}
                      </div>
                    </div>


                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'plans' && (
              <motion.div
                key="plans"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <h2 className="text-3xl font-black uppercase tracking-tight font-display mb-4">Investment Plans</h2>
                  <p className="text-zinc-500">Choose a plan that fits your goals and start earning passive income today.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {PLANS.map((plan, i) => (
                    <div key={i} className={cn(
                      "p-8 rounded-3xl border transition-all relative group bg-zinc-900/50 border-white/5 text-white"
                    )}>
                      <plan.icon className="w-12 h-12 mb-6 text-emerald-500" />
                      <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">{plan.name}</h3>
                      <div className="text-4xl font-black mb-6">{plan.daily} <span className="text-sm font-bold opacity-60">/ Daily</span></div>
                      <div className="space-y-4 mb-8">
                        <div className="flex justify-between text-sm font-bold">
                          <span className="opacity-60">Duration</span>
                          <span>{plan.duration}</span>
                        </div>
                        <div className="flex justify-between text-sm font-bold">
                          <span className="opacity-60">Min Deposit</span>
                          <span>{plan.min}</span>
                        </div>
                        <div className="flex justify-between text-sm font-bold">
                          <span className="opacity-60">Max Deposit</span>
                          <span>{plan.max}</span>
                        </div>
                      </div>
                      <button className="w-full py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all bg-emerald-500 text-black hover:bg-emerald-400">
                        Invest Now
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'deposit' && (
              <motion.div
                key="deposit"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-2xl mx-auto"
              >
                <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900/50 border border-white/5">
                  <h2 className="text-2xl font-black uppercase tracking-tight font-display mb-8">Deposit Funds</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Select Payment Method</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {['Bitcoin', 'Ethereum', 'USDT', 'Bank Transfer'].map((method) => (
                          <button key={method} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all text-center group">
                            <div className="text-xs font-bold group-hover:text-emerald-500 transition-colors">{method}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Amount (RS.)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">RS.</span>
                        <input 
                          type="number" 
                          placeholder="0.00"
                          className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 font-bold focus:border-emerald-500 outline-none transition-all"
                        />
                      </div>
                    </div>
                    <button className="w-full py-4 bg-emerald-500 text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20">
                      Proceed to Payment
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'withdraw' && (
              <motion.div
                key="withdraw"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-2xl mx-auto"
              >
                <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900/50 border border-white/5">
                  <h2 className="text-2xl font-black uppercase tracking-tight font-display mb-2">Withdraw</h2>
                  <p className="text-zinc-500 text-sm mb-8">Available Balance: <span className="text-emerald-500 font-bold">RS. 12,500.00</span></p>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Withdraw Method</label>
                      <select className="w-full bg-black border border-white/10 rounded-2xl py-4 px-4 font-bold focus:border-emerald-500 outline-none transition-all appearance-none">
                        <option>Bitcoin Wallet</option>
                        <option>Ethereum Wallet</option>
                        <option>USDT (TRC20)</option>
                        <option>Bank Account</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Amount to Withdraw</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">RS.</span>
                        <input 
                          type="number" 
                          placeholder="0.00"
                          className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 font-bold focus:border-emerald-500 outline-none transition-all"
                        />
                      </div>
                    </div>
                    <button className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-zinc-200 transition-all">
                      Confirm Withdraw
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-black uppercase tracking-tight font-display">Transaction History</h2>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-emerald-500 text-black rounded-xl text-[10px] font-bold uppercase tracking-widest">All</button>
                    <button className="px-4 py-2 bg-white/5 text-zinc-400 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:text-white transition-all">Deposits</button>
                    <button className="px-4 py-2 bg-white/5 text-zinc-400 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:text-white transition-all">Withdraw</button>
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    { type: 'Deposit', amount: '+RS. 1,200.00', date: 'March 02, 2026', status: 'Completed', icon: Wallet, color: 'text-emerald-500' },
                    { type: 'Profit', amount: '+RS. 45.20', date: 'March 01, 2026', status: 'Completed', icon: TrendingUp, color: 'text-emerald-500' },
                    { type: 'Withdraw', amount: '-RS. 200.00', date: 'Feb 28, 2026', status: 'Pending', icon: ArrowDownLeft, color: 'text-amber-500' },
                    { type: 'Referral', amount: '+RS. 50.00', date: 'Feb 27, 2026', status: 'Completed', icon: Users, color: 'text-emerald-500' },
                    { type: 'Deposit', amount: '+RS. 500.00', date: 'Feb 25, 2026', status: 'Completed', icon: Wallet, color: 'text-emerald-500' },
                  ].map((tx, i) => (
                    <div key={i} className="flex justify-between items-center p-6 bg-zinc-900/50 rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                          <tx.icon className="w-6 h-6 text-zinc-400 group-hover:text-emerald-500" />
                        </div>
                        <div>
                          <div className="font-bold text-base">{tx.type}</div>
                          <div className="text-[10px] text-zinc-500 uppercase tracking-widest">{tx.date}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={cn("font-bold text-lg mb-1", tx.color)}>{tx.amount}</div>
                        <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">{tx.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-4xl mx-auto"
              >
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-1 space-y-6">
                    <div className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 text-center">
                      <div className="w-24 h-24 rounded-full bg-emerald-500/20 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-500 font-black text-3xl mx-auto mb-4">
                        {email[0].toUpperCase()}
                      </div>
                      <h3 className="text-xl font-bold mb-1">{email.split('@')[0]}</h3>
                      <p className="text-xs text-zinc-500 mb-6">Member since Feb 2026</p>
                      <button className="w-full py-3 bg-emerald-500 text-black rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-emerald-400 transition-all">Edit Avatar</button>
                    </div>
                    <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5">
                      <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Account Status</h4>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Verification</span>
                          <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase tracking-widest">Verified</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">2FA Security</span>
                          <span className="text-[10px] font-bold text-red-500 bg-red-500/10 px-2 py-0.5 rounded-full uppercase tracking-widest">Disabled</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <div className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5">
                      <h3 className="text-xl font-black uppercase tracking-tight font-display mb-8">Profile Settings</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Full Name</label>
                          <input type="text" defaultValue="John Doe" className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 font-bold focus:border-emerald-500 outline-none transition-all" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Email Address</label>
                          <input type="email" defaultValue={email} readOnly className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 font-bold text-zinc-500 outline-none" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Phone Number</label>
                          <input type="text" placeholder="+1 234 567 890" className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 font-bold focus:border-emerald-500 outline-none transition-all" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Country</label>
                          <input type="text" defaultValue="United States" className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 font-bold focus:border-emerald-500 outline-none transition-all" />
                        </div>
                      </div>
                      <button className="px-8 py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-zinc-200 transition-all">Save Changes</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'referral' && (
              <motion.div
                key="referral"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { label: 'Total Referrals', value: '12', icon: Users },
                    { label: 'Active Referrals', value: '8', icon: CheckCircle2 },
                    { label: 'Total Commission', value: 'RS. 850.00', icon: TrendingUp },
                  ].map((stat, i) => (
                    <div key={i} className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 text-center">
                      <stat.icon className="w-10 h-10 text-emerald-500 mx-auto mb-4" />
                      <div className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-2">{stat.label}</div>
                      <div className="text-3xl font-black tracking-tighter">{stat.value}</div>
                    </div>
                  ))}
                </div>

                <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900/50 border border-white/5">
                  <h3 className="text-xl font-black uppercase tracking-tight font-display mb-6">Your Referral Link</h3>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-grow relative">
                      <input 
                        readOnly 
                        value={referralLink}
                        className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-6 pr-12 font-bold text-zinc-400 focus:outline-none"
                      />
                      <button 
                        onClick={() => navigator.clipboard.writeText(referralLink)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-emerald-500 text-black rounded-xl hover:bg-emerald-400 transition-all"
                      >
                        <Copy className="w-5 h-5" />
                      </button>
                    </div>
                    <button className="px-8 py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-zinc-200 transition-all">
                      Share Link
                    </button>
                  </div>
                </div>

                <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900/50 border border-white/5">
                  <h3 className="text-xl font-black uppercase tracking-tight font-display mb-6">Referral History</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-white/5">
                          <th className="pb-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">User</th>
                          <th className="pb-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Date</th>
                          <th className="pb-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Status</th>
                          <th className="pb-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Commission</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {[
                          { user: 'crypto_king', date: 'Mar 01, 2026', status: 'Active', reward: 'RS. 120.00' },
                          { user: 'investor_99', date: 'Feb 28, 2026', status: 'Active', reward: 'RS. 45.00' },
                          { user: 'blockchain_dev', date: 'Feb 25, 2026', status: 'Inactive', reward: 'RS. 0.00' },
                        ].map((ref, i) => (
                          <tr key={i} className="group">
                            <td className="py-4 font-bold text-sm">{ref.user}</td>
                            <td className="py-4 text-xs text-zinc-500">{ref.date}</td>
                            <td className="py-4">
                              <span className={cn(
                                "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest",
                                ref.status === 'Active' ? "bg-emerald-500/10 text-emerald-500" : "bg-zinc-500/10 text-zinc-500"
                              )}>
                                {ref.status}
                              </span>
                            </td>
                            <td className="py-4 font-bold text-sm text-emerald-500">{ref.reward}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Mobile Bottom Navigation */}
        <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-lg border-t border-white/5 px-4 py-3 pb-8">
          <div className="flex justify-between items-center">
            {[
              { id: 'home', icon: Home, label: 'Home' },
              { id: 'plans', icon: PieChart, label: 'Plans' },
              { id: 'deposit', icon: Wallet, label: 'Deposit' },
              { id: 'withdraw', icon: ArrowDownLeft, label: 'Withdraw' },
              { id: 'history', icon: History, label: 'History' },
              { id: 'profile', icon: User, label: 'Profile' },
            ].map((item) => (
              <button 
                key={item.id} 
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "flex flex-col items-center gap-1 transition-all relative",
                  activeTab === item.id ? "text-emerald-500" : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {activeTab === item.id && (
                  <motion.div layoutId="activeTab" className="absolute -top-3 w-8 h-1 bg-emerald-500 rounded-full" />
                )}
                <item.icon className="w-5 h-5" />
                <span className="text-[9px] font-bold uppercase tracking-tighter">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      if (email === 'admin@gtc.com' && password === 'admin123') {
        setAuthStatus('success');
        setLoggedInUser({ role: 'admin' });
        setTimeout(() => {
          setIsLoginModalOpen(false);
          setView('dashboard');
        }, 2000);
      } else if (email === 'user@gtc.com' && password === 'user123') {
        setAuthStatus('success');
        setLoggedInUser({ role: 'user' });
        setTimeout(() => {
          setIsLoginModalOpen(false);
          setView('dashboard');
        }, 2000);
      } else {
        setAuthStatus('error');
        setTimeout(() => setAuthStatus('idle'), 3000);
      }
    }, 1500);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setView('landing');
    setAuthStatus('idle');
    setEmail('');
    setPassword('');
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (isLoginModalOpen) {
      setAuthStatus('idle');
    }
  }, [isLoginModalOpen]);

  useEffect(() => {
    // Calculate based on BASIC plan: 1.5% daily profit
    setCalcResult(calcAmount * 1.015);
  }, [calcAmount]);

  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'ur', name: 'اردو' },
    { code: 'ar', name: 'العربية' },
    { code: 'hi', name: 'हिन्दी' },
  ];

  const stats = [
    { label: t.stats.totalDeposited, value: 'RS. 12,450,230', icon: ArrowUpRight },
    { label: t.stats.totalWithdrawn, value: 'RS. 8,120,400', icon: TrendingUp },
    { label: t.stats.activeUsers, value: '45,201', icon: Headphones },
    { label: t.stats.daysOnline, value: '1,240', icon: Zap },
  ];

  const plans = PLANS;

  return (
    <div className={cn("min-h-screen font-sans selection:bg-emerald-500/30 overflow-x-hidden", isRtl ? "rtl" : "ltr")}>
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 sm:h-20 items-center">
            <div className="flex items-center gap-2.5 shrink-0 group cursor-pointer" onClick={() => setView('landing')}>
              <div className="relative">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-tr from-emerald-600 to-emerald-400 rounded-xl shadow-lg shadow-emerald-500/20 flex items-center justify-center transform group-hover:rotate-6 transition-transform">
                  <Shield className="text-black w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm sm:text-lg font-black tracking-tighter font-display">
                  GLOBAL TRUST
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-emerald-500 tracking-[0.2em] uppercase">
                  CASH
                </span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-4 lg:gap-8">
              <a href="#" onClick={(e) => { e.preventDefault(); setView('landing'); }} className="text-sm font-medium hover:text-emerald-500 transition-colors">{t.nav.home}</a>
              <a href="#plans" onClick={() => setView('landing')} className="text-sm font-medium hover:text-emerald-500 transition-colors">{t.nav.plans}</a>
              <a href="#about" onClick={() => setView('landing')} className="text-sm font-medium hover:text-emerald-500 transition-colors">{t.nav.about}</a>
              {loggedInUser && (
                <button onClick={() => setView('dashboard')} className={cn("text-sm font-medium transition-colors", view === 'dashboard' ? "text-emerald-500" : "hover:text-emerald-500")}>
                  {t.nav.dashboard}
                </button>
              )}
              
              <div className="h-6 w-px bg-white/10 mx-1 lg:mx-2" />
              
              <button 
                onClick={() => loggedInUser ? setView('dashboard') : setIsLoginModalOpen(true)}
                className="text-sm font-medium px-6 py-2.5 bg-zinc-800 text-white rounded-full hover:bg-zinc-700 transition-all font-display whitespace-nowrap"
              >
                {loggedInUser ? t.nav.dashboard : t.nav.login}
              </button>
              {!loggedInUser && (
                <button className="text-sm font-medium px-4 lg:px-6 py-2.5 bg-emerald-500 text-black rounded-full hover:bg-emerald-400 transition-all font-display whitespace-nowrap">
                  {t.nav.signup}
                </button>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center gap-2">
              <button 
                onClick={() => loggedInUser ? setView('dashboard') : setIsLoginModalOpen(true)}
                className="text-sm font-bold px-4 py-2 bg-zinc-800 text-white rounded-lg hover:bg-zinc-700 transition-colors"
              >
                {loggedInUser ? t.nav.dashboard : t.nav.login}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-white bg-white/5 rounded-lg">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-zinc-950 border-b border-white/10 overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                <a href="#" onClick={() => { setIsMenuOpen(false); setView('landing'); }} className="text-lg font-medium py-2 border-b border-white/5">{t.nav.home}</a>
                <a href="#plans" onClick={() => { setIsMenuOpen(false); setView('landing'); }} className="text-lg font-medium py-2 border-b border-white/5">{t.nav.plans}</a>
                <a href="#about" onClick={() => { setIsMenuOpen(false); setView('landing'); }} className="text-lg font-medium py-2 border-b border-white/5">{t.nav.about}</a>
                {loggedInUser && (
                  <button onClick={() => { setView('dashboard'); setIsMenuOpen(false); }} className="text-left text-lg font-bold py-2 border-b border-white/5 text-emerald-500">{t.nav.dashboard}</button>
                )}
                
                <div className="py-4">
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 block">Select Language</span>
                  <div className="grid grid-cols-2 gap-2">
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => { setLang(l.code); setIsMenuOpen(false); }}
                        className={cn(
                          "px-4 py-3 rounded-xl text-sm font-medium border transition-all",
                          lang === l.code ? "bg-emerald-500 border-emerald-500 text-black shadow-lg shadow-emerald-500/20" : "bg-white/5 border-white/10 text-zinc-400"
                        )}
                      >
                        {l.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <button 
                    onClick={() => { 
                      if (loggedInUser) {
                        setView('dashboard');
                      } else {
                        setIsLoginModalOpen(true); 
                      }
                      setIsMenuOpen(false); 
                    }}
                    className="py-4 bg-zinc-800 text-white rounded-xl font-bold hover:bg-zinc-700 transition-all"
                  >
                    {loggedInUser ? t.nav.dashboard : t.nav.login}
                  </button>
                  {!loggedInUser ? (
                    <button className="py-4 bg-emerald-500 text-black rounded-xl font-bold shadow-lg shadow-emerald-500/20">
                      {t.nav.signup}
                    </button>
                  ) : (
                    <button 
                      onClick={handleLogout}
                      className="py-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl font-bold hover:bg-red-500/20 transition-all"
                    >
                      Logout
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      {view === 'landing' ? (
        <>
          {/* Hero Section */}
          <section className="relative pt-32 sm:pt-40 pb-12 sm:pb-20 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
              <div className="absolute top-10 left-0 w-48 h-48 sm:w-72 sm:h-72 bg-emerald-500/10 rounded-full blur-[80px] sm:blur-[120px]" />
              <div className="absolute bottom-10 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-purple-500/10 rounded-full blur-[80px] sm:blur-[120px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <div className="text-center max-w-4xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-6 border border-emerald-500/20">
                    Next Generation Investing
                  </span>
                  <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold font-display tracking-tight mb-6 sm:mb-8 leading-[1.15] sm:leading-[1.1]">
                    {t.hero.title}
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl text-zinc-400 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-2">
                    {t.hero.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0">
                    <button className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-emerald-500 text-black rounded-full font-bold text-base sm:text-lg hover:bg-emerald-400 hover:scale-105 transition-all shadow-xl shadow-emerald-500/20">
                      {t.hero.cta}
                    </button>
                    <button className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-white/5 text-white border border-white/10 rounded-full font-bold text-base sm:text-lg hover:bg-white/10 transition-all">
                      {t.nav.plans}
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-16 sm:mt-24">
                {stats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white/5 border border-white/10 p-4 sm:p-6 rounded-2xl backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-3 mb-3 sm:mb-4">
                      <div className="p-1.5 sm:p-2 bg-emerald-500/10 rounded-lg">
                        <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
                      </div>
                      <span className="text-[10px] sm:text-xs font-bold text-zinc-500 uppercase tracking-wider">{stat.label}</span>
                    </div>
                    <div className="text-xl sm:text-2xl md:text-3xl font-bold font-display">{stat.value}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Investment Plans */}
          <section id="plans" className="py-16 sm:py-24 bg-zinc-950/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display mb-4">{t.plans.title}</h2>
                <div className="w-16 sm:w-20 h-1 sm:h-1.5 bg-emerald-500 mx-auto rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {plans.map((plan, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -10 }}
                    className="relative group"
                  >
                    <div className={cn("absolute inset-0 bg-gradient-to-br opacity-5 blur-2xl group-hover:opacity-15 transition-opacity rounded-3xl", plan.color)} />
                    <div className="relative bg-zinc-900 border border-white/10 p-6 sm:p-8 rounded-3xl h-full flex flex-col">
                      <h3 className="text-xl sm:text-2xl font-bold mb-2">{plan.name}</h3>
                      <div className="text-4xl sm:text-5xl font-bold text-emerald-500 mb-6 font-display">
                        {plan.daily} <span className="text-xs sm:text-sm text-zinc-500 font-normal uppercase tracking-widest">{t.plans.daily}</span>
                      </div>
                      
                      <div className="space-y-3 sm:space-y-4 mb-8 flex-grow">
                        <div className="flex justify-between items-center py-2 sm:py-3 border-b border-white/5">
                          <span className="text-zinc-400 text-xs sm:text-sm">{t.plans.min}</span>
                          <span className="font-bold text-sm sm:text-base">{plan.min}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 sm:py-3 border-b border-white/5">
                          <span className="text-zinc-400 text-xs sm:text-sm">{t.plans.max}</span>
                          <span className="font-bold text-sm sm:text-base">{plan.max}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 sm:py-3">
                          <span className="text-zinc-400 text-xs sm:text-sm">Duration</span>
                          <span className="font-bold text-sm sm:text-base">{plan.duration}</span>
                        </div>
                      </div>

                      <button className="w-full py-3.5 sm:py-4 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-emerald-500 hover:text-black transition-all text-sm sm:text-base">
                        {t.plans.investNow}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Calculator Section */}
          <section className="py-16 sm:py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-zinc-900 border border-white/10 rounded-[30px] sm:rounded-[40px] p-6 sm:p-10 md:p-16 relative">
                <div className="absolute top-0 right-0 p-4 sm:p-8 opacity-5 sm:opacity-10">
                  <Calculator className="w-24 h-24 sm:w-32 sm:h-32" />
                </div>
                
                <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
                  <div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display mb-4 sm:mb-6">{t.calculator.title}</h2>
                    <p className="text-zinc-400 text-base sm:text-lg mb-6 sm:mb-8">
                      Estimate your potential earnings with our real-time calculator. Select your plan and enter the amount you wish to invest.
                    </p>
                    <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                      <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500 shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-emerald-500">Secure & Transparent Calculations</span>
                    </div>
                  </div>

                  <div className="bg-black/40 p-5 sm:p-8 rounded-3xl border border-white/5">
                    <div className="mb-6 sm:mb-8">
                      <label className="block text-[10px] sm:text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 sm:mb-4">{t.calculator.amount}</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl sm:text-2xl font-bold text-emerald-500">RS.</span>
                        <input 
                          type="number" 
                          value={calcAmount}
                          onChange={(e) => setCalcAmount(Number(e.target.value))}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 sm:py-5 pl-16 sm:pl-20 pr-4 sm:pr-6 text-xl sm:text-2xl font-bold focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 bg-emerald-500 rounded-2xl text-black shadow-lg shadow-emerald-500/20">
                      <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest opacity-60 mb-1 sm:mb-2">{t.calculator.result} (24h)</div>
                      <div className="text-3xl sm:text-4xl font-bold font-display">RS. {calcResult.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section id="about" className="py-16 sm:py-24 bg-zinc-950/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display mb-4">{t.features.title}</h2>
                <div className="w-16 sm:w-20 h-1 sm:h-1.5 bg-emerald-500 mx-auto rounded-full" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {[
                  { title: t.features.security, desc: t.features.securityDesc, icon: Shield },
                  { title: t.features.instant, desc: t.features.instantDesc, icon: Zap },
                  { title: t.features.support, desc: t.features.supportDesc, icon: Headphones, isSupport: true },
                ].map((feature, idx) => (
                  <div key={idx} className="p-6 sm:p-8 bg-zinc-900 border border-white/10 rounded-3xl hover:border-emerald-500/50 transition-colors flex flex-col">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-5 sm:mb-6">
                      <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-500" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{feature.title}</h3>
                    <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6 flex-grow">{feature.desc}</p>
                    
                    {feature.isSupport && (
                      <a 
                        href="https://wa.me/1234567890" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white rounded-xl font-bold hover:bg-[#20ba5a] transition-all shadow-lg shadow-green-500/20"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Chat on WhatsApp
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        /* Dashboard View */
        loggedInUser?.role === 'admin' ? <AdminDashboard /> : <UserDashboard />
      )}

      {/* Login Modal */}
      <AnimatePresence>
        {isLoginModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLoginModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                      <Shield className="text-black w-5 h-5" />
                    </div>
                    <span className="text-lg font-bold font-display">{t.auth.loginTitle}</span>
                  </div>
                  <button 
                    onClick={() => setIsLoginModalOpen(false)}
                    className="p-2 hover:bg-white/5 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-zinc-500" />
                  </button>
                </div>

                {authStatus === 'success' ? (
                  <div className="py-12 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="text-emerald-500 w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{t.auth.successMsg}</h3>
                    <p className="text-emerald-500 font-medium">
                      {loggedInUser?.role === 'admin' ? t.auth.adminRole : t.auth.userRole}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">
                        {t.auth.email}
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                        <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="email@example.com"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">
                        {t.auth.password}
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                        <input 
                          type={showPassword ? "text" : "password"}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                        <button 
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/5 rounded-lg transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5 text-zinc-500" /> : <Eye className="w-5 h-5 text-zinc-500" />}
                        </button>
                      </div>
                    </div>

                    {authStatus === 'error' && (
                      <div className="flex items-center gap-2 text-red-500 bg-red-500/10 p-4 rounded-2xl border border-red-500/20">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <p className="text-sm font-medium">{t.auth.errorMsg}</p>
                      </div>
                    )}

                    <button 
                      type="submit"
                      disabled={authStatus === 'loading'}
                      className="w-full py-4 bg-emerald-500 text-black rounded-2xl font-bold shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {authStatus === 'loading' ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        t.auth.loginBtn
                      )}
                    </button>

                    <p className="text-center text-zinc-500 text-sm">
                      {t.auth.noAccount} <button type="button" className="text-emerald-500 font-bold hover:underline">{t.nav.signup}</button>
                    </p>

                    <div className="pt-4 border-t border-white/5">
                      <p className="text-[10px] text-zinc-600 uppercase tracking-widest text-center mb-2">Demo Credentials</p>
                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          type="button"
                          onClick={() => { setEmail('admin@gtc.com'); setPassword('admin123'); }}
                          className="text-[10px] py-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-zinc-400"
                        >
                          Admin Demo
                        </button>
                        <button 
                          type="button"
                          onClick={() => { setEmail('user@gtc.com'); setPassword('user123'); }}
                          className="text-[10px] py-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-zinc-400"
                        >
                          User Demo
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      {view !== 'dashboard' && (
        <footer className="py-12 sm:py-20 border-t border-white/5 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 mb-12 sm:mb-16">
              <div className="sm:col-span-2">
                <div className="flex items-center gap-2.5 mb-6 group cursor-pointer">
                  <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <Shield className="text-black w-5 h-5" />
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="text-sm font-black tracking-tighter font-display">
                      GLOBAL TRUST
                    </span>
                    <span className="text-[10px] font-bold text-emerald-500 tracking-[0.2em] uppercase">
                      CASH
                    </span>
                  </div>
                </div>
                <p className="text-zinc-500 text-sm sm:text-base max-w-sm mb-6 sm:mb-8">
                  The world's leading high-yield investment platform. Secure, transparent, and built for your financial future.
                </p>
                <div className="flex gap-3 sm:gap-4">
                  {['Twitter', 'Telegram', 'Discord'].map(social => (
                    <a key={social} href="#" className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-emerald-500 hover:text-black transition-all">
                      <span className="sr-only">{social}</span>
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-1 gap-8 lg:col-span-1">
                <div>
                  <h4 className="font-bold mb-4 sm:mb-6 uppercase tracking-widest text-[10px] sm:text-xs text-zinc-500">Platform</h4>
                  <ul className="space-y-3 sm:space-y-4 text-zinc-400 text-sm">
                    <li><a href="#" className="hover:text-emerald-500 transition-colors">{t.nav.home}</a></li>
                    <li><a href="#" className="hover:text-emerald-500 transition-colors">{t.nav.plans}</a></li>
                    <li><a href="#" className="hover:text-emerald-500 transition-colors">{t.nav.about}</a></li>
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-4 sm:mb-6 uppercase tracking-widest text-[10px] sm:text-xs text-zinc-500">Support</h4>
                <ul className="space-y-3 sm:space-y-4 text-zinc-400 text-sm">
                  <li><a href="#" className="hover:text-emerald-500 transition-colors">FAQ</a></li>
                  <li><a href="#" className="hover:text-emerald-500 transition-colors">{t.nav.contact}</a></li>
                  <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a></li>
                </ul>
              </div>
            </div>
            
            <div className="pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-zinc-600 text-[10px] sm:text-xs text-center sm:text-left">
                © 2026 Global Yield Pro. All rights reserved.
              </p>
              <div className="flex items-center gap-2 text-zinc-600 text-[10px] sm:text-xs">
                <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>Global Availability</span>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
