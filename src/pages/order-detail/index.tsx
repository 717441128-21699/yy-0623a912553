import React, { useMemo } from 'react'
import { View, Text, Button } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { mockOrders } from '@/data/mock'
import {
  formatAmount, formatFullTime, maskPhone, formatDate, statusTextMap
} from '@/utils'
import StatusBadge from '@/components/StatusBadge'
import SplitDetail from '@/components/SplitDetail'
import styles from './index.module.scss'
import classnames from 'classnames'

const OrderDetailPage: React.FC = () => {
  const router = useRouter()
  const orderId = router.params.id

  const order = useMemo(() => {
    return mockOrders.find(o => o.id === orderId)
  }, [orderId])

  if (!order) {
    return (
      <View className={styles.page}>
        <Text>订单不存在</Text>
      </View>
    )
  }

  const handleConfirm = () => {
    Taro.showModal({
      title: '确认拆单',
      content: '确认该笔拆单信息无误吗？确认后不可修改。',
      confirmColor: '#8B5CF6',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '确认成功', icon: 'success' })
          setTimeout(() => Taro.navigateBack(), 800)
        }
      }
    })
  }

  const handleAppeal = () => {
    Taro.navigateTo({
      url: `/pages/appeal-submit/index?orderId=${order.id}`
    })
  }

  const showActions = order.status === 'pending'

  return (
    <View className={styles.page}>
      <View className={styles.orderHeader}>
        <View className={styles.headerTop}>
          <View className={styles.customerInfo}>
            <Text className={styles.customerName}>{order.customerName}</Text>
            <Text className={styles.customerPhone}>{maskPhone(order.customerPhoneSuffix)}</Text>
          </View>
          <StatusBadge status={order.status} text={statusTextMap[order.status]} />
        </View>

        <View className={styles.projectInfo}>
          <Text className={styles.projectName}>{order.projectName}</Text>
          <View className={styles.amountRow}>
            <Text className={styles.amount}>{formatAmount(order.totalAmount)}</Text>
            <View className={styles.payDetails}>
              <Text className={styles.payTime}>{formatFullTime(order.paidTime)}</Text>
              <Text className={styles.payMethod}>{order.payMethod}</Text>
            </View>
          </View>
        </View>

        <View className={styles.orderMeta}>
          <View className={styles.metaItem}>
            <Text className={styles.label}>订单编号</Text>
            <Text className={styles.value}>{order.id}</Text>
          </View>
          <View className={styles.metaItem}>
            <Text className={styles.label}>下单日期</Text>
            <Text className={styles.value}>{formatDate(order.createdAt)}</Text>
          </View>
        </View>
      </View>

      <View className={styles.sectionTitle}>我的提成</View>
      <View className={styles.mySection}>
        <Text className={styles.label}>预计收入</Text>
        <Text className={styles.amount}>{formatAmount(order.myAmount)}</Text>
        <View className={styles.roleTag}>{order.myRole}</View>
      </View>

      <View className={styles.sectionTitle}>参与人员拆分</View>
      <SplitDetail splits={order.splits} />

      {showActions && (
        <View className={styles.bottomBar}>
          <Button className={classnames(styles.btn, styles.appealBtn)} onClick={handleAppeal}>
            发起申诉
          </Button>
          <Button className={classnames(styles.btn, styles.confirmBtn} onClick={handleConfirm}>
            确认无误
          </Button>
        </View>
      )}
    </View>
  )
}

export default OrderDetailPage
