import React from 'react'
import { View, Text } from '@tarojs/components'
import { RoleSplit } from '@/types'
import { formatAmount } from '@/utils'
import styles from './index.module.scss'

interface SplitDetailProps {
  splits: RoleSplit[]
  title?: string
}

const SplitDetail: React.FC<SplitDetailProps> = ({ splits, title = '拆分明细' }) => {
  const total = splits.reduce((sum, s) => sum + s.amount, 0)

  return (
    <View className={styles.splitDetail}>
      <Text className={styles.sectionTitle}>{title}</Text>
      <View className={styles.splitList}>
        {splits.map((split, idx) => (
          <View className={styles.splitItem} key={idx}>
            <View className={styles.roleInfo}>
              <View className={styles.roleTag}>
                <Text>{split.role}</Text>
              </View>
              <Text className={styles.personName}>{split.name}</Text>
            </View>
            <View className={styles.splitInfo}>
              <Text className={styles.amount}>{formatAmount(split.amount)}</Text>
              <Text className={styles.ratio}>占比 {split.ratio}%</Text>
            </View>
          </View>
        ))}
      </View>
      <View className={styles.totalRow}>
        <Text className={styles.label}>参与分成合计</Text>
        <Text className={styles.totalAmount}>{formatAmount(total)}</Text>
      </View>
    </View>
  )
}

export default SplitDetail
