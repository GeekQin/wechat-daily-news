Page({
  data: { items: [] },
  onShow() {
    const app = getApp(), favs = app.globalData.favorites || []
    // 模拟收藏内容
    const all = [
      { id:1, title:'微信小程序日活突破4亿', source:'微信官方', time:'今天', tab:'tech' },
      { id:5, title:'BTC突破95000美元创历史新高', source:'币世界', time:'今天', tab:'crypto' },
      { id:10, title:'Claude 4发布', source:'AI前线', time:'今天', tab:'ai' },
      { id:13, title:'以太坊坎昆升级完成', source:'以太坊基金会', time:'今天', tab:'web3' }
    ]
    this.setData({ items: all.filter(i => favs.includes(i.id)) })
  }
})
