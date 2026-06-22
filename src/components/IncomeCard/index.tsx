import React from 'react'
import { View, Text } from '@tarojs/components'
import { MonthlyIncome } from '@/types'
import { formatAmount, formatMonth } from '@/utils'
import styles from './index.module.scss'

interface IncomeCardProps {
  income: MonthlyIncome
}

const IncomeCard: React.FC<IncomeCardProps> = ({ income }) => {
  return (
    <View className={styles.incomeCard}>
      <View className={styles.cardHeader}>
        <Text className={styles.monthLabel}>{formatMonth(income.month)}</Text>
        <Text className={styles.orderCount}>{income.orderCount} 单</Text>
      </View>

      <View className={styles.totalSection}>
        <Text className={styles.totalLabel}>预估总收入</Text>
        <Text className={styles.totalAmount}>{formatAmount(income.totalAmount)}</Text>
      </View>

      <View className={styles.splitRow}>
        <View className={styles.splitCol}>
          <Text className={styles.label}>已锁定</Text>
          <Text className={styles.amount}>{formatAmount(income.lockedAmount)}</Text>
        </View>
        <View className={styles.splitCol}>
          <Text className={styles.label}>待审核</Text>
          <Text className={styles.amount}>{formatAmount(income.pendingAmount)}</Text>
        </View>
      </View>
    </View>
  )
}

export default IncomeCard
