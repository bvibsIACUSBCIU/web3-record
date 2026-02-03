import { Asset, ChainId, Proposal, ProposalStatus, Transaction, CategoryConfig, QuickNote } from './types';

// Categories
export const CATEGORY_CONFIGS: Record<string, CategoryConfig> = {
  '市场推广': { id: 'marketing', label: '市场推广', color: 'pink', iconName: 'Megaphone' },
  '薪资人力': { id: 'payroll', label: '薪资人力', color: 'blue', iconName: 'Users' },
  '运营支出': { id: 'ops', label: '运营支出', color: 'slate', iconName: 'Server' },
  '流动性做市': { id: 'liquidity', label: '流动性做市', color: 'indigo', iconName: 'Droplets' },
  'Gas费': { id: 'gas', label: 'Gas 消耗', color: 'orange', iconName: 'Fuel' },
  '投资收益': { id: 'invest', label: '投资收益', color: 'emerald', iconName: 'TrendingUp' },
  '空投交互': { id: 'airdrop', label: '空投交互', color: 'purple', iconName: 'Gift' },
  '待定事项': { id: 'todo', label: '待定事项', color: 'gray', iconName: 'StickyNote' },
};

// 随心记 Mock Data
export const MOCK_NOTES: QuickNote[] = [
  { id: 'NOTE-001', content: '下周需支付审计公司 CertiK 尾款，记得索要发票', estimatedAmount: 15000, token: 'USDT', category: '运营支出', status: 'Draft', createdAt: '2小时前' },
  { id: 'NOTE-002', content: '本月服务器扩容计划，预计增加 3 台节点', estimatedAmount: 600, token: 'USDT', category: '运营支出', status: 'Draft', createdAt: '昨天' },
  { id: 'NOTE-003', content: '收到幣安 Labs 投资意向款', estimatedAmount: 500000, token: 'BUSD', category: '投资收益', status: 'Converted', createdAt: '3天前' },
];

// Accounts / Assets
export const MOCK_ASSETS: Asset[] = [
  {
    chain: ChainId.BSC,
    address: '0x71C...9A21',
    name: 'Alpha DAO 多签金库',
    type: 'SAFE',
    totalUsd: 1245000,
    tokens: [
      { symbol: 'BNB', balance: 145.2, price: 320, logo: 'B' },
      { symbol: 'USDT', balance: 54000, price: 1, logo: 'U' },
    ]
  },
  {
    chain: ChainId.ARB,
    address: '0xMe...Wallet',
    name: '我的个人钱包',
    type: 'EOA',
    totalUsd: 5200,
    tokens: [
      { symbol: 'ETH', balance: 2.5, price: 2300, logo: 'E' },
      { symbol: 'ARB', balance: 1250, price: 1.2, logo: 'A' },
    ]
  }
];

export const INITIAL_PROPOSALS: Proposal[] = [
  {
    id: 'PROP-1024',
    title: '支付 KOL @CryptoNinja 推广费',
    amount: 5000,
    tokenSymbol: 'USDT',
    recipient: '0xAb5...9912',
    category: '市场推广',
    attachmentName: 'invoice_v1.pdf',
    signatures: 1,
    requiredSignatures: 2,
    status: ProposalStatus.PENDING,
    createdAt: '10:30',
    initiator: 'Alice',
    initiatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice'
  },
  {
    id: 'PROP-1023',
    title: '10月核心开发薪资 (Batch)',
    amount: 12.5,
    tokenSymbol: 'ETH',
    recipient: '0xPay...Roll',
    category: '薪资人力',
    attachmentName: 'payroll_oct.csv',
    signatures: 2,
    requiredSignatures: 2,
    status: ProposalStatus.COMPLETED,
    createdAt: '昨天',
    initiator: 'Bob',
    initiatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob'
  },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'tx1', hash: '0x12...ab', date: '今天', time: '14:20', type: 'Out', category: '市场推广', amount: '-5,000 USDT', status: '已确认', note: 'KOL 结款', accountType: 'SAFE' },
  { id: 'tx2', hash: '0x45...de', date: '昨天', time: '09:00', type: 'In', category: '投资收益', amount: '+100 BNB', status: '已确认', note: 'PancakeSwap 分红', accountType: 'SAFE' },
  { id: 'tx3', hash: '0x78...gh', date: '昨天', time: '08:55', type: 'Out', category: '薪资人力', amount: '-12.5 ETH', status: '已确认', note: '工资分发', accountType: 'SAFE' },
  { id: 'tx_me1', hash: '0xaa...bb', date: '3天前', time: '11:00', type: 'Out', category: 'Gas费', amount: '-0.01 ETH', status: '已确认', note: '个人交互', accountType: 'EOA' },
];

export const CHART_DATA = [
  { name: '薪资人力', value: 45000, color: '#3b82f6' },
  { name: '市场推广', value: 15000, color: '#ec4899' },
  { name: '运营支出', value: 8000, color: '#64748b' },
  { name: '流动性', value: 22000, color: '#6366f1' },
];
