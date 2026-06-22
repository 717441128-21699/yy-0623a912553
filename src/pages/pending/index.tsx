import React, { useState, useMemo } from 'react'
import { View, Text, ScrollView, Button } from '@tarojs/components'
import Taro, { usePullDownRefresh } from '@tarojs/taro'
import classnames from 'classnames'
import { Order } from '@/types'
import { mockOrders } from '@/data/mock'
import { formatAmount, formatTime, maskPhone } from '@/utils'
import styles from './index.module.scss'

const PendingPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>(mockOrders.filter(o => o.status === 'pending'))
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [refreshing, setRefreshing] = useState(false)

  const allSelected = useMemo(() => {
    return orders.length > 0 && selectedIds.length === orders.length
  }, [orders, selectedIds])

  const toggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([])
    } else {
      setSelectedIds(orders.map(o => o.id))
    }
  }

  const handleConfirm = (id: string) => {
    Taro.showModal({
      title: '确认拆单',
      content: '确认该笔拆单信息无误吗？确认后不可修改。',
      confirmColor: '#8B5CF6',
      success: (res) => {
        if (res.confirm) {
          setOrders(prev => prev.filter(o => o.id !== id))
          setSelectedIds(prev => prev.filter(i => i !== id))
          Taro.showToast({ title: '确认成功', icon: 'success' })
        }
      }
    })
  }

  const handleBatchConfirm = () => {
    if (selectedIds.length === 0) return
    Taro.showModal({
      title: '批量确认',
      content: `确认已选中的 ${selectedIds.length} 笔拆单信息无误吗？确认后不可修改。`,
      confirmColor: '#8B5CF6',
      success: (res) => {
        if (res.confirm) {
          setOrders(prev => prev.filter(o => !selectedIds.includes(o.id)))
          setSelectedIds([])
          Taro.showToast({ title: '批量确认成功', icon: 'success' })
        }
      }
    })
  }

  const handleAppeal = (order: Order) => {
    Taro.navigateTo({
      url: `/pages/appeal-submit/index?orderId=${order.id}`
    })
  }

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
      {orders.length > 0 && (
        <View className={styles.reminderBanner}>
          <Text className={styles.icon}>⏰</Text>
          <View className={styles.content}>
            <Text className={styles.title}>月底前请完成确认</Text>
            <Text className={styles.desc}>请仔细核对每笔拆单的客户归属、分成比例。如有异议，请于每月28日前发起申诉。</Text>
          </View>
        </View>
      )}

      {orders.length > 0 && (
        <View className={styles.batchBar}>
          <View className={styles.info} onClick={toggleSelectAll}>
            <View className={classnames(styles.checkbox, allSelected && styles.checked)}>
              {allSelected && <Text className={styles.checkIcon}>✓</Text>}
            </View>
            <Text className={styles.count}>{selectedIds.length}</Text>
            <Text className={styles.label}>/ {orders.length} 单待确认</Text>
          </View>
          <Button
            className={styles.batchBtn}
            disabled={selectedIds.length === 0}
            onClick={handleBatchConfirm}
          >
            一键确认已选
          </Button>
        </View>
      )}

      {orders.length > 0 ? (
        orders.map(order => (
          <View className={styles.orderCard} key={order.id}>
            <View className={styles.cardHeader}>
              <View className={styles.customerInfo}>
                <Text className={styles.customerName}>{order.customerName}</Text>
                <Text className={styles.customerPhone}>{maskPhone(order.customerPhoneSuffix)}</Text>
              </View>
              <View
                className={classnames(styles.checkbox, selectedIds.includes(order.id) && styles.checked)}
                onClick={() => toggleSelect(order.id)}
              >
                {selectedIds.includes(order.id) && <Text className={styles.checkIcon}>✓</Text>}
              </View>
            </View>

            <View className={styles.projectInfo}>
              <Text className={styles.projectName}>{order.projectName}</Text>
              <View className={styles.projectMeta}>
                <Text className={styles.amount}>{formatAmount(order.totalAmount)}</Text>
                <View className={styles.payInfo}>
                  <Text>{formatTime(order.paidTime)}</Text>
                  <Text>{order.payMethod}</Text>
                </View>
              </View>
            </View>

            <View className={styles.mySplit}>
              <Text className={styles.label}>我的提成</Text>
              <Text className={styles.myAmount}>
                {formatAmount(order.myAmount)}
                <Text className={styles.role}>（{order.myRole}）</Text>
              </Text>
            </View>

            <View className={styles.actionRow}>
              <Button className={classnames(styles.btn, styles.confirmBtn)} onClick={() => handleConfirm(order.id)}>
                确认无误
              </Button>
              <Button className={classnames(styles.btn, styles.appealBtn)} onClick={() => handleAppeal(order)}>
                发起申诉
              </Button>
            </View>
          </View>
        ))
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>🎉</Text>
          <Text className={styles.emptyText}>所有订单已处理完毕</Text>
          <Text className={styles.emptyDesc}>干得漂亮！本月暂无待确认的拆单</Text>
        </View>
      )}
    </ScrollView>
  )
}

export default PendingPage
