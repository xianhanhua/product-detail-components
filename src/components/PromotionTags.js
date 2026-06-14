const PromotionTags = {
  name: "PromotionTags",
  props: {
    tags: {
      type: Array,
      required: true
    }
  },
  template: `
    <div class="tag-list">
      <span
        v-for="tag in tags"
        :key="tag"
        class="tag"
      >
        {{ tag }}
      </span>
    </div>
  `
};
