import React, { useMemo } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { mockAppeals } from '@/data/mock'
import { formatFullTime, formatTime } from '@/utils'
import StatusBadge from '@/components/StatusBadge'
import styles from './index.module.scss'

const AppealDetailPage: React.FC = () => {
  const router = useRouter()
  const appealId = router.params.id

  const appeal = useMemo(() => {
    return mockAppeals.find(a => a.id === appealId)
  }, [appealId])

  const handlePreviewImage = (url: string) => {
    if (!appeal) return
    Taro.previewImage({
      current: url,
      urls: appeal.evidenceUrls
    })
  }

  if (!appeal) {
    return (
      <View className={styles.page}>
        <Text>申诉记录不存在</Text>
      </View>
    )
  }

  return (
    <View className={styles.page}>
      <View className={styles.headerCard}>
        <View className={styles.headerTop}>
          <Text className={styles.appealId}>申诉编号：{appeal.id}</Text>
          <StatusBadge status={appeal.status} />
        </View>
        <View className={styles.appealContent}>
          <View className={styles.customerRow}>
            <Text className={styles.customerName}>{appeal.customerName}</Text>
            <View className={styles.reasonTag}>
              <Text>{appeal.reason}</Text>
            </View>
          </View>
          <Text className={styles.projectName}>{appeal.projectName}</Text>
          {appeal.description && (
            <View className={styles.description}>
              <Text>{appeal.description}</Text>
            </View>
          )}
        </View>
      </View>

      <View className={styles.evidenceSection}>
        <Text className={styles.sectionTitle}>申诉凭证</Text>
        {appeal.evidenceUrls && appeal.evidenceUrls.length > 0 ? (
          <View className={styles.evidenceGrid}>
            {appeal.evidenceUrls.map((url, index) => (
              <View className={styles.evidenceItem} key={index}>
                <Image
                  className={styles.evidenceImg}
                  src={url}
                  mode="aspectFill"
                  onClick={() => handlePreviewImage(url)}
                />
              </View>
            ))}
          </View>
        ) : (
          <Text className={styles.emptyEvidence}>未上传凭证</Text>
        )}
      </View>

      <View className={styles.handlerSection}>
        <View className={styles.row}>
          <Text className={styles.label}>提交时间</Text>
          <Text className={styles.value}>{formatFullTime(appeal.createTime)}</Text>
        </View>
        <View className={styles.row}>
          <Text className={styles.label}>当前处理人</Text>
          <Text className={styles.value}>
            <Text className={styles.name}>{appeal.currentHandler}</Text>
          </Text>
        </View>
        {appeal.handleTime && (
          <View className={styles.row}>
            <Text className={styles.label}>处理完成</Text>
            <Text className={styles.value}>{formatFullTime(appeal.handleTime)}</Text>
          </View>
        )}
      </View>

      <View className={styles.timelineSection}>
        <Text className={styles.sectionTitle}>处理进度</Text>
        <View className={styles.timeline}>
          {appeal.timeline.map((item, index) => (
            <View className={styles.timelineItem} key={index}>
              <View className={styles.dot} />
              <View className={styles.timelineContent}>
                <Text className={styles.action}>{item.action}</Text>
                <Text className={styles.operator}>
                  操作人：<Text className={styles.name}>{item.operator}</Text>
                </Text>
                <Text className={styles.time}>{formatTime(item.time)}</Text>
                {item.note && (
                  <View className={styles.note}>
                    <Text>{item.note}</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  )
}

export default AppealDetailPage
