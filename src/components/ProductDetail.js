const ProductDetail = {
  name: "ProductDetail",
  components: {
    PromotionTags,
    CountdownTimer
  },
  data() {
    return {
      product: {
        id: 101,
        name: "星云 Pro 无线耳机",
        category: "数码电子",
        description: "主动降噪、低延迟游戏模式、28 小时综合续航，适合通勤、运动和在线学习。",
        price: 239,
        originPrice: 299,
        stock: 86,
        sales: 2380,
        rating: "98%",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
        promotion: {
          title: "限时促销",
          tags: ["限时立减 60 元", "满 299 包邮", "学生认证再享 9 折"],
          endTime: getFutureTime(2, 5, 30, 0)
        }
      }
    };
  },
  template: `
    <main class="page">
      <section class="header">
        <h1>商品详情页父子组件传值</h1>
        <p>父组件 ProductDetail 将商品促销信息通过 props 传递给 PromotionTags 和 CountdownTimer 子组件。</p>
      </section>

      <section class="detail-card">
        <img class="product-image" :src="product.image" :alt="product.name" />

        <div>
          <div class="category">{{ product.category }}</div>
          <h2 class="title">{{ product.name }}</h2>
          <p class="desc">{{ product.description }}</p>

          <div class="price-row">
            <span class="price">¥{{ product.price }}</span>
            <span class="origin-price">¥{{ product.originPrice }}</span>
          </div>

          <section class="promotion-box">
            <h3 class="promotion-title">{{ product.promotion.title }}</h3>
            <PromotionTags :tags="product.promotion.tags" />
            <CountdownTimer
              title="距离促销结束"
              :end-time="product.promotion.endTime"
            />
          </section>

          <section class="info-grid">
            <div class="info-item">
              <span>库存</span>
              <strong>{{ product.stock }} 件</strong>
            </div>
            <div class="info-item">
              <span>销量</span>
              <strong>{{ product.sales }} 件</strong>
            </div>
            <div class="info-item">
              <span>好评率</span>
              <strong>{{ product.rating }}</strong>
            </div>
          </section>
        </div>
      </section>
    </main>
  `
};

function getFutureTime(days, hours, minutes, seconds) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(date.getHours() + hours);
  date.setMinutes(date.getMinutes() + minutes);
  date.setSeconds(date.getSeconds() + seconds);
  return date.toISOString();
}
