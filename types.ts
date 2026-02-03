export enum ChainId {
  BSC = 'BSC 主网',
  ARB = 'Arbitrum One',
  OP = 'Optimism',
  ETH = 'Ethereum'
}

export enum ProposalStatus {
  PENDING = '待签名',
  EXECUTING = '执行中',
  COMPLETED = '已完成',
  REJECTED = '已拒绝'
}

export interface Token {
  symbol: string;
  balance: number;
  price: number;
  logo: string;
}

export interface Asset {
  chain: ChainId;
  address: string;
  name: string; // "Personal" or "Treasury"
  type: 'EOA' | 'SAFE'; 
  tokens: Token[];
  totalUsd: number;
}

export interface CategoryConfig {
  id: string;
  label: string;
  color: string;
  iconName: string;
}

export interface QuickNote {
  id: string;
  content: string;
  estimatedAmount?: number;
  token?: string;
  category: string;
  status: 'Draft' | 'Converted'; // Draft: 意向, Converted: 已转提案
  createdAt: string;
}

export interface Proposal {
  id: string;
  title: string;
  amount: number;
  tokenSymbol: string;
  recipient: string;
  category: string;
  attachmentName?: string;
  signatures: number;
  requiredSignatures: number;
  status: ProposalStatus;
  createdAt: string;
  initiator: string;
  initiatorAvatar?: string;
  linkedNoteId?: string; // Link back to QuickNote
}

export interface Transaction {
  id: string;
  hash: string;
  date: string;
  time: string;
  type: 'In' | 'Out';
  category: string;
  amount: string;
  status: '已确认' | '处理中';
  note?: string;
  accountType: 'EOA' | 'SAFE'; // To filter by account
}
