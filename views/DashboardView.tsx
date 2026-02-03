import React from 'react';
import { 
  ArrowUpRight, ArrowDownLeft, Wallet, 
  Send, RefreshCcw, HandCoins, Stamp, 
  Megaphone, Users, Server, Droplets, Fuel, TrendingUp, Gift
} from 'lucide-react';
import { MOCK_ASSETS, MOCK_TRANSACTIONS, CATEGORY_CONFIGS } from '../constants';

// Helper to get icon component
const getIcon = (name: string) => {
    const icons: any = { Megaphone, Users, Server, Droplets, Fuel, TrendingUp, Gift };
    const IconComp = icons[name] || Wallet;
    return <IconComp size={18} />;
};

const DashboardView: React.FC = () => {
  return (
    <div className="p-6 lg:p-10 space-y-8 animate-fade-in max-w-7xl mx-auto">
      
      {/* 1. 随手记风格：资产大卡片 (Net Worth Header) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Main Balance (The "SuiShouJi" Header) */}
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-2xl shadow-indigo-900/40 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-white/15 transition-all duration-700"></div>
            
            <div className="relative z-10">
                <div className="flex items-center space-x-2 text-indigo-200 mb-1">
                    <span className="text-sm font-medium tracking-wider uppercase">本月净资产 (Net Worth)</span>
                    <button className="hover:bg-white/10 rounded-full p-1"><ArrowUpRight size={14}/></button>
                </div>
                <div className="text-5xl lg:text-6xl font-bold tracking-tight mb-8">
                    $1,245,920<span className="text-2xl text-indigo-200 font-normal">.50</span>
                </div>

                <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-6">
                    <div>
                        <div className="text-indigo-200 text-sm mb-1 flex items-center"><ArrowDownLeft size={14} className="mr-1"/> 本月收入</div>
                        <div className="text-2xl font-semibold">+$24,500</div>
                    </div>
                    <div>
                        <div className="text-indigo-200 text-sm mb-1 flex items-center"><ArrowUpRight size={14} className="mr-1"/> 本月支出</div>
                        <div className="text-2xl font-semibold text-pink-200">-$5,212</div>
                    </div>
                </div>
            </div>
        </div>

        {/* Right: Quick Actions (Functional Grid) */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6 flex flex-col justify-between">
            <div className="text-slate-400 text-sm font-medium mb-4">快捷操作</div>
            <div className="grid grid-cols-2 gap-4 h-full">
                <button className="flex flex-col items-center justify-center bg-slate-700/50 hover:bg-slate-700 hover:scale-[1.02] transition-all rounded-2xl p-3 group border border-slate-600/50">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-2 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                        <Send size={20} />
                    </div>
                    <span className="text-sm font-medium text-slate-200">普通转账</span>
                </button>
                <button className="flex flex-col items-center justify-center bg-slate-700/50 hover:bg-slate-700 hover:scale-[1.02] transition-all rounded-2xl p-3 group border border-slate-600/50">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-2 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <HandCoins size={20} />
                    </div>
                    <span className="text-sm font-medium text-slate-200">发工资</span>
                </button>
                <button className="flex flex-col items-center justify-center bg-slate-700/50 hover:bg-slate-700 hover:scale-[1.02] transition-all rounded-2xl p-3 group border border-slate-600/50">
                    <div className="w-10 h-10 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center mb-2 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                        <Stamp size={20} />
                    </div>
                    <span className="text-sm font-medium text-slate-200">待签批 (3)</span>
                </button>
                <button className="flex flex-col items-center justify-center bg-slate-700/50 hover:bg-slate-700 hover:scale-[1.02] transition-all rounded-2xl p-3 group border border-slate-600/50">
                    <div className="w-10 h-10 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center mb-2 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                        <RefreshCcw size={20} />
                    </div>
                    <span className="text-sm font-medium text-slate-200">代币兑换</span>
                </button>
            </div>
        </div>
      </div>

      {/* 2. 拟物化流水账单 (Timeline Flow) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center justify-between">
                <span>近期流水 (Timeline)</span>
                <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded cursor-pointer hover:bg-indigo-500/20">查看日历视图</span>
            </h3>
            
            <div className="bg-slate-800 border border-slate-700 rounded-3xl overflow-hidden">
                {MOCK_TRANSACTIONS.map((tx, index) => {
                    const config = CATEGORY_CONFIGS[tx.category] || { color: 'slate', iconName: 'Wallet' };
                    // Tailwind dynamic colors workaround (in real app use a map)
                    const colorMap: any = {
                        pink: 'bg-pink-500/10 text-pink-500 border-pink-500/20',
                        blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
                        orange: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
                        emerald: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
                        purple: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
                        slate: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
                        indigo: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
                    };
                    const styleClass = colorMap[config.color] || colorMap['slate'];

                    return (
                        <div key={tx.id} className={`p-4 flex items-center justify-between hover:bg-slate-700/30 transition-colors ${index !== MOCK_TRANSACTIONS.length -1 ? 'border-b border-slate-700/50' : ''}`}>
                            <div className="flex items-center space-x-4">
                                {/* Date Column */}
                                <div className="flex flex-col items-center justify-center w-12 text-slate-500">
                                    <span className="text-xs font-bold">{tx.date}</span>
                                    <span className="text-[10px]">{tx.time}</span>
                                </div>
                                
                                {/* Icon & Info */}
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${styleClass}`}>
                                    {getIcon(config.iconName)}
                                </div>
                                <div>
                                    <div className="font-bold text-slate-200">{tx.category}</div>
                                    <div className="text-xs text-slate-400">{tx.note || tx.hash.substring(0,8)}</div>
                                </div>
                            </div>

                            <div className="text-right">
                                <div className={`font-bold font-mono text-lg ${tx.type === 'In' ? 'text-emerald-400' : 'text-slate-100'}`}>
                                    {tx.amount}
                                </div>
                                <div className="text-xs text-slate-500">{tx.status}</div>
                            </div>
                        </div>
                    );
                })}
                <div className="p-3 text-center border-t border-slate-700/50">
                    <button className="text-sm text-slate-500 hover:text-white transition-colors">加载更多记录...</button>
                </div>
            </div>
          </div>

          {/* Right Column: Asset Breakdown Mini */}
          <div className="space-y-4">
             <h3 className="text-lg font-bold text-white">资产分布</h3>
             <div className="bg-slate-800 border border-slate-700 rounded-3xl p-6 space-y-6">
                 {MOCK_ASSETS.map((asset, idx) => (
                     <div key={idx} className="relative">
                         <div className="flex justify-between items-center mb-2">
                             <div className="flex items-center space-x-2">
                                 <img src={`https://via.placeholder.com/20?text=${asset.chain.substring(0,1)}`} className="w-5 h-5 rounded-full" alt="" />
                                 <span className="font-medium text-slate-300">{asset.chain}</span>
                             </div>
                             <span className="text-slate-400 text-sm">{asset.tokens.length} 种代币</span>
                         </div>
                         <div className="space-y-3 pl-2 border-l-2 border-slate-700">
                             {asset.tokens.map((t, ti) => (
                                 <div key={ti} className="flex justify-between items-center text-sm pl-4">
                                     <span className="text-slate-400">{t.symbol}</span>
                                     <span className="text-white font-mono">{t.balance.toLocaleString()}</span>
                                 </div>
                             ))}
                         </div>
                     </div>
                 ))}
             </div>
          </div>
      </div>

    </div>
  );
};

export default DashboardView;
