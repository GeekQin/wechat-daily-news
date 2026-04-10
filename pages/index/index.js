Page({
  data: {
    curTab: 'tech',
    tabs: [
      { key: 'tech', label: '🖥️ 科技' },
      { key: 'crypto', label: '₿ 加密' },
      { key: 'finance', label: '📈 财经' },
      { key: 'ai', label: '🤖 AI' },
      { key: 'web3', label: '⛓️ Web3' }
    ],
    news: [],
    allNews: {
      tech: [
        { id:1, title:'微信小程序日活突破4亿，开发者收益同比增长60%', source:'微信官方', time:'30分钟前', hot:98, img:'https://picsum.photos/200/150?random=10', digest:'据2026年微信公开课数据，小程序日活已达4.2亿...' },
        { id:2, title:'Apple即将发布M4芯片，Mac系列性能提升40%', source:'科技媒体', time:'1小时前', hot:85, img:'https://picsum.photos/200/150?random=11', digest:'供应链消息显示M4芯片将采用3nm工艺...' },
        { id:3, title:'国产操作系统鸿蒙Next正式版发布，告别安卓代码', source:'极客公园', time:'2小时前', hot:92, img:'https://picsum.photos/200/150?random=12', digest:'华为宣布鸿蒙Next不再兼容安卓应用...' },
        { id:4, title:'GitHub Copilot推出企业版，支持私有代码库训练', source:'InfoQ', time:'3小时前', hot:76, img:'https://picsum.photos/200/150?random=13', digest:'GitHub Copilot Enterprise版本增加了代码库问答功能...' }
      ],
      crypto: [
        { id:5, title:'BTC突破95000美元创历史新高，机构资金持续流入', source:'币世界', time:'15分钟前', hot:99, img:'https://picsum.photos/200/150?random=20', digest:'比特币今日突破95000美元关口，24小时涨幅达5.2%...' },
        { id:6, title:'以太坊ETF净流入超10亿美元，Layer2生态爆发', source:'金色财经', time:'1小时前', hot:88, img:'https://picsum.photos/200/150?random=21', digest:'以太坊现货ETF连续5个交易日净流入...' },
        { id:7, title:'Solana链上DEX日交易量超越以太坊，DeFi格局生变', source:'The Block', time:'2小时前', hot:82, img:'https://picsum.photos/200/150?random=22', digest:'Solana链上DEX日交易量达87亿美元...' }
      ],
      finance: [
        { id:8, title:'A股三大指数集体上涨，新能源板块领涨', source:'东方财富', time:'20分钟前', hot:75, img:'https://picsum.photos/200/150?random=30', digest:'上证指数收涨1.8%，深证成指涨2.1%...' },
        { id:9, title:'人民币汇率逼近7.1关口，外汇储备小幅回升', source:'Wind', time:'1小时前', hot:70, img:'https://picsum.photos/200/150?random=31', digest:'央行数据显示，我国外汇储备达32281亿美元...' }
      ],
      ai: [
        { id:10, title:'Claude 4发布：多模态能力全面超越GPT-4 Turbo', source:'AI前线', time:'45分钟前', hot:97, img:'https://picsum.photos/200/150?random=40', digest:'Anthropic发布Claude 4系列模型...' },
        { id:11, title:'国内首个千亿参数开源模型发布，性能对标GPT-4', source:'机器之心', time:'2小时前', hot:90, img:'https://picsum.photos/200/150?random=41', digest:'北京AI研究院发布InternLM3...' },
        { id:12, title:'AI生成内容检测工具上线，平台治理进入新阶段', source:'36氪', time:'3小时前', hot:65, img:'https://picsum.photos/200/150?random=42', digest:'多家平台联合推出AI内容标识API...' }
      ],
      web3: [
        { id:13, title:'以太坊坎昆升级完成，Blob交易费用降低90%', source:'以太坊基金会', time:'1小时前', hot:86, img:'https://picsum.photos/200/150?random=50', digest:'EIP-4844升级完成，Rollup成本大幅下降...' },
        { id:14, title:'RWA代币化规模突破500亿美元，传统资产加速上链', source:'麦肯锡', time:'2小时前', hot:78, img:'https://picsum.photos/200/150?random=51', digest:'房地产、债券等传统资产代币化进程加速...' },
        { id:15, title:'zkSync Era总锁仓量突破50亿美元，ZK系公链崛起', source:'DeFiLlama', time:'3小时前', hot:73, img:'https://picsum.photos/200/150?random=52', digest:'零知识证明Rollup生态持续扩张...' }
      ]
    }
  },
  onLoad() { this.loadNews() },
  switchTab(e) {
    const key = e.currentTarget.dataset.key
    this.setData({ curTab: key })
    this.loadNews()
  },
  loadNews() {
    const list = this.data.allNews[this.data.curTab] || []
    this.setData({ news: list })
  },
  goDetail(e) { wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id + '&tab=' + this.data.curTab }) },
  toggleFav(e) {
    const app = getApp()
    const id = e.currentTarget.dataset.id
    const favs = app.globalData.favorites || []
    const idx = favs.indexOf(id)
    if (idx > -1) favs.splice(idx, 1)
    else favs.push(id)
    app.globalData.favorites = favs
    this.setData({})
    wx.showToast({ title: idx > -1 ? '已取消收藏' : '已收藏', icon: 'success' })
  },
  goFavorites() { wx.navigateTo({ url: '/pages/favorites/favorites' }) }
})
