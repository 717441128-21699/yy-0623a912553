import dayjs from 'dayjs'

export const formatAmount = (amount: number): string => {
  return `¥${amount.toFixed(2)}`
}

export const formatTime = (time: string): string => {
  return dayjs(time).format('MM-DD HH:mm')
}

export const formatFullTime = (time: string): string => {
  return dayjs(time).format('YYYY-MM-DD HH:mm:ss')
}

export const formatDate = (time: string): string => {
  return dayjs(time).format('YYYY年MM月DD日')
}

export const formatMonth = (month: string): string => {
  return dayjs(month + '-01').format('YYYY年MM月')
}

export const getMonthKey = (date?: string): string => {
  return dayjs(date).format('YYYY-MM')
}

export const maskPhone = (suffix: string): string => {
  return `****${suffix}`
}

export const statusTextMap: Record<string, string> = {
  pending: '待确认',
  confirmed: '已确认',
  appealing: '申诉中',
  adjusted: '已调整'
}

export const appealStatusTextMap: Record<string, string> = {
  processing: '处理中',
  approved: '已通过',
  rejected: '已驳回'
}
