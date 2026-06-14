const CountdownTimer = {
  name: "CountdownTimer",
  props: {
    endTime: {
      type: String,
      required: true
    },
    title: {
      type: String,
      default: "距离活动结束"
    }
  },
  data() {
    return {
      now: Date.now(),
      timer: null
    };
  },
  computed: {
    remaining() {
      return Math.max(new Date(this.endTime).getTime() - this.now, 0);
    },
    expired() {
      return this.remaining <= 0;
    },
    timeParts() {
      const totalSeconds = Math.floor(this.remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      return { days, hours, minutes, seconds };
    }
  },
  mounted() {
    this.timer = setInterval(() => {
      this.now = Date.now();
      if (this.expired) {
        clearInterval(this.timer);
      }
    }, 1000);
  },
  beforeUnmount() {
    clearInterval(this.timer);
  },
  methods: {
    pad(value) {
      return String(value).padStart(2, "0");
    }
  },
  template: `
    <div>
      <p class="promotion-title">{{ title }}</p>
      <p v-if="expired" class="expired">促销活动已结束</p>
      <div v-else class="countdown">
        <div class="time-unit">
          {{ timeParts.days }}
          <span class="time-label">天</span>
        </div>
        <div class="time-unit">
          {{ pad(timeParts.hours) }}
          <span class="time-label">时</span>
        </div>
        <div class="time-unit">
          {{ pad(timeParts.minutes) }}
          <span class="time-label">分</span>
        </div>
        <div class="time-unit">
          {{ pad(timeParts.seconds) }}
          <span class="time-label">秒</span>
        </div>
      </div>
    </div>
  `
};
