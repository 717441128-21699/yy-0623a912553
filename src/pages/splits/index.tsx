import React, { useState, useMemo } from 'react'
import { View, Text, ScrollView, Picker } from '@tarojs/components'
import Taro, { usePullDownRefresh } from '@tarojs/taro'
import classnames from 'classnames'
import dayjs from 'dayjs'
import { mockOrders, mockMonthlyIncomes } from '@/data/mock'
import { formatMonth, getMonthKey } from '@/utils'
import SearchBar from '@/components/SearchBar'
import OrderCard from '@/components/OrderCard'
import styles from './index.module.scss'

type FilterType = 'all' | 'pending' | 'confirmed' | 'appealing' | 'adjusted'

const filterOptions: { key: FilterType; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '待确认' },
  { key: 'confirmed', label: '已确认' },
  { key: 'appealing', label: '申诉中' },
  { key: 'adjusted', label: '已调整' }
]

const SplitsPage: React.FC = () => {
  const [keyword, setKeyword] = useState('')
  const [filter, setFilter] = useState<FilterType>('all')
  const [selectedMonth, setSelectedMonth] = useState(getMonthKey())
  const [refreshing, setRefreshing] = useState(false)

  const monthOptions = useMemo(() => {
    return mockMonthlyIncomes.map(m => m.month)
  }, [])

  const filteredOrders = useMemo(() => {
    let list = mockOrders.filter(o => o.monthKey === selectedMonth)
    if (filter !== 'all') {
      list = list.filter(o => o.status === filter)
    }
    if (keyword.trim()) {
      const kw = keyword.trim().toLowerCase()
      list = list.filter(o =>
        o.customerName.toLowerCase().includes(kw) ||
        o.customerPhoneSuffix.includes(kw)
      )
    }
    return list.sort((a, b) => new Date(b.paidTime).getTime() - new Date(a.paidTime).getTime())
  }, [keyword, filter, selectedMonth])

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
      <View className={styles.searchWrap}>
        <SearchBar
          placeholder="搜索客户昵称或手机号后四位"
          value={keyword}
          onChange={setKeyword}
        />
      </View>

      <View className={styles.filterTabs}>
        {filterOptions.map(opt => (
          <View
            key={opt.key}
            className={classnames(styles.tabItem, filter === opt.key && styles.active)}
            onClick={() => setFilter(opt.key)}
          >
            <Text>{opt.label}</Text>
          </View>
        ))}
      </View>

      <Picker
        mode='selector'
        range={monthOptions.map(m => formatMonth(m))}
        value={monthOptions.indexOf(selectedMonth)}
        onChange={(e: any) => setSelectedMonth(monthOptions[e.detail.value])}
      >
        <View className={styles.monthFilter}>
          <Text className={styles.label}>月份筛选</Text>
          <View className={styles.monthPicker}>
            <Text>{formatMonth(selectedMonth)}</Text>
            <Text className={styles.arrow}>▼</Text>
          </View>
        </View>
      </Picker>

      <View className={styles.listHeader}>
        <Text className={styles.title}>拆单列表</Text>
        <Text className={styles.stats}>共 {filteredOrders.length} 单</Text>
      </View>

      {filteredOrders.length > 0 ? (
        filteredOrders.map(order => (
          <OrderCard order={order} key={order.id} />
        ))
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>🔍</Text>
          <Text className={styles.emptyText}>暂无符合条件的拆单记录</Text>
        </View>
      )}
    </ScrollView>
  )
}

export default SplitsPage
