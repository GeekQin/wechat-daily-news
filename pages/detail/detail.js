Page({
  data: { article: null, id: 0, tab: 'tech' },
  onLoad(e) {
    const id = parseInt(e.id || 1), tab = e.tab || 'tech'
    this.setData({ id, tab })
    const tabs = { tech:'tech',crypto:'crypto',finance:'finance',ai:'ai',web3:'web3' }
    const allNews = require('../index/index.js').data?.allNews || {}
    // 直接从index拿数据（简化处理）
    const tabMap = { tech:'tech',crypto:'crypto',finance:'finance',ai:'ai',web3:'web3' }
    this._loadFromTab(tab)
  },
  _loadFromTab(tab) {
    const mockData = {
      tech: { id:1, title:'微信小程序日活突破4亿，开发者收益同比增长60%', source:'微信官方', time:'30分钟前', content:'据2026年微信公开课数据，小程序日活已达4.2亿，覆盖出行、电商、工具等200+品类。开发者收益分成同比增长60%，头部小程序月流水超千万。\n\n关键数据：\n• 日活：4.2亿（+15% YoY）\n• 开发者数量：500万+\n• 小程序数量：500万+\n• Top3品类：电商、工具、生活服务\n\n趋势分析：随着微信持续开放更多API能力，小程序生态正在从「轻量工具」向「完整服务」升级。预计2026年下半年将迎来新一轮爆发。', hot:98 },
      crypto: { id:5, title:'BTC突破95000美元创历史新高', source:'币世界', time:'15分钟前', content:'比特币今日突破95000美元关口，24小时涨幅达5.2%，市值超越白银成为全球第八大资产。\n\n宏观利好：\n• 美联储降息预期升温\n• 机构ETF持续净流入\n• 比特币减半效应逐步显现\n• MicroStrategy持仓超50万枚BTC\n\n分析师观点：若突破10万美元心理关口，下一目标看向12-15万美元。但需警惕短期回调风险，建议分批建仓。', hot:99 },
      ai: { id:10, title:'Claude 4发布：多模态能力全面超越GPT-4 Turbo', source:'AI前线', time:'45分钟前', content:'Anthropic正式发布Claude 4系列模型，在视觉理解、长上下文、代码生成等多个维度超越GPT-4 Turbo。\n\n核心升级：\n• 200K超长上下文窗口\n• 实时视频理解能力\n• 代码生成准确率提升35%\n• 百万Token长文档分析\n• 多模态Agent能力\n\n定价方面，Claude 4 Pro版本定价与GPT-4 Turbo持平，预计将加剧大模型竞争格局。', hot:97 },
      web3: { id:13, title:'以太坊坎昆升级完成，Blob交易费用降低90%', source:'以太坊基金会', time:'1小时前', content:'以太坊成功完成坎昆-德内布硬分叉升级，EIP-4844（Proto-Danksharding）正式激活。\n\n影响分析：\n• Rollup交易费用降低80-90%\n• L2网络吞吐量提升10倍\n• Blob数据存储成本大幅下降\n• DeFi和NFT活动预计激增\n\n升级完成后，Arbitrum、Optimism等主流L2网络Gas费已降至0.01美元以下，生态进入新阶段。', hot:86 }
    }
    this.setData({ article: mockData[tab] || mockData.tech })
  },
  toggleFav() {
    const app = getApp()
    const { id } = this.data
    const favs = app.globalData.favorites || []
    const idx = favs.indexOf(id)
    if (idx > -1) favs.splice(idx, 1), wx.showToast({ title: '已取消', icon: 'none' })
    else favs.push(id), wx.showToast({ title: '已收藏 ⭐', icon: 'success' })
    app.globalData.favorites = favs
  }
})
