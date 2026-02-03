import React from 'react';
import {
    ArrowUpRight, ArrowDownLeft, Wallet,
    Megaphone, Users, Server, Droplets, Fuel, TrendingUp, Gift,
    Filter, Download
} from 'lucide-react';
import { MOCK_TRANSACTIONS, CATEGORY_CONFIGS } from '../constants';

const getIcon = (name: string) => {
    const icons: any = { Megaphone, Users, Server, Droplets, Fuel, TrendingUp, Gift };
    const IconComp = icons[name] || Wallet;
    return <IconComp size={18} />;
};

const FlowView: React.FC = () => {
    return (
        <div className="p-6 lg:p-10 space-y-6 animate-fade-in max-w-6xl mx-auto">

            {/* 1. Header: Net Flow & Filters */}
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-white">资金流水 (Flow)</h2>
                    <p className="text-slate-400 mt-1">账实合一：自动拉取链上数据，手动补充业务语境。</p>
                </div>
                <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors">
                        <Filter size={16} />
                        <span>筛选: 全部账户</span>
                    </button>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-slate-800 text-slate-300 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors">
                        <Download size={16} />
                        <span>导出月报</span>
                    </button>
                </div>
            </div>

            {/* 2. Visual Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 p-6 rounded-2xl relative overflow-hidden">
                    <div className="text-slate-400 text-sm font-medium mb-2">本月总流入</div>
                    <div className="text-3xl font-bold text-emerald-400 flex items-center">
                        <ArrowDownLeft size={24} className="mr-2" />
                        $24,500.00
                    </div>
                    <div className="mt-4 text-xs text-slate-500">主要来源: 投资收益, 跨链桥</div>
                </div>
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 p-6 rounded-2xl relative overflow-hidden">
                    <div className="text-slate-400 text-sm font-medium mb-2">本月总支出</div>
                    <div className="text-3xl font-bold text-pink-400 flex items-center">
                        <ArrowUpRight size={24} className="mr-2" />
                        $5,212.00
                    </div>
                    <div className="mt-4 text-xs text-slate-500">主要去向: 薪资, 市场费</div>
                </div>
                <div className="bg-gradient-to-br from-indigo-900/50 to-slate-900 border border-indigo-500/30 p-6 rounded-2xl relative overflow-hidden">
                    <div className="text-indigo-200 text-sm font-medium mb-2">待处理意向 (Notes)</div>
                    <div className="text-3xl font-bold text-white">3 笔</div>
                    <div className="mt-4 text-xs text-indigo-300 cursor-pointer hover:underline">前往随心记处理 {"->"}</div>
                </div>
            </div>

            {/* 3. The Timeline (Central Feature) */}
            <div className="bg-slate-800 border border-slate-700 rounded-3xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-slate-700 bg-slate-800/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-200 pl-2">近期明细</h3>
                    <span className="text-xs text-emerald-400 flex items-center px-2 py-1 bg-emerald-500/10 rounded-full">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse"></div>
                        链上数据实时同步中
                    </span>
                </div>

                <div className="divide-y divide-slate-700/50">
                    {MOCK_TRANSACTIONS.map((tx) => {
                        const config = CATEGORY_CONFIGS[tx.category] || { color: 'slate', iconName: 'Wallet' };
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
                            <div key={tx.id} className="p-5 flex items-center justify-between hover:bg-slate-700/30 transition-colors group cursor-pointer">
                                <div className="flex items-center space-x-5">
                                    {/* Time */}
                                    <div className="flex flex-col items-center justify-center w-14 text-slate-500 border-r border-slate-700 pr-4">
                                        <span className="text-sm font-bold text-slate-300">{tx.date}</span>
                                        <span className="text-xs font-mono">{tx.time}</span>
                                    </div>

                                    {/* Icon */}
                                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${styleClass}`}>
                                        {getIcon(config.iconName)}
                                    </div>

                                    {/* Info */}
                                    <div>
                                        <div className="flex items-center space-x-2">
                                            <span className="font-bold text-white text-base">{tx.category}</span>
                                            <span className={`text-[10px] px-1.5 py-0.5 rounded border ${tx.accountType === 'SAFE' ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' : 'bg-slate-700 border-slate-600 text-slate-400'}`}>
                                                {tx.accountType === 'SAFE' ? '多签' : '个人'}
                                            </span>
                                        </div>
                                        <div className="text-sm text-slate-400 mt-0.5 flex items-center">
                                            {tx.note ? (
                                                <span className="text-slate-300">{tx.note}</span>
                                            ) : (
                                                <span className="text-slate-500 italic">点击添加备注...</span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Amount & Status */}
                                <div className="text-right">
                                    <div className={`font-bold font-mono text-lg ${tx.type === 'In' ? 'text-emerald-400' : 'text-slate-100'}`}>
                                        {tx.amount}
                                    </div>
                                    <div className="text-xs text-slate-500 mt-1 font-mono flex items-center justify-end">
                                        {tx.status} • {tx.hash.substring(0, 6)}...
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default FlowView;
