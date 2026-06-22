import React, { useState } from 'react'
import { View, Input, Text } from '@tarojs/components'
import classnames from 'classnames'
import styles from './index.module.scss'

interface SearchBarProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
}

const SearchBar: React.FC<SearchBarProps> = ({ placeholder = '搜索客户昵称或手机号后四位', value, onChange }) => {
  const [inputValue, setInputValue] = useState(value || '')

  const handleChange = (e: any) => {
    const val = e.detail.value
    setInputValue(val)
    onChange?.(val)
  }

  const handleClear = () => {
    setInputValue('')
    onChange?.('')
  }

  return (
    <View className={styles.searchBar}>
      <Text className={styles.searchIcon}>🔍</Text>
      <Input
        className={styles.searchInput}
        placeholder={placeholder}
        placeholderClass={styles.placeholder}
        value={inputValue}
        onInput={handleChange}
      />
      {inputValue && (
        <Text className={styles.clearBtn} onClick={handleClear}>✕</Text>
      )}
    </View>
  )
}

export default SearchBar
