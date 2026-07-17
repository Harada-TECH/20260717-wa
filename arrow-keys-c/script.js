Vue.createApp({
  data() {
    return {
      x: 0,  // X座標初期値
      y: 0,  // Y座標初期値
      moveAmount: 20,   // 移動量
      stageWidth: 600,  // ステージ幅
      stageHeight: 400, // ステージ高
      playerWidth: 64,  // プレイヤー幅
      playerHeight: 64  // プレイヤー高
    };
  },
  methods: {
    // 左キー入力時
    moveLeft() {
      // X座標の最大値を定義
      const maxX = this.stageWidth - this.playerWidth;

      // X座標を移動量分引く
      this.x -= this.moveAmount;

      // X座標がマイナス値にならないよう制限
      if (this.x < -this.playerWidth) {
        this.x = this.stageWidth;
      }

      // 向き
      this.direction = "left";
    },

    // 右キー入力時
    moveRight() {
      // X座標の最大値を定義
      const maxX = this.stageWidth - this.playerWidth;

      // X座標を移動量分足す
      this.x += this.moveAmount;

      // X座標が最大値を超えないよう制限
      if (this.x > this.stageWidth) {
        this.x = 0;
      }

      // 向き
      this.direction = "right"
    },

    // 上キー入力時
    moveUp() {
      // Y座標を移動量分引く
      this.y -= this.moveAmount;

      // Y座標がマイナス値にならないよう制限
      if (this.y < 0) {
        this.y = 0;
      }
    },

    // 下キー入力時
    moveDown() {
      // Y座標の最大値を定義
      const maxY = this.stageHeight - this.playerHeight;

      // Y座標を移動量分足す
      this.y += this.moveAmount;

      // Y座標が最大値を超えないよう制限
      if (this.y > maxY) {
        this.y = maxY;
      }
    }
  }
}).mount("#app");