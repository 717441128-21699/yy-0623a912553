export default defineAppConfig({
  pages: [
    'pages/today/index',
    'pages/splits/index',
    'pages/pending/index',
    'pages/appeals/index',
    'pages/income/index',
    'pages/order-detail/index',
    'pages/appeal-submit/index',
    'pages/appeal-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#FFFFFF',
    navigationBarTitleText: '医美拆单',
    navigationBarTextStyle: 'black',
    backgroundColor: '#F8FAFC'
  },
  tabBar: {
    color: '#94A3B8',
    selectedColor: '#8B5CF6',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/today/index',
        text: '今日成交'
      },
      {
        pagePath: 'pages/splits/index',
        text: '我的拆单'
      },
      {
        pagePath: 'pages/pending/index',
        text: '待确认'
      },
      {
        pagePath: 'pages/appeals/index',
        text: '申诉记录'
      },
      {
        pagePath: 'pages/income/index',
        text: '收入预估'
      }
    ]
  }
})
