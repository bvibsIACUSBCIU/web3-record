import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Download, ExternalLink } from 'lucide-react';
import { CHART_DATA, MOCK_TRANSACTIONS } from '../constants';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042'];

const AuditView: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-fade-in h-full overflow-y-auto">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white">财务审计报表</h2>
          <p className="text-slate-400 mt-2">实时查看国库支出明细与链上凭证。</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-slate-800 text-white rounded-lg border border-slate-700 hover:bg-slate-700 transition-colors">
            <Download size={16} />
            <span>导出 CSV 报表</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Expenditure Chart */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 lg:col-span-1 min-h-[300px]">
            <h3 className="text-lg font-bold text-white mb-4">支出占比 (按科目)</h3>
            <div className="h-[250px] w-full">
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
            </div>
            <div className="flex justify-center space-x-4 mt-2">
                {CHART_DATA.map((entry, index) => (
                    <div key={index} className="flex items-center space-x-1">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                        <span className="text-xs text-slate-400">{entry.name}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Monthly Flow Chart */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 lg:col-span-2 min-h-[300px]">
            <h3 className="text-lg font-bold text-white mb-4">月度资金流速 (Burn Rate)</h3>
            <div className="h-[250px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                    data={[
                        { name: '8月', in: 40000, out: 24000 },
                        { name: '9月', in: 30000, out: 13980 },
                        { name: '10月', in: 20000, out: 58000 }, // High burn example
                    ]}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip cursor={{fill: '#334155'}} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} />
                        <Bar dataKey="out" fill="#f87171" name="流出" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="in" fill="#34d399" name="流入" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>

      {/* Proof Table */}
      <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-700">
             <h3 className="text-lg font-bold text-white">不可篡改凭证记录 (Immutable Record)</h3>
        </div>
        <table className="w-full text-left">
            <thead className="bg-slate-900/50 text-xs uppercase text-slate-500 font-medium">
                <tr>
                    <th className="px-6 py-4">交易 ID</th>
                    <th className="px-6 py-4">财务科目</th>
                    <th className="px-6 py-4">IPFS 元数据</th>
                    <th className="px-6 py-4">链上证明 (Tx Hash)</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-700 text-sm">
                {MOCK_TRANSACTIONS.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-700/30">
                        <td className="px-6 py-4 text-white font-mono">{tx.id}</td>
                        <td className="px-6 py-4 text-slate-300">{tx.category}</td>
                        <td className="px-6 py-4">
                            <span className="flex items-center text-blue-400 hover:text-blue-300 cursor-pointer">
                                ipfs://Qm...{tx.hash.substring(2,6)} <ExternalLink size={12} className="ml-1" />
                            </span>
                        </td>
                        <td className="px-6 py-4">
                            <a href="#" className="flex items-center text-indigo-400 hover:text-indigo-300">
                                {tx.hash} <ExternalLink size={12} className="ml-1" />
                            </a>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditView;