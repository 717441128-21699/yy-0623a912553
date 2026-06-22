export interface RoleSplit {
  role: '主咨' | '协咨' | '网电' | '现场成交'
  name: string
  ratio: number
  amount: number
}

export interface Order {
  id: string
  customerName: string
  customerPhoneSuffix: string
  projectName: string
  totalAmount: number
  paidTime: string
  payMethod: string
  status: 'pending' | 'confirmed' | 'appealing' | 'adjusted'
  splits: RoleSplit[]
  myRole: RoleSplit['role']
  myAmount: number
  createdAt: string
  monthKey: string
}

export type AppealReason = '客户归属有误' | '比例不符' | '漏算复购' | '其他'

export interface AppealRecord {
  id: string
  orderId: string
  customerName: string
  projectName: string
  reason: AppealReason
  description: string
  evidenceUrls: string[]
  status: 'processing' | 'approved' | 'rejected'
  currentHandler: string
  createTime: string
  handleTime?: string
  handleNote?: string
  timeline: {
    time: string
    action: string
    operator: string
    note?: string
  }[]
}

export interface MonthlyIncome {
  month: string
  lockedAmount: number
  pendingAmount: number
  totalAmount: number
  orderCount: number
  adjustments: {
    id: string
    time: string
    reason: string
    delta: number
    note: string
  }[]
}
