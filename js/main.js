// game1 - 微信小游戏主入口
// 基础游戏框架

const canvas = wx.createCanvas()
const ctx = canvas.getContext('2d')

// 屏幕尺寸
const { windowWidth, windowHeight } = wx.getSystemInfoSync()
canvas.width = windowWidth
canvas.height = windowHeight

// 游戏状态
const game = {
  running: true,
  lastTime: 0,
  fps: 0,
  frameCount: 0,
  fpsTimer: 0,
}

// 初始化
function init() {
  // 预留：加载资源、初始化游戏对象
  game.lastTime = Date.now()
  game.fpsTimer = game.lastTime
  loop()
}

// 游戏主循环
function loop() {
  if (!game.running) return

  const now = Date.now()
  const dt = now - game.lastTime
  game.lastTime = now

  // FPS 计算
  game.frameCount++
  if (now - game.fpsTimer >= 1000) {
    game.fps = game.frameCount
    game.frameCount = 0
    game.fpsTimer = now
  }

  update(dt)
  render()

  wx.requestAnimationFrame(loop)
}

// 更新逻辑
function update(dt) {
  // 预留：更新游戏对象位置、碰撞检测等
}

// 渲染画面
function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // 背景
  ctx.fillStyle = '#1a1a2e'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // 标题
  ctx.fillStyle = '#ffffff'
  ctx.font = `${Math.min(24, canvas.width * 0.06)}px sans-serif`
  ctx.textAlign = 'center'
  ctx.fillText('game1', canvas.width / 2, canvas.height / 2 - 20)

  // FPS
  ctx.font = '12px sans-serif'
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
  ctx.textAlign = 'right'
  ctx.fillText(`${game.fps} FPS`, canvas.width - 8, 20)

  // 操作提示
  ctx.textAlign = 'center'
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
  ctx.fillText('点击屏幕开始', canvas.width / 2, canvas.height / 2 + 20)
}

// 触摸事件
wx.onTouchStart(() => {
  // 预留：处理触摸输入
})

// 启动游戏
init()
