import React, { useState } from 'react';
import { StickyNote, ArrowRight, Plus, Calendar, Coins, Archive, Trash2, X, Loader2, ChevronRight } from 'lucide-react';
import { MOCK_NOTES, CATEGORY_CONFIGS } from '../constants';
import { QuickNote } from '../types';

const NotesView: React.FC = () => {
  const [notes, setNotes] = useState<QuickNote[]>(MOCK_NOTES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  // Form State
  const [newContent, setNewContent] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState('待定事项');

  const handleConvert = (id: string) => {
      // Logic to open proposal modal would go here
      alert("正在唤起多签提案创建窗口...");
      setNotes(notes.map(n => n.id === id ? { ...n, status: 'Converted' } : n));
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSimulating(true);

    setTimeout(() => {
        const newNote: QuickNote = {
            id: `NOTE-${Math.floor(Math.random() * 10000)}`,
            content: newContent,
            estimatedAmount: newAmount ? Number(newAmount) : undefined,
            token: 'USDT',
            category: newCategory,
            status: 'Draft',
            createdAt: '刚刚'
        };

        setNotes([newNote, ...notes]);
        setIsSimulating(false);
        setIsModalOpen(false);
        
        // Reset Form
        setNewContent('');
        setNewAmount('');
        setNewCategory('待定事项');
    }, 1000);
  };

  return (
    <div className="p-6 lg:p-10 space-y-8 animate-fade-in max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">随心记 (Notes)</h2>
          <p className="text-slate-400 mt-2">记录链下财务意向，一键转为链上执行提案。</p>
        </div>
        <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg shadow-indigo-500/20 font-bold transition-all"
        >
            <Plus size={20} />
            <span>记一笔</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
            <div key={note.id} className={`group flex flex-col justify-between rounded-2xl p-6 border transition-all hover:-translate-y-1 ${note.status === 'Converted' ? 'bg-slate-900/50 border-slate-800 opacity-60' : 'bg-slate-800 border-slate-700 hover:border-indigo-500/50 hover:shadow-xl'}`}>
                <div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center space-x-2">
                            <StickyNote size={18} className={note.status === 'Converted' ? 'text-slate-600' : 'text-yellow-500'} />
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{note.category}</span>
                        </div>
                        {note.status === 'Converted' && (
                            <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded">已归档</span>
                        )}
                    </div>
                    <p className={`text-lg font-medium mb-4 leading-snug ${note.status === 'Converted' ? 'text-slate-500 line-through' : 'text-slate-100'}`}>
                        {note.content}
                    </p>
                    {note.estimatedAmount && (
                        <div className="flex items-center text-slate-400 text-sm font-mono bg-black/20 p-2 rounded-lg w-fit">
                            <Coins size={14} className="mr-2"/>
                            预估: {note.estimatedAmount} {note.token}
                        </div>
                    )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-700/50 flex justify-between items-center">
                    <span className="text-xs text-slate-500 flex items-center">
                        <Calendar size={12} className="mr-1"/> {note.createdAt}
                    </span>
                    
                    {note.status !== 'Converted' ? (
                         <button 
                            onClick={() => handleConvert(note.id)}
                            className="text-sm font-bold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1 group-hover:underline"
                         >
                             <span>去支付/执行</span>
                             <ArrowRight size={14} />
                         </button>
                    ) : (
                        <div className="flex space-x-2">
                             <button className="text-slate-600 hover:text-red-400"><Trash2 size={16}/></button>
                             <button className="text-slate-600 hover:text-slate-400"><Archive size={16}/></button>
                        </div>
                    )}
                </div>
            </div>
        ))}

        {/* Placeholder for 'Add New' */}
        <button 
            onClick={() => setIsModalOpen(true)}
            className="border-2 border-dashed border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-600 hover:text-slate-400 hover:border-slate-600 transition-colors h-full min-h-[200px]"
        >
            <Plus size={40} className="mb-2 opacity-50"/>
            <span className="font-medium">新建备忘</span>
        </button>
      </div>

      {/* New Note Modal */}
      {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
              <div className="bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up border border-slate-800">
                  <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                      <h3 className="text-xl font-bold text-white flex items-center">
                          <StickyNote size={20} className="mr-2 text-yellow-500"/>
                          记一笔意向
                      </h3>
                      <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white"><X size={24}/></button>
                  </div>

                  <form onSubmit={handleCreate} className="p-6 space-y-6">
                      
                      {/* Content Input */}
                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">备忘内容</label>
                          <textarea 
                              required
                              value={newContent}
                              onChange={(e) => setNewContent(e.target.value)}
                              placeholder="例如：下周需要支付 AWS 服务器续费，大约 2000 U..." 
                              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none h-32 leading-relaxed"
                          />
                      </div>

                      {/* Amount & Token (Optional) */}
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">预估金额 (可选)</label>
                              <input 
                                  type="number" 
                                  value={newAmount}
                                  onChange={(e) => setNewAmount(e.target.value)}
                                  placeholder="0.00" 
                                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white font-mono focus:ring-2 focus:ring-indigo-500 outline-none"
                              />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">代币单位</label>
                              <div className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-400 flex items-center justify-between">
                                  <span className="font-bold">USDT</span>
                                  <span className="text-xs bg-slate-700 px-2 py-1 rounded">默认</span>
                              </div>
                          </div>
                      </div>

                      {/* Category */}
                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">归类</label>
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

                      {/* Submit */}
                      <button 
                        type="submit" 
                        disabled={isSimulating}
                        className="w-full bg-white hover:bg-slate-200 text-slate-900 font-bold py-4 rounded-xl transition-colors shadow-lg flex items-center justify-center"
                      >
                          {isSimulating ? (
                              <>
                                <Loader2 size={20} className="mr-2 animate-spin"/>
                                保存中...
                              </>
                          ) : (
                              <>
                                <span>保存备忘</span>
                                <ChevronRight size={20} className="ml-2"/>
                              </>
                          )}
                      </button>
                  </form>
              </div>
          </div>
      )}
    </div>
  );
};

export default NotesView;
