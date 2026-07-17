Vue.createApp({
  data() {
    return {
      likes: 0,
      message: ""
    };
  },
  methods: {
    addLike() {
      this.likes++;
      this.message = "スペースキーでいいねしました！"
    }
  }
}).mount("#app");