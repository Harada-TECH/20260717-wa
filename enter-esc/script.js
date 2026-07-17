Vue.createApp({
  data() {
    return {
      text: "",
      message: ""
    };
  },
  methods: {
    save() {
      this.message = "保存しました：" + this.text;
    },
    clear() {
      this.text = "";
      this.message = "入力を取り消しました。";
    }
  }
}).mount("#app");