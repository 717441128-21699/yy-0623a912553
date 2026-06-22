import React from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Order } from '@/types'
import { formatAmount, formatTime, maskPhone } from '@/utils'
import StatusBadge from '@/components/StatusBadge'
import styles from './index.module.scss'

interface OrderCardProps {
  order: Order
  showStatus?: boolean
}

const OrderCard: React.FC<OrderCardProps> = ({ order, showStatus = true }) => {
  const handleClick = () => {
    Taro.navigateTo({
      url: `/pages/order-detail/index?id=${order.id}`
    })
  }

  return (
    <View className={styles.orderCard} onClick={handleClick}>
      <View className={styles.cardHeader}>
        <View className={styles.customerInfo}>
          <Text className={styles.customerName}>{order.customerName}</Text>
          <Text className={styles.customerPhone}>{maskPhone(order.customerPhoneSuffix)}</Text>
        </View>
        {showStatus && <StatusBadge status={order.status} />}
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
    </View>
  )
}

export default OrderCard
