import React, { useState } from 'react';
import { Plus, FileText, CheckCircle2, Clock, AlertCircle, UploadCloud, X, ChevronRight, PenLine } from 'lucide-react';
import { INITIAL_PROPOSALS, CATEGORY_CONFIGS } from '../constants';
import { Proposal, ProposalStatus } from '../types';

const ProposalsView: React.FC = () => {
  const [proposals, setProposals] = useState<Proposal[]>(INITIAL_PROPOSALS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [signingId, setSigningId] = useState<string | null>(null);

  // New Proposal Form State
  const [newRecipient, setNewRecipient] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState('市场推广');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newProp: Proposal = {
      id: `PROP-${Math.floor(Math.random() * 10000)}`,
      title: `新建记账支出`,
      amount: Number(newAmount),
      tokenSymbol: 'USDT',
      recipient: newRecipient,
      category: newCategory,
      attachmentName: 'invoice_manual.pdf',
      signatures: 0,
      requiredSignatures: 2,
      status: ProposalStatus.PENDING,
      createdAt: '刚刚',
      initiator: 'JohnDoe.eth',
      initiatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=JohnDoe'
    };
    setProposals([newProp, ...proposals]);
    setIsModalOpen(false);
    setNewRecipient('');
    setNewAmount('');
  };

  const handleSign = (id: string) => {
    setSigningId(id);
    setTimeout(() => {
        setProposals(prev => prev.map(p => {
            if (p.id === id) {
                const newSigs = p.signatures + 1;
                const newStatus = newSigs >= p.requiredSignatures ? ProposalStatus.COMPLETED : ProposalStatus.PENDING;
                return { ...p, signatures: newSigs, status: newStatus };
            }
            return p;
        }));
        setSigningId(null);
    }, 1500);
  };

  return (
    <div className="p-6 lg:p-10 space-y-8 h-full overflow-y-auto max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">协作记账本</h2>
          <p className="text-slate-400 mt-2">像记手账一样管理多签提案。</p>
        </div>
        
        {/* The "Pen" Button - Central Action similar to SuiShouJi */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="group relative px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-bold shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all active:scale-95 flex items-center space-x-2"
        >
            <PenLine size={20} />
            <span>记一笔 / 发起转账</span>
        </button>
      </div>

      <div className="grid gap-4">
        {proposals.map((proposal) => {
             const config = CATEGORY_CONFIGS[proposal.category] || { color: 'slate' };
             const colorMap: any = {
                pink: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
                blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
                orange: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
                emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
                purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
                slate: 'text-slate-400 bg-slate-500/10 border-slate-500/20',
                indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
            };
            const tagStyle = colorMap[config.color] || colorMap['slate'];

            return (
                <div key={proposal.id} className="group bg-slate-800 border border-slate-700 rounded-3xl p-1 transition-all hover:border-slate-500 hover:shadow-xl hover:shadow-black/20">
                    <div className="p-5 flex flex-col md:flex-row gap-6 relative bg-slate-800 rounded-[20px]">
                        
                        {/* Left: Avatar & Connector */}
                        <div className="hidden md:flex flex-col items-center mr-2">
                             <img src={proposal.initiatorAvatar} className="w-12 h-12 rounded-full bg-slate-700 border-2 border-slate-600" alt="Avatar"/>
                             <div className="h-full w-0.5 bg-slate-700 mt-2 rounded-full"></div>
                        </div>

                        {/* Middle: Content (The "Bill") */}
                        <div className="flex-1 space-y-3">
                             <div className="flex items-center justify-between">
                                 <div className={`text-xs font-bold px-3 py-1 rounded-full border ${tagStyle}`}>
                                     {proposal.category}
                                 </div>
                                 <span className="text-xs text-slate-500 flex items-center">
                                     <Clock size={12} className="mr-1"/> {proposal.createdAt}
                                 </span>
                             </div>

                             <div>
                                 <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">{proposal.title}</h3>
                                 <div className="text-sm text-slate-400 mt-1 flex items-center space-x-2">
                                     <span>To: {proposal.recipient}</span>
                                     {proposal.attachmentName && (
                                         <span className="bg-slate-700 px-2 py-0.5 rounded text-xs text-blue-300 flex items-center">
                                             <FileText size={10} className="mr-1"/> 凭证
                                         </span>
                                     )}
                                 </div>
                             </div>

                             {/* Progress Bar */}
                             <div className="mt-2">
                                 <div className="flex justify-between text-xs mb-1">
                                     <span className="text-slate-500">多签进度 ({proposal.signatures}/{proposal.requiredSignatures})</span>
                                 </div>
                                 <div className="flex space-x-1">
                                     {[...Array(proposal.requiredSignatures)].map((_, i) => (
                                         <div key={i} className={`h-1.5 flex-1 rounded-full ${i < proposal.signatures ? (proposal.status === ProposalStatus.COMPLETED ? 'bg-emerald-500' : 'bg-indigo-500') : 'bg-slate-700'}`}></div>
                                     ))}
                                 </div>
                             </div>
                        </div>

                        {/* Right: Amount & Action */}
                        <div className="flex flex-row md:flex-col justify-between items-end md:pl-6 md:border-l border-slate-700/50 min-w-[140px]">
                             <div className="text-right">
                                 <div className="text-2xl font-bold text-white tracking-tight">{proposal.amount}</div>
                                 <div className="text-sm text-slate-400 font-medium">{proposal.tokenSymbol}</div>
                             </div>

                             {proposal.status !== ProposalStatus.COMPLETED ? (
                                <button 
                                    onClick={() => handleSign(proposal.id)}
                                    disabled={signingId === proposal.id}
                                    className="px-4 py-2 bg-slate-700 hover:bg-indigo-600 text-white rounded-xl text-sm font-bold transition-all flex items-center shadow-lg active:scale-95"
                                >
                                    {signingId === proposal.id ? '签名中...' : '批准支付'}
                                </button>
                             ) : (
                                 <div className="flex items-center text-emerald-400 text-sm font-bold bg-emerald-500/10 px-3 py-2 rounded-xl">
                                     <CheckCircle2 size={16} className="mr-1.5" />
                                     已入账
                                 </div>
                             )}
                        </div>
                    </div>
                </div>
            );
        })}
      </div>

      {/* New Proposal Modal (Styled like a receipt) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up border border-slate-800">
                <div className="bg-gradient-to-r from-orange-500 to-pink-600 p-6 text-white text-center relative">
                    <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-white/70 hover:text-white bg-black/20 rounded-full p-1"><X size={20}/></button>
                    <h3 className="text-xl font-bold">记一笔支出</h3>
                    <p className="text-white/80 text-sm mt-1">从 Alpha DAO 国库支出</p>
                </div>
                
                <form onSubmit={handleCreate} className="p-6 space-y-6">
                    
                    {/* Amount Input - Big & Central */}
                    <div className="relative">
                        <label className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2 block">金额</label>
                        <div className="flex items-baseline border-b-2 border-slate-700 pb-2 focus-within:border-pink-500 transition-colors">
                            <span className="text-3xl text-slate-400 mr-2">$</span>
                            <input 
                                type="number" 
                                required
                                value={newAmount}
                                onChange={(e) => setNewAmount(e.target.value)}
                                placeholder="0.00" 
                                className="w-full bg-transparent text-4xl font-bold text-white outline-none placeholder:text-slate-700"
                            />
                            <span className="text-sm text-slate-400 font-medium ml-2">USDT</span>
                        </div>
                    </div>

                    {/* Category Selection - Tags */}
                    <div>
                         <label className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-3 block">分类</label>
                         <div className="flex flex-wrap gap-2">
                             {Object.values(CATEGORY_CONFIGS).map(cat => (
                                 <button 
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setNewCategory(cat.label)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${newCategory === cat.label ? 'bg-indigo-500 text-white border-indigo-500' : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-500'}`}
                                 >
                                     {cat.label}
                                 </button>
                             ))}
                         </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-4 bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                        <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">收款人地址 / ENS</label>
                            <input 
                                type="text" 
                                value={newRecipient}
                                onChange={(e) => setNewRecipient(e.target.value)}
                                placeholder="vitalik.eth" 
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:border-indigo-500 outline-none font-mono"
                            />
                        </div>
                        <div className="flex items-center text-xs text-yellow-500 bg-yellow-500/10 p-2 rounded-lg">
                             <AlertCircle size={14} className="mr-2 shrink-0"/>
                             预算提醒：本月市场费剩余 $2,500
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-white text-slate-900 font-bold py-4 rounded-2xl hover:bg-slate-200 transition-colors shadow-lg shadow-white/10 flex items-center justify-center space-x-2">
                        <span>确认记账并提案</span>
                        <ChevronRight size={18} />
                    </button>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default ProposalsView;
