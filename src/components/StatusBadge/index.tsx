import React from 'react'
import { View, Text } from '@tarojs/components'
import classnames from 'classnames'
import styles from './index.module.scss'

interface StatusBadgeProps {
  status: string
  text?: string
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, text }) => {
  const statusTextMap: Record<string, string> = {
    pending: '待确认',
    confirmed: '已确认',
    appealing: '申诉中',
    adjusted: '已调整',
    processing: '处理中',
    approved: '已通过',
    rejected: '已驳回'
  }
  return (
    <View className={classnames(styles.statusBadge, styles[status])}>
      <Text>{text || statusTextMap[status] || status}</Text>
    </View>
  )
}

export default StatusBadge
