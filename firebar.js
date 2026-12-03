// ファイアバー：作る・入れる・動かす・描く
const BALL_COUNT = 5;   // 火の玉の数
const BALL_GAP = 22;    // 火の玉の間隔
const BALL_RADIUS = 9;  // 火の玉の半径

// ① 作る：ファイアバーを1本作成する関数（speed にマイナスを入れると逆回転）
function createFirebar(cx, cy, speed = 1.5, angle = 0) {
  return { cx: cx, cy: cy, speed: speed, angle: angle };
}

// ② 入れる：ファイアバーをまとめて入れる配列
let firebars = [];

function resetFirebars() {
  firebars = [];
  // 配置したい場所（x座標, y座標, 回転スピード）を追加
  firebars.push(createFirebar(250, 280, 1.5));
}

// ③ 動かす：すべてのファイアバーを回転させる
function updateFirebars(dt) {
  for (const bar of firebars) {
    bar.angle = (bar.angle + bar.speed * dt) % (Math.PI * 2);
  }
}

// 当たり判定：火の玉1つずつとプレイヤーの接触をチェック
function collideWithFirebars() {
  if (player.hitTimer > 0) return; // 無敵時間中なら何もしない

  for (const bar of firebars) {
    for (let i = 1; i <= BALL_COUNT; i++) {
      const dist = i * BALL_GAP;
      const bx = bar.cx + Math.cos(bar.angle) * dist;
      const by = bar.cy + Math.sin(bar.angle) * dist;

      // aabb関数で判定できるよう、火の玉の当たり判定用の四角形を作る（少し小さめにすると理不尽さが減る）
      const hitSize = BALL_RADIUS * 1.4;
      const ballBox = {
        x: bx - hitSize / 2,
        y: by - hitSize / 2,
        w: hitSize,
        h: hitSize
      };

      if (aabb(player, ballBox)) {
        player.hp = player.hp - 1;
        player.hitTimer = HIT_TIME;
        return; // ダメージを受けたら判定終了
      }
    }
  }
}

// ④ 描く：軸と火の玉を描画する
function drawFirebars() {
  for (const bar of firebars) {
    // 中心の軸
    ctx.fillStyle = "#64748b";
    ctx.beginPath();
    ctx.arc(bar.cx, bar.cy, 8, 0, Math.PI * 2);
    ctx.fill();

    // 火の玉（1〜BALL_COUNT個）
    ctx.fillStyle = "#f97316";
    for (let i = 1; i <= BALL_COUNT; i++) {
      const dist = i * BALL_GAP;
      const x = bar.cx + Math.cos(bar.angle) * dist;
      const y = bar.cy + Math.sin(bar.angle) * dist;
      ctx.beginPath();
      ctx.arc(x, y, BALL_RADIUS, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
