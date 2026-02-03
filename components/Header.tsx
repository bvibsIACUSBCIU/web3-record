import React from 'react';
import { Bell, ChevronDown, Wallet } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10 ml-64">
      <div className="flex items-center space-x-4">
        <div className="px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-xs font-medium text-yellow-500">
          BSC 主网
        </div>
        <div className="h-4 w-[1px] bg-slate-700"></div>
        <span className="text-sm text-slate-400">金库地址: 0x71C...9A21</span>
      </div>

      <div className="flex items-center space-x-6">
        <button className="relative text-slate-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 transition-colors rounded-full px-4 py-2 cursor-pointer border border-slate-700">
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">
            JD
          </div>
          <span className="text-sm font-medium text-white">JohnDoe.eth</span>
          <ChevronDown size={14} className="text-slate-400" />
        </div>
        
        <button className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-600/20">
          <Wallet size={16} />
          <span>已连接</span>
        </button>
      </div>
    </header>
  );
};

export default Header;