import React, { useState, useMemo } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro, { usePullDownRefresh } from '@tarojs/taro'
import dayjs from 'dayjs'
import { Order } from '@/types'
import { mockOrders } from '@/data/mock'
import { formatAmount, getMonthKey } from '@/utils'
import OrderCard from '@/components/OrderCard'
import styles from './index.module.scss'

const TodayPage: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false)

  const todayOrders = useMemo(() => {
    const today = dayjs().format('YYYY-MM-DD')
    return mockOrders.filter(o => dayjs(o.paidTime).format('YYYY-MM-DD') === today)
  }, [])

  const totalAmount = useMemo(() => {
    return todayOrders.reduce((sum, o) => sum + o.myAmount, 0)
  }, [todayOrders])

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
      <View className={styles.summaryCard}>
        <View className={styles.summaryRow}>
          <View className={styles.left}>
            <Text className={styles.label}>今日我的提成</Text>
            <Text className={styles.amount}>{formatAmount(totalAmount)}</Text>
          </View>
          <View className={styles.right}>
            <Text className={styles.orderCount}>{todayOrders.length}</Text>
            <Text className={styles.orderLabel}>成交单数</Text>
          </View>
        </View>
        <Text className={styles.tipText}>
          💡 请在本月底前确认所有订单，如有异议请及时申诉
        </Text>
      </View>

      <View className={styles.sectionTitle}>
        <Text>今日订单</Text>
        <Text className={styles.count}>共 {todayOrders.length} 单</Text>
      </View>

      {todayOrders.length > 0 ? (
        todayOrders.map(order => (
          <OrderCard order={order} key={order.id} />
        ))
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>📋</Text>
          <Text className={styles.emptyText}>今日暂无成交订单</Text>
        </View>
      )}
    </ScrollView>
  )
}

export default TodayPage
