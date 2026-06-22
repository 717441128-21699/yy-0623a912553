import React, { useState, useMemo } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro, { usePullDownRefresh } from '@tarojs/taro'
import classnames from 'classnames'
import { mockMonthlyIncomes } from '@/data/mock'
import { formatAmount, formatMonth, formatDate } from '@/utils'
import IncomeCard from '@/components/IncomeCard'
import styles from './index.module.scss'

const IncomePage: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState(mockMonthlyIncomes[0]?.month || '')
  const [refreshing, setRefreshing] = useState(false)

  const currentIncome = useMemo(() => {
    return mockMonthlyIncomes.find(m => m.month === selectedMonth) || mockMonthlyIncomes[0]
  }, [selectedMonth])

  usePullDownRefresh(() => {
    setRefreshing(true)
    setTimeout(() => {
      setRefreshing(false)
      Taro.stopPullDownRefresh()
      Taro.showToast({ title: '刷新成功', icon: 'success' })
    }, 800)
  })

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.monthTabs}>
        {mockMonthlyIncomes.map(m => (
          <View
            key={m.month}
            className={classnames(styles.tabItem, selectedMonth === m.month && styles.active)}
            onClick={() => setSelectedMonth(m.month)}
          >
            <Text>{formatMonth(m.month)}</Text>
          </View>
        ))}
      </View>

      {currentIncome && <IncomeCard income={currentIncome} />}

      <View className={styles.adjustSection}>
        <View className={styles.sectionTitle}>
          <Text>调整记录</Text>
          <Text className={styles.tip}>可查看每次调整的原因</Text>
        </View>

        {currentIncome?.adjustments && currentIncome.adjustments.length > 0 ? (
          <View className={styles.adjustList}>
            {currentIncome.adjustments.map(adj => (
              <View className={styles.adjustItem} key={adj.id}>
                <View className={styles.adjustHeader}>
                  <Text className={styles.reason}>{adj.reason}</Text>
                  <Text className={classnames(
                    styles.delta,
                    adj.delta >= 0 ? styles.positive : styles.negative
                  )}>
                    {adj.delta >= 0 ? '+' : ''}{formatAmount(adj.delta)}
                  </Text>
                </View>
                <Text className={styles.note}>{adj.note}</Text>
                <Text className={styles.time}>{formatDate(adj.time)}</Text>
              </View>
            ))}
          </View>
        ) : (
          <View className={styles.emptyAdjust}>
            <Text className={styles.icon}>📋</Text>
            <Text className={styles.text}>本月暂无调整记录</Text>
          </View>
        )}
      </View>
    </ScrollView>
  )
}

export default IncomePage
