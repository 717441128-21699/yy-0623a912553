import { Order, AppealRecord, MonthlyIncome } from '@/types'
import { getMonthKey } from '@/utils'

const today = new Date().toISOString()
const currentMonth = getMonthKey(today)
const lastMonth = getMonthKey(new Date(Date.now() - 30 * 86400000).toISOString())

export const mockOrders: Order[] = [
  {
    id: 'O20240622001',
    customerName: '张女士',
    customerPhoneSuffix: '2341',
    projectName: '热玛吉五代 900发',
    totalAmount: 29800,
    paidTime: today,
    payMethod: '微信支付',
    status: 'pending',
    myRole: '主咨',
    myAmount: 2980,
    createdAt: today,
    monthKey: currentMonth,
    splits: [
      { role: '主咨', name: '李咨询师', ratio: 10, amount: 2980 },
      { role: '协咨', name: '王助理', ratio: 3, amount: 894 },
      { role: '网电', name: '赵客服', ratio: 2, amount: 596 },
      { role: '现场成交', name: '孙主任', ratio: 5, amount: 1490 }
    ]
  },
  {
    id: 'O20240622002',
    customerName: '刘小姐',
    customerPhoneSuffix: '5678',
    projectName: '玻尿酸填充 乔雅登雅致',
    totalAmount: 12800,
    paidTime: new Date(Date.now() - 3600000).toISOString(),
    payMethod: '支付宝',
    status: 'pending',
    myRole: '协咨',
    myAmount: 384,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    monthKey: currentMonth,
    splits: [
      { role: '主咨', name: '陈总监', ratio: 10, amount: 1280 },
      { role: '协咨', name: '李咨询师', ratio: 3, amount: 384 }
    ]
  },
  {
    id: 'O20240622003',
    customerName: '王女士',
    customerPhoneSuffix: '8901',
    projectName: '光子嫩肤 全模式',
    totalAmount: 3980,
    paidTime: new Date(Date.now() - 7200000).toISOString(),
    payMethod: '刷卡',
    status: 'confirmed',
    myRole: '主咨',
    myAmount: 398,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    monthKey: currentMonth,
    splits: [
      { role: '主咨', name: '李咨询师', ratio: 10, amount: 398 },
      { role: '网电', name: '周客服', ratio: 2, amount: 79.6 }
    ]
  },
  {
    id: 'O20240621001',
    customerName: '陈女士',
    customerPhoneSuffix: '3456',
    projectName: '线雕提升 全面部',
    totalAmount: 58000,
    paidTime: new Date(Date.now() - 86400000).toISOString(),
    payMethod: '微信支付',
    status: 'confirmed',
    myRole: '主咨',
    myAmount: 5800,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    monthKey: currentMonth,
    splits: [
      { role: '主咨', name: '李咨询师', ratio: 10, amount: 5800 },
      { role: '现场成交', name: '孙主任', ratio: 5, amount: 2900 }
    ]
  },
  {
    id: 'O20240620001',
    customerName: '赵女士',
    customerPhoneSuffix: '6789',
    projectName: '皮秒祛斑 蜂巢模式',
    totalAmount: 8800,
    paidTime: new Date(Date.now() - 2 * 86400000).toISOString(),
    payMethod: '支付宝',
    status: 'appealing',
    myRole: '主咨',
    myAmount: 880,
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    monthKey: currentMonth,
    splits: [
      { role: '主咨', name: '李咨询师', ratio: 10, amount: 880 },
      { role: '网电', name: '吴客服', ratio: 2, amount: 176 }
    ]
  },
  {
    id: 'O20240619001',
    customerName: '孙女士',
    customerPhoneSuffix: '1234',
    projectName: '水光针 菲洛嘉',
    totalAmount: 5680,
    paidTime: new Date(Date.now() - 3 * 86400000).toISOString(),
    payMethod: '刷卡',
    status: 'confirmed',
    myRole: '协咨',
    myAmount: 170.4,
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    monthKey: currentMonth,
    splits: [
      { role: '主咨', name: '陈总监', ratio: 10, amount: 568 },
      { role: '协咨', name: '李咨询师', ratio: 3, amount: 170.4 }
    ]
  },
  {
    id: 'O20240618001',
    customerName: '周女士',
    customerPhoneSuffix: '4567',
    projectName: '超声炮 全面部',
    totalAmount: 25800,
    paidTime: new Date(Date.now() - 4 * 86400000).toISOString(),
    payMethod: '微信支付',
    status: 'adjusted',
    myRole: '主咨',
    myAmount: 2838,
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    monthKey: currentMonth,
    splits: [
      { role: '主咨', name: '李咨询师', ratio: 11, amount: 2838 },
      { role: '网电', name: '郑客服', ratio: 2, amount: 516 }
    ]
  },
  {
    id: 'O20240615001',
    customerName: '吴女士',
    customerPhoneSuffix: '7890',
    projectName: '双眼皮修复',
    totalAmount: 38000,
    paidTime: new Date(Date.now() - 7 * 86400000).toISOString(),
    payMethod: '刷卡',
    status: 'confirmed',
    myRole: '现场成交',
    myAmount: 1900,
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    monthKey: currentMonth,
    splits: [
      { role: '主咨', name: '陈总监', ratio: 10, amount: 3800 },
      { role: '现场成交', name: '李咨询师', ratio: 5, amount: 1900 }
    ]
  },
  {
    id: 'O20240528001',
    customerName: '郑女士',
    customerPhoneSuffix: '1122',
    projectName: '欧洲之星 Fotona 4D',
    totalAmount: 19800,
    paidTime: new Date(Date.now() - 25 * 86400000).toISOString(),
    payMethod: '支付宝',
    status: 'confirmed',
    myRole: '主咨',
    myAmount: 1980,
    createdAt: new Date(Date.now() - 25 * 86400000).toISOString(),
    monthKey: lastMonth,
    splits: [
      { role: '主咨', name: '李咨询师', ratio: 10, amount: 1980 },
      { role: '协咨', name: '王助理', ratio: 3, amount: 594 }
    ]
  },
  {
    id: 'O20240520001',
    customerName: '冯女士',
    customerPhoneSuffix: '3344',
    projectName: '假体隆胸 曼托',
    totalAmount: 68000,
    paidTime: new Date(Date.now() - 33 * 86400000).toISOString(),
    payMethod: '刷卡',
    status: 'adjusted',
    myRole: '主咨',
    myAmount: 7480,
    createdAt: new Date(Date.now() - 33 * 86400000).toISOString(),
    monthKey: lastMonth,
    splits: [
      { role: '主咨', name: '李咨询师', ratio: 11, amount: 7480 },
      { role: '现场成交', name: '孙主任', ratio: 5, amount: 3400 }
    ]
  },
  {
    id: 'O20240622004',
    customerName: '黄小姐',
    customerPhoneSuffix: '5566',
    projectName: '嗨体祛颈纹',
    totalAmount: 6800,
    paidTime: new Date(Date.now() - 5 * 3600000).toISOString(),
    payMethod: '微信支付',
    status: 'pending',
    myRole: '主咨',
    myAmount: 680,
    createdAt: new Date(Date.now() - 5 * 3600000).toISOString(),
    monthKey: currentMonth,
    splits: [
      { role: '主咨', name: '李咨询师', ratio: 10, amount: 680 }
    ]
  },
  {
    id: 'O20240621002',
    customerName: '林女士',
    customerPhoneSuffix: '7788',
    projectName: '少女针 伊妍仕',
    totalAmount: 18800,
    paidTime: new Date(Date.now() - 30 * 3600000).toISOString(),
    payMethod: '支付宝',
    status: 'pending',
    myRole: '网电',
    myAmount: 376,
    createdAt: new Date(Date.now() - 30 * 3600000).toISOString(),
    monthKey: currentMonth,
    splits: [
      { role: '主咨', name: '陈总监', ratio: 10, amount: 1880 },
      { role: '网电', name: '李咨询师', ratio: 2, amount: 376 },
      { role: '现场成交', name: '孙主任', ratio: 5, amount: 940 }
    ]
  }
]

export const mockPendingOrders = mockOrders.filter(o => o.status === 'pending')

export const mockAppeals: AppealRecord[] = [
  {
    id: 'A20240620001',
    orderId: 'O20240620001',
    customerName: '赵女士',
    projectName: '皮秒祛斑 蜂巢模式',
    reason: '客户归属有误',
    description: '该客户是我在5月就跟进的老客户复购，网电不应分成，全部应归主咨所有',
    evidenceUrls: [
      'https://picsum.photos/id/103/750/1000',
      'https://picsum.photos/id/119/750/1000'
    ],
    status: 'processing',
    currentHandler: '王主管',
    createTime: new Date(Date.now() - 2 * 86400000 + 3600000).toISOString(),
    timeline: [
      {
        time: new Date(Date.now() - 2 * 86400000 + 3600000).toISOString(),
        action: '提交申诉',
        operator: '李咨询师'
      },
      {
        time: new Date(Date.now() - 2 * 86400000 + 7200000).toISOString(),
        action: '已受理',
        operator: '系统',
        note: '已分配至王主管处理'
      }
    ]
  },
  {
    id: 'A20240618001',
    orderId: 'O20240618001',
    customerName: '周女士',
    projectName: '超声炮 全面部',
    reason: '比例不符',
    description: '该单为大金额订单，按照部门规定主咨提成应为11%，系统初始按10%计算',
    evidenceUrls: [
      'https://picsum.photos/id/220/750/1000'
    ],
    status: 'approved',
    currentHandler: '王主管',
    createTime: new Date(Date.now() - 4 * 86400000).toISOString(),
    handleTime: new Date(Date.now() - 3 * 86400000).toISOString(),
    handleNote: '情况属实，已调整主咨比例至11%，差额已补',
    timeline: [
      {
        time: new Date(Date.now() - 4 * 86400000).toISOString(),
        action: '提交申诉',
        operator: '李咨询师'
      },
      {
        time: new Date(Date.now() - 4 * 86400000 + 3600000).toISOString(),
        action: '已受理',
        operator: '系统',
        note: '已分配至王主管处理'
      },
      {
        time: new Date(Date.now() - 3 * 86400000).toISOString(),
        action: '申诉通过',
        operator: '王主管',
        note: '情况属实，已调整主咨比例至11%，差额已补'
      }
    ]
  },
  {
    id: 'A20240610001',
    orderId: 'O20240610001',
    customerName: '何女士',
    projectName: '热拉提 Plus',
    reason: '漏算复购',
    description: '',
    evidenceUrls: [],
    status: 'rejected',
    currentHandler: '王主管',
    createTime: new Date(Date.now() - 12 * 86400000).toISOString(),
    handleTime: new Date(Date.now() - 10 * 86400000).toISOString(),
    handleNote: '经核实，该客户为首次到店消费，不符合复购政策',
    timeline: [
      {
        time: new Date(Date.now() - 12 * 86400000).toISOString(),
        action: '提交申诉',
        operator: '李咨询师'
      },
      {
        time: new Date(Date.now() - 12 * 86400000 + 3600000).toISOString(),
        action: '已受理',
        operator: '系统'
      },
      {
        time: new Date(Date.now() - 10 * 86400000).toISOString(),
        action: '申诉驳回',
        operator: '王主管',
        note: '经核实，该客户为首次到店消费，不符合复购政策'
      }
    ]
  }
]

export const mockMonthlyIncomes: MonthlyIncome[] = [
  {
    month: currentMonth,
    lockedAmount: 9494.4,
    pendingAmount: 4434,
    totalAmount: 13928.4,
    orderCount: 10,
    adjustments: [
      {
        id: 'ADJ001',
        time: new Date(Date.now() - 3 * 86400000).toISOString(),
        reason: '申诉通过-比例调整',
        delta: 258,
        note: '超声炮订单主咨比例由10%调整至11%'
      }
    ]
  },
  {
    month: lastMonth,
    lockedAmount: 17054,
    pendingAmount: 0,
    totalAmount: 17054,
    orderCount: 8,
    adjustments: [
      {
        id: 'ADJ002',
        time: new Date(Date.now() - 28 * 86400000).toISOString(),
        reason: '申诉通过-复购补算',
        delta: 680,
        note: '假体隆胸订单复购奖励'
      },
      {
        id: 'ADJ003',
        time: new Date(Date.now() - 26 * 86400000).toISOString(),
        reason: '月底调整-客户归属',
        delta: -320,
        note: '客户归属调整至其他咨询师'
      }
    ]
  }
]

export const appealReasons: Array<'客户归属有误' | '比例不符' | '漏算复购' | '其他'> = [
  '客户归属有误',
  '比例不符',
  '漏算复购',
  '其他'
]
