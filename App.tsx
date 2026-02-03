import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FlowView from './views/FlowView';
import AccountsView from './views/AccountsView';
import NotesView from './views/NotesView';
import MultiSigView from './views/MultiSigView';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('flow');

  const renderContent = () => {
    switch (activeView) {
      case 'flow':
        return <FlowView />;
      case 'accounts':
        return <AccountsView />;
      case 'notes':
        return <NotesView />;
      case 'multisig':
        return <MultiSigView />;
      case 'profile':
        return <div className="p-10 text-center text-slate-500 italic">个人中心 (Profile) - 演示版暂未开放</div>;
      default:
        return <FlowView />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <div className="ml-64 flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-950 relative">
             {/* Gradient Background Effect */}
             <div className="absolute top-0 left-0 w-full h-96 bg-indigo-900/10 blur-[120px] pointer-events-none rounded-full -translate-y-1/2"></div>
             
             {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
