import React, { useState, useMemo } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro, { usePullDownRefresh } from '@tarojs/taro'
import classnames from 'classnames'
import { AppealRecord } from '@/types'
import { mockAppeals } from '@/data/mock'
import { formatTime } from '@/utils'
import StatusBadge from '@/components/StatusBadge'
import styles from './index.module.scss'

type FilterType = 'all' | 'processing' | 'approved' | 'rejected'

const filterOptions: { key: FilterType; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'processing', label: '处理中' },
  { key: 'approved', label: '已通过' },
  { key: 'rejected', label: '已驳回' }
]

const AppealsPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all')
  const [refreshing, setRefreshing] = useState(false)

  const filteredList = useMemo(() => {
    let list = mockAppeals
    if (filter !== 'all') {
      list = list.filter(a => a.status === filter)
    }
    return list.sort((a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime())
  }, [filter])

  const handleCardClick = (appeal: AppealRecord) => {
    Taro.navigateTo({
      url: `/pages/appeal-detail/index?id=${appeal.id}`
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

      {filteredList.length > 0 ? (
        filteredList.map(appeal => (
          <View
            className={styles.appealCard}
            key={appeal.id}
            onClick={() => handleCardClick(appeal)}
          >
            <View className={styles.cardHeader}>
              <View className={styles.appealInfo}>
                <Text className={styles.customerName}>{appeal.customerName}</Text>
                <Text className={styles.projectName}>{appeal.projectName}</Text>
              </View>
              <StatusBadge status={appeal.status} />
            </View>

            <View className={styles.reasonRow}>
              <View className={styles.reasonTag}>
                <Text>{appeal.reason}</Text>
              </View>
              <Text className={styles.reasonText}>
                {appeal.description || '点击查看详情'}
              </Text>
            </View>

            <View className={styles.metaRow}>
              <Text className={styles.time}>{formatTime(appeal.createTime)}</Text>
              <Text className={styles.handler}>
                当前处理：<Text className={styles.name}>{appeal.currentHandler}</Text>
              </Text>
            </View>

            {appeal.handleNote && (
              <View
                className={classnames(
                  styles.handleNote,
                  appeal.status === 'approved' && styles.approved,
                  appeal.status === 'rejected' && styles.rejected
                )}
              >
                <Text className={styles.noteLabel}>处理结果</Text>
                <Text className={styles.noteContent}>{appeal.handleNote}</Text>
              </View>
            )}
          </View>
        ))
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>📝</Text>
          <Text className={styles.emptyText}>暂无申诉记录</Text>
          <Text className={styles.emptyDesc}>如有拆单疑问，可在待确认页面发起申诉</Text>
        </View>
      )}
    </ScrollView>
  )
}

export default AppealsPage
