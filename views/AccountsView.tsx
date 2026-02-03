import React, { useState } from 'react';
import { 
  Wallet, ShieldCheck, Copy, ExternalLink, PieChart as PieIcon, 
  Plus, Search, ArrowUpRight, ArrowDownLeft, Clock, CheckCircle2, 
  MoreHorizontal, Loader2, X 
} from 'lucide-react';
import { MOCK_ASSETS, CHART_DATA, MOCK_TRANSACTIONS, CATEGORY_CONFIGS } from '../constants';
import { Asset, ChainId } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#3b82f6', '#ec4899', '#64748b', '#6366f1'];

const AccountsView: React.FC = () => {
  const [accounts, setAccounts] = useState<Asset[]>(MOCK_ASSETS);
  const [selectedAccount, setSelectedAccount] = useState<Asset | null>(null);
  const [activeTab, setActiveTab] = useState<'tokens' | 'history'>('tokens');
  
  // Add Wallet Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newWalletName, setNewWalletName] = useState('');
  const [newWalletAddress, setNewWalletAddress] = useState('');
  const [isImporting, setIsImporting] = useState(false);

  // Helper to filter transactions based on account type (Demo logic)
  const getAccountTransactions = (account: Asset) => {
    return MOCK_TRANSACTIONS.filter(tx => tx.accountType === account.type);
  };

  const handleAddWallet = (e: React.FormEvent) => {
      e.preventDefault();
      setIsImporting(true);
      setTimeout(() => {
          const newAsset: Asset = {
              chain: ChainId.ETH,
              address: newWalletAddress || '0xNew...Wallet',
              name: newWalletName || '新导入钱包',
              type: 'EOA',
              totalUsd: 0,
              tokens: []
          };
          setAccounts([...accounts, newAsset]);
          setIsImporting(false);
          setIsAddModalOpen(false);
          setNewWalletName('');
          setNewWalletAddress('');
          setSelectedAccount(newAsset); // Auto select
      }, 1500);
  };

  const totalPortfolioValue = accounts.reduce((acc, curr) => acc + curr.totalUsd, 0);

  return (
    <div className="flex h-full max-h-[calc(100vh-64px)] overflow-hidden">
      
      {/* LEFT SIDEBAR: Account List */}
      <div className="w-80 md:w-96 flex-shrink-0 border-r border-slate-800 bg-slate-900/50 flex flex-col">
          <div className="p-6 border-b border-slate-800">
              <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">监控列表</h2>
                  <button className="text-slate-400 hover:text-white"><Search size={18}/></button>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="w-full py-3 border border-dashed border-slate-700 rounded-xl text-slate-400 hover:text-white hover:border-slate-500 hover:bg-slate-800 transition-all flex items-center justify-center font-medium"
              >
                  <Plus size={18} className="mr-2"/>
                  添加钱包 / 金库
              </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {accounts.map((account, idx) => {
                  const isSelected = selectedAccount?.address === account.address;
                  return (
                      <div 
                        key={idx}
                        onClick={() => setSelectedAccount(account)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all group ${
                            isSelected 
                            ? 'bg-indigo-600 border-indigo-500 shadow-lg shadow-indigo-900/50' 
                            : 'bg-slate-800 border-slate-700 hover:border-slate-600'
                        }`}
                      >
                          <div className="flex justify-between items-start mb-2">
                              <div className="flex items-center space-x-3">
                                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isSelected ? 'bg-white/20 text-white' : (account.type === 'SAFE' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-700 text-slate-400')}`}>
                                      {account.type === 'SAFE' ? <ShieldCheck size={20}/> : <Wallet size={20}/>}
                                  </div>
                                  <div>
                                      <div className={`font-bold ${isSelected ? 'text-white' : 'text-slate-200'}`}>{account.name}</div>
                                      <div className={`text-xs font-mono truncate w-24 ${isSelected ? 'text-indigo-200' : 'text-slate-500'}`}>{account.address}</div>
                                  </div>
                              </div>
                          </div>
                          <div className="flex justify-between items-end">
                              <span className={`text-xs px-2 py-0.5 rounded ${isSelected ? 'bg-black/20 text-indigo-200' : 'bg-slate-900/50 text-slate-500'}`}>
                                  {account.chain}
                              </span>
                              <span className={`font-bold ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                                  ${account.totalUsd.toLocaleString()}
                              </span>
                          </div>
                      </div>
                  );
              })}
          </div>
      </div>

      {/* RIGHT MAIN: Details */}
      <div className="flex-1 overflow-y-auto bg-slate-950 p-8">
          {selectedAccount ? (
              <div className="max-w-4xl mx-auto animate-fade-in">
                  
                  {/* Account Header */}
                  <div className="mb-8">
                      <button onClick={() => setSelectedAccount(null)} className="text-sm text-slate-500 hover:text-white mb-4 flex items-center">
                           ← 返回总览
                      </button>
                      <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-3xl p-8 relative overflow-hidden">
                           <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center">
                               <div>
                                   <div className="flex items-center space-x-3 mb-2">
                                       <h1 className="text-3xl font-bold text-white">{selectedAccount.name}</h1>
                                       <span className={`px-3 py-1 rounded-full text-xs font-bold border ${selectedAccount.type === 'SAFE' ? 'bg-indigo-500/20 border-indigo-500/30 text-indigo-400' : 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400'}`}>
                                           {selectedAccount.type === 'SAFE' ? 'Safe Multi-Sig' : 'EOA Wallet'}
                                       </span>
                                   </div>
                                   <div className="flex items-center space-x-2 text-slate-400 font-mono text-sm bg-black/20 px-3 py-1.5 rounded-lg w-fit hover:bg-black/30 transition-colors cursor-pointer group">
                                       <span>{selectedAccount.address}</span>
                                       <Copy size={14} className="group-hover:text-white"/>
                                   </div>
                               </div>
                               <div className="mt-6 md:mt-0 text-right">
                                   <div className="text-slate-400 text-sm mb-1">当前净值</div>
                                   <div className="text-4xl font-bold text-white tracking-tight">${selectedAccount.totalUsd.toLocaleString()}</div>
                               </div>
                           </div>
                           {/* Decorative BG */}
                           <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                      </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex space-x-6 border-b border-slate-800 mb-6">
                      <button 
                        onClick={() => setActiveTab('tokens')}
                        className={`pb-4 text-sm font-bold transition-all relative ${activeTab === 'tokens' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
                      >
                          资产列表 (Tokens)
                          {activeTab === 'tokens' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 rounded-t-full"></div>}
                      </button>
                      <button 
                        onClick={() => setActiveTab('history')}
                        className={`pb-4 text-sm font-bold transition-all relative ${activeTab === 'history' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
                      >
                          历史流水 (Transactions)
                          {activeTab === 'history' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 rounded-t-full"></div>}
                      </button>
                  </div>

                  {/* Tab Content */}
                  <div>
                      {activeTab === 'tokens' && (
                          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                              {selectedAccount.tokens.length > 0 ? selectedAccount.tokens.map((token, idx) => (
                                  <div key={idx} className="flex justify-between items-center p-5 border-b border-slate-800 last:border-0 hover:bg-slate-800/50 transition-colors">
                                      <div className="flex items-center space-x-4">
                                          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-sm font-bold text-white border border-slate-700">
                                              {token.logo}
                                          </div>
                                          <div>
                                              <div className="font-bold text-slate-200">{token.symbol}</div>
                                              <div className="text-xs text-slate-500">${token.price.toLocaleString()}</div>
                                          </div>
                                      </div>
                                      <div className="text-right">
                                          <div className="font-bold text-white text-lg">{token.balance.toLocaleString()}</div>
                                          <div className="text-sm text-slate-500">≈ ${(token.balance * token.price).toLocaleString()}</div>
                                      </div>
                                  </div>
                              )) : (
                                  <div className="p-10 text-center text-slate-500">
                                      <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-600">
                                          <Wallet size={24} />
                                      </div>
                                      暂无代币资产
                                  </div>
                              )}
                          </div>
                      )}

                      {activeTab === 'history' && (
                          <div className="space-y-4">
                              {getAccountTransactions(selectedAccount).length > 0 ? getAccountTransactions(selectedAccount).map((tx) => {
                                  const config = CATEGORY_CONFIGS[tx.category] || { color: 'slate' };
                                  return (
                                      <div key={tx.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center justify-between hover:border-slate-700 transition-colors group">
                                          <div className="flex items-center space-x-4">
                                               <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'In' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-700/50 text-slate-400'}`}>
                                                   {tx.type === 'In' ? <ArrowDownLeft size={20}/> : <ArrowUpRight size={20}/>}
                                               </div>
                                               <div>
                                                   <div className="flex items-center space-x-2">
                                                       <span className="font-bold text-slate-200">{tx.category}</span>
                                                       {tx.note && <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded">{tx.note}</span>}
                                                   </div>
                                                   <div className="text-xs text-slate-500 mt-1 flex items-center">
                                                       <Clock size={12} className="mr-1"/> {tx.date} {tx.time}
                                                       <span className="mx-2">•</span>
                                                       <span className="font-mono">{tx.hash.substring(0,8)}...</span>
                                                   </div>
                                               </div>
                                          </div>
                                          <div className="text-right">
                                               <div className={`font-mono font-bold text-lg ${tx.type === 'In' ? 'text-emerald-400' : 'text-slate-200'}`}>
                                                   {tx.amount}
                                               </div>
                                               <div className="text-xs text-slate-500 flex items-center justify-end mt-1">
                                                   <CheckCircle2 size={12} className="mr-1 text-emerald-500"/>
                                                   {tx.status}
                                               </div>
                                          </div>
                                      </div>
                                  );
                              }) : (
                                <div className="p-10 text-center text-slate-500 bg-slate-900/50 border border-slate-800 rounded-2xl border-dashed">
                                    <Clock size={32} className="mx-auto mb-3 opacity-50"/>
                                    暂无相关交易记录
                                </div>
                              )}
                          </div>
                      )}
                  </div>

              </div>
          ) : (
              <div className="h-full flex flex-col items-center justify-center animate-fade-in max-w-2xl mx-auto">
                  <div className="text-center mb-10">
                      <h2 className="text-3xl font-bold text-white mb-2">资产总览 (Portfolio)</h2>
                      <p className="text-slate-400">所有被监控账户的资产聚合视图</p>
                  </div>

                  <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-8 shadow-2xl">
                       <div className="text-center mb-6">
                           <div className="text-slate-500 text-sm mb-1 uppercase tracking-wider font-bold">Total Net Worth</div>
                           <div className="text-5xl font-bold text-white tracking-tight">${totalPortfolioValue.toLocaleString()}</div>
                       </div>
                       
                       <div className="h-[250px] w-full relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={CHART_DATA}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {CHART_DATA.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0)" />
                                        ))}
                                    </Pie>
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <PieIcon className="text-slate-700 opacity-50" size={48} />
                            </div>
                       </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 w-full">
                       <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center">
                           <div className="text-slate-400 text-xs mb-1">监控账户数</div>
                           <div className="text-2xl font-bold text-white">{accounts.length}</div>
                       </div>
                       <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center">
                           <div className="text-slate-400 text-xs mb-1">覆盖网络</div>
                           <div className="text-2xl font-bold text-white">4</div>
                       </div>
                  </div>
              </div>
          )}
      </div>

      {/* ADD WALLET MODAL */}
      {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
              <div className="bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-slate-800 animate-fade-in-up">
                  <div className="p-5 border-b border-slate-800 flex justify-between items-center">
                      <h3 className="text-lg font-bold text-white">添加监控钱包</h3>
                      <button onClick={() => setIsAddModalOpen(false)} className="text-slate-500 hover:text-white"><X size={20}/></button>
                  </div>
                  <form onSubmit={handleAddWallet} className="p-6 space-y-4">
                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">钱包备注名</label>
                          <input 
                            type="text" 
                            required
                            value={newWalletName}
                            onChange={(e) => setNewWalletName(e.target.value)}
                            placeholder="例如: 投资专用钱包" 
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                      </div>
                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">钱包地址 / ENS</label>
                          <input 
                            type="text" 
                            required
                            value={newWalletAddress}
                            onChange={(e) => setNewWalletAddress(e.target.value)}
                            placeholder="0x..." 
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm"
                          />
                      </div>
                      
                      <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 text-xs text-blue-300">
                          <p>系统将自动拉取该地址在主要 EVM 链上的资产余额和历史交易记录。</p>
                      </div>

                      <button 
                        type="submit" 
                        disabled={isImporting}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center"
                      >
                          {isImporting ? (
                              <>
                                <Loader2 size={18} className="mr-2 animate-spin"/>
                                正在同步链上数据...
                              </>
                          ) : (
                              '确认导入'
                          )}
                      </button>
                  </form>
              </div>
          </div>
      )}
    </div>
  );
};

export default AccountsView;
