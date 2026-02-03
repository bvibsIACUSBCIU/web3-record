import React, { useState } from 'react';
import { FileText, CheckCircle2, Clock, X, ChevronRight, PenTool, ShieldCheck, AlertOctagon, Wallet, ArrowRight, AlertCircle, Loader2, Link, UploadCloud, Trash2, Hash, Image as ImageIcon } from 'lucide-react';
import { INITIAL_PROPOSALS, CATEGORY_CONFIGS } from '../constants';
import { Proposal, ProposalStatus } from '../types';

const MultiSigView: React.FC = () => {
    const [proposals, setProposals] = useState<Proposal[]>(INITIAL_PROPOSALS);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [signingId, setSigningId] = useState<string | null>(null);

    // Form State
    const [newRecipient, setNewRecipient] = useState('');
    const [newAmount, setNewAmount] = useState('');
    const [newCategory, setNewCategory] = useState('运营支出');
    const [newTitle, setNewTitle] = useState('');

    // Advanced Fields
    const [refHash, setRefHash] = useState('');
    const [uploadedFile, setUploadedFile] = useState<{ name: string, size: string } | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    const [isSimulating, setIsSimulating] = useState(false);

    const handleMockUpload = () => {
        if (uploadedFile) return;
        setIsUploading(true);
        setTimeout(() => {
            setUploadedFile({ name: 'invoice_oct_2023.pdf', size: '1.2 MB' });
            setIsUploading(false);
        }, 1000);
    };

    const clearFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        setUploadedFile(null);
    };

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSimulating(true);

        // Simulate check
        setTimeout(() => {
            const newProp: Proposal = {
                id: `PROP-${Math.floor(Math.random() * 10000)}`,
                title: newTitle || `转账至 ${newRecipient.substring(0, 6)}...`,
                amount: Number(newAmount),
                tokenSymbol: 'USDT',
                recipient: newRecipient,
                category: newCategory,
                signatures: 0,
                requiredSignatures: 2,
                status: ProposalStatus.PENDING,
                createdAt: '刚刚',
                initiator: 'Me', // Current user
                initiatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me',
                attachmentName: uploadedFile?.name
            };

            setProposals([newProp, ...proposals]);
            setIsSimulating(false);
            setIsModalOpen(false);

            // Reset form
            setNewRecipient('');
            setNewAmount('');
            setNewTitle('');
            setNewCategory('运营支出');
            setRefHash('');
            setUploadedFile(null);
        }, 1500);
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

            {/* 1. Header & Summary */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white">多签中心 (Multi-Sig)</h2>
                    <p className="text-slate-400 mt-2">协作划转的中央处理器。提案 {"->"} 签名 {"->"} 执行。</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="group px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 transition-all flex items-center space-x-2"
                >
                    <PenTool size={20} />
                    <span>发起新提案</span>
                </button>
            </div>

            {/* 2. Pending My Approval (Important!) */}
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="p-3 bg-orange-500/20 rounded-full text-orange-500">
                        <AlertOctagon size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">待我签名 (1)</h3>
                        <p className="text-sm text-orange-200/70">您有 1 笔高优先级提案需要确认。</p>
                    </div>
                </div>
                <button className="px-4 py-2 bg-orange-500 text-white rounded-lg font-bold text-sm hover:bg-orange-600 transition-colors">
                    立即处理
                </button>
            </div>

            {/* 3. Proposal List */}
            <div className="space-y-4">
                <h3 className="text-slate-400 font-bold text-sm uppercase tracking-wider ml-1">所有提案</h3>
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
                        <div key={proposal.id} className="bg-slate-800 border border-slate-700 rounded-2xl p-6 transition-all hover:border-slate-600 relative overflow-hidden group">
                            <div className="flex flex-col md:flex-row gap-6 items-center">

                                {/* Status Icon */}
                                <div className={`p-3 rounded-full ${proposal.status === ProposalStatus.COMPLETED ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
                                    {proposal.status === ProposalStatus.COMPLETED ? <CheckCircle2 size={24} /> : <Clock size={24} />}
                                </div>

                                {/* Content */}
                                <div className="flex-1 w-full text-center md:text-left">
                                    <div className="flex flex-col md:flex-row items-center md:space-x-3 mb-1 justify-center md:justify-start">
                                        <h3 className="text-xl font-bold text-white">{proposal.title}</h3>
                                        <span className={`text-xs font-bold px-2 py-0.5 rounded border mt-2 md:mt-0 ${tagStyle}`}>
                                            {proposal.category}
                                        </span>
                                    </div>
                                    <div className="text-sm text-slate-400 flex items-center justify-center md:justify-start space-x-2">
                                        <span className="font-mono bg-black/20 px-2 rounded">#{proposal.id}</span>
                                        <span>•</span>
                                        <span>To: {proposal.recipient.substring(0, 8)}...</span>
                                        {proposal.attachmentName && (
                                            <span className="flex items-center text-indigo-400">
                                                <FileText size={12} className="mx-1" /> {proposal.attachmentName}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Progress */}
                                <div className="min-w-[150px] w-full md:w-auto">
                                    <div className="flex justify-between text-xs mb-1 text-slate-400">
                                        <span>签名进度</span>
                                        <span>{proposal.signatures}/{proposal.requiredSignatures}</span>
                                    </div>
                                    <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${proposal.status === ProposalStatus.COMPLETED ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                                            style={{ width: `${(proposal.signatures / proposal.requiredSignatures) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>

                                {/* Amount & Action */}
                                <div className="text-center md:text-right min-w-[120px]">
                                    <div className="text-2xl font-bold text-white">{proposal.amount} <span className="text-sm text-slate-400">{proposal.tokenSymbol}</span></div>

                                    {proposal.status !== ProposalStatus.COMPLETED && (
                                        <button
                                            onClick={() => handleSign(proposal.id)}
                                            disabled={signingId === proposal.id}
                                            className="mt-2 w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-600/20 transition-all active:scale-95"
                                        >
                                            {signingId === proposal.id ? '签名中...' : '签名确认'}
                                        </button>
                                    )}
                                    {proposal.status === ProposalStatus.COMPLETED && (
                                        <div className="mt-2 text-xs text-emerald-400 font-medium">Tx: 0x3a...8f21</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Create Proposal Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
                    <div className="bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl animate-fade-in-up border border-slate-800 my-10 relative">
                        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 sticky top-0 z-10 backdrop-blur-md rounded-t-3xl">
                            <h3 className="text-xl font-bold text-white flex items-center">
                                <PenTool size={20} className="mr-2 text-indigo-500" />
                                发起多签提案
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white"><X size={24} /></button>
                        </div>

                        <form onSubmit={handleCreate} className="p-6 space-y-8">

                            {/* Section 1: Transaction Basics */}
                            <div className="space-y-4">
                                <h4 className="text-sm text-indigo-400 font-bold uppercase tracking-wider flex items-center">
                                    <Wallet size={14} className="mr-2" /> 交易信息
                                </h4>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    {/* Recipient */}
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">接收地址 (Recipient)</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                required
                                                value={newRecipient}
                                                onChange={(e) => setNewRecipient(e.target.value)}
                                                placeholder="0x... 或 ens.eth"
                                                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm"
                                            />
                                            <div className="absolute right-3 top-3 text-green-500">
                                                {newRecipient.length > 5 && <ShieldCheck size={18} />}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Amount */}
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">金额 & 代币</label>
                                        <div className="flex space-x-2">
                                            <input
                                                type="number"
                                                required
                                                value={newAmount}
                                                onChange={(e) => setNewAmount(e.target.value)}
                                                placeholder="0.00"
                                                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
                                            />
                                            <div className="w-24 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0">
                                                USDT
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-slate-800"></div>

                            {/* Section 2: Context & Evidence */}
                            <div className="space-y-4">
                                <h4 className="text-sm text-indigo-400 font-bold uppercase tracking-wider flex items-center">
                                    <FileText size={14} className="mr-2" /> 凭证与关联
                                </h4>

                                {/* Title & Category */}
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="col-span-2">
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">提案标题</label>
                                        <input
                                            type="text"
                                            value={newTitle}
                                            onChange={(e) => setNewTitle(e.target.value)}
                                            placeholder="例如: 支付 10月服务器费用..."
                                            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">分类</label>
                                        <select
                                            value={newCategory}
                                            onChange={(e) => setNewCategory(e.target.value)}
                                            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-3 text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
                                        >
                                            {Object.values(CATEGORY_CONFIGS).map(cat => (
                                                <option key={cat.id} value={cat.label}>{cat.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Hash Link & Upload */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    {/* Reference Hash */}
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">关联交易 Hash / URL (可选)</label>
                                        <div className="relative">
                                            <div className="absolute left-3 top-3.5 text-slate-500"><Hash size={14} /></div>
                                            <input
                                                type="text"
                                                value={refHash}
                                                onChange={(e) => setRefHash(e.target.value)}
                                                placeholder="0x123...abc"
                                                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-3 text-slate-300 text-xs font-mono focus:ring-2 focus:ring-indigo-500 outline-none"
                                            />
                                        </div>
                                    </div>

                                    {/* File Upload Simulation */}
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">附件 / 票据 (可选)</label>
                                        <div
                                            onClick={handleMockUpload}
                                            className={`border border-dashed rounded-xl h-[46px] flex items-center px-4 cursor-pointer transition-all ${uploadedFile ? 'bg-indigo-500/10 border-indigo-500/50' : 'bg-slate-800 border-slate-700 hover:border-slate-500 hover:bg-slate-700/50'}`}
                                        >
                                            {isUploading ? (
                                                <div className="flex items-center text-xs text-slate-400">
                                                    <Loader2 size={14} className="animate-spin mr-2" /> 上传中...
                                                </div>
                                            ) : uploadedFile ? (
                                                <div className="flex items-center justify-between w-full">
                                                    <div className="flex items-center text-xs text-indigo-300 truncate">
                                                        <ImageIcon size={14} className="mr-2 shrink-0" />
                                                        {uploadedFile.name} <span className="text-slate-500 ml-1">({uploadedFile.size})</span>
                                                    </div>
                                                    <button onClick={clearFile} className="text-slate-500 hover:text-red-400"><X size={14} /></button>
                                                </div>
                                            ) : (
                                                <div className="flex items-center text-xs text-slate-500">
                                                    <UploadCloud size={14} className="mr-2" /> 点击上传图片或 PDF
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Simulation Status */}
                            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start space-x-3">
                                <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 shrink-0" />
                                <div>
                                    <p className="text-sm font-bold text-emerald-400">预执行检查通过</p>
                                    <p className="text-xs text-emerald-200/60 mt-1">
                                        该交易未发现安全风险。Gas 预估: 0.0004 ETH。<br />
                                        <span className="opacity-70">附件将自动上传至 IPFS 并生成 Content Hash。</span>
                                    </p>
                                </div>
                            </div>

                            {/* Submit */}
                            <div className="flex items-center space-x-4">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 text-slate-400 font-bold rounded-xl transition-colors"
                                >
                                    取消
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSimulating}
                                    className="flex-[2] bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-indigo-600/20 flex items-center justify-center"
                                >
                                    {isSimulating ? (
                                        <>
                                            <Loader2 size={20} className="mr-2 animate-spin" />
                                            处理中...
                                        </>
                                    ) : (
                                        <>
                                            <span>创建并签名提案</span>
                                            <ArrowRight size={20} className="ml-2" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};

export default MultiSigView;
