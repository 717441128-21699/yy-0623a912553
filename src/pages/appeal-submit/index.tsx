import React, { useState, useMemo } from 'react'
import { View, Text, Button, Textarea, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import classnames from 'classnames'
import { mockOrders, appealReasons } from '@/data/mock'
import { AppealReason } from '@/types'
import { formatAmount } from '@/utils'
import styles from './index.module.scss'

const AppealSubmitPage: React.FC = () => {
  const router = useRouter()
  const orderId = router.params.orderId

  const order = useMemo(() => {
    return mockOrders.find(o => o.id === orderId)
  }, [orderId])

  const [selectedReason, setSelectedReason] = useState<AppealReason | null>(null)
  const [description, setDescription] = useState('')
  const [evidenceList, setEvidenceList] = useState<string[]>([])

  const canSubmit = selectedReason !== null

  const handleChooseImage = () => {
    Taro.chooseImage({
      count: 9 - evidenceList.length,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        setEvidenceList(prev => [...prev, ...res.tempFilePaths])
      }
    })
  }

  const handleDeleteEvidence = (index: number) => {
    setEvidenceList(prev => prev.filter((_, i) => i !== index))
  }

  const handlePreviewEvidence = (url: string) => {
    Taro.previewImage({
      current: url,
      urls: evidenceList
    })
  }

  const handleSubmit = () => {
    if (!canSubmit) return
    Taro.showLoading({ title: '提交中...' })
    setTimeout(() => {
      Taro.hideLoading()
      Taro.showToast({ title: '申诉已提交', icon: 'success' })
      setTimeout(() => {
        Taro.navigateBack()
      }, 1000)
    }, 800)
  }

  const handleCancel = () => {
    Taro.navigateBack()
  }

  if (!order) {
    return (
      <View className={styles.page}>
        <Text>订单不存在</Text>
      </View>
    )
  }

  return (
    <View className={styles.page}>
      <View className={styles.orderCard}>
        <Text className={styles.cardTitle}>关联订单</Text>
        <View className={styles.orderInfo}>
          <View className={styles.infoLeft}>
            <Text className={styles.customerName}>{order.customerName}</Text>
            <Text className={styles.projectName}>{order.projectName}</Text>
          </View>
          <Text className={styles.amount}>{formatAmount(order.totalAmount)}</Text>
        </View>
      </View>

      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>申诉原因</Text>
        <View className={styles.reasonList}>
          {appealReasons.map(reason => (
            <View
              key={reason}
              className={classnames(
                styles.reasonItem,
                selectedReason === reason && styles.selected
              )}
              onClick={() => setSelectedReason(reason)}
            >
              <View className={classnames(
                styles.radio,
                selectedReason === reason && styles.selected
              )}>
                {selectedReason === reason && <View className={styles.inner} />}
              </View>
              <Text className={styles.reasonText}>{reason}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>补充说明（选填）</Text>
        <View className={styles.textareaWrap}>
          <Textarea
            className={styles.textarea}
            placeholder="请详细描述申诉原因，以便主管更快核实处理..."
            value={description}
            onInput={(e: any) => setDescription(e.detail.value)}
            maxlength={500}
          />
          <Text className={styles.wordCount}>{description.length}/500</Text>
        </View>
      </View>

      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>上传凭证（选填）</Text>
        <View className={styles.evidenceGrid}>
          {evidenceList.map((url, index) => (
            <View className={styles.evidenceItem} key={index}>
              <Image
                className={styles.evidenceImg}
                src={url}
                mode="aspectFill"
                onClick={() => handlePreviewEvidence(url)}
              />
              <View
                className={styles.deleteBtn}
                onClick={() => handleDeleteEvidence(index)}
              >
                <Text>×</Text>
              </View>
            </View>
          ))}
          {evidenceList.length < 9 && (
            <View className={styles.addBtn} onClick={handleChooseImage}>
              <Text className={styles.plusIcon}>+</Text>
              <Text className={styles.addText}>聊天记录/面诊单</Text>
            </View>
          )}
        </View>
        <Text className={styles.tipText}>
          支持上传聊天记录截图、面诊单照片等凭证，最多9张
        </Text>
      </View>

      <View className={styles.bottomBar}>
        <Button className={classnames(styles.btn, styles.cancelBtn)} onClick={handleCancel}>
          取消
        </Button>
        <Button
          className={classnames(styles.btn, styles.submitBtn)}
          disabled={!canSubmit}
          onClick={handleSubmit}
        >
          提交申诉
        </Button>
      </View>
    </View>
  )
}

export default AppealSubmitPage
