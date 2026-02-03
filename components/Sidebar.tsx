import React from 'react';
import { 
  Activity,       // For Flow/Transactions
  Wallet,         // For Accounts
  NotebookPen,    // For Quick Notes (SuiXingJi)
  PenTool,        // For MultiSig
  UserCircle,     // For Profile
  Settings, 
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const menuItems = [
    { id: 'flow', label: '流水 (Flow)', icon: Activity, desc: '账实合一' },
    { id: 'accounts', label: '账户 (Accounts)', icon: Wallet, desc: '多链资产' },
    { id: 'notes', label: '随心记 (Notes)', icon: NotebookPen, desc: '意向备忘' },
    { id: 'multisig', label: '多签 (Multi-Sig)', icon: PenTool, desc: '协作划转' },
    { id: 'profile', label: '我的 (Profile)', icon: UserCircle, desc: '权限设置' },
  ];

  return (
    <div className="w-64 h-screen bg-slate-950 border-r border-slate-800 flex flex-col fixed left-0 top-0 z-20 shadow-2xl">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <span className="text-white font-bold text-lg">W</span>
        </div>
        <span className="text-xl font-bold text-white tracking-tight">Web3 随心记</span>
      </div>

      <nav className="flex-1 px-4 space-y-3 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/50"></div>}
              <Icon size={20} className={`${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
              <div className="flex flex-col items-start">
                  <span className={`font-medium ${isActive ? 'font-bold' : ''}`}>{item.label}</span>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-white transition-colors">
          <Settings size={20} />
          <span>全局设置</span>
        </button>
        <button className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:text-red-300 transition-colors">
          <LogOut size={20} />
          <span>安全登出</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
