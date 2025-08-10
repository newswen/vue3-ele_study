<!--
  情侣互动网页小游戏
  一个集聊天、纪念日倒计时和互动小游戏于一体的情侣互动平台
-->

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Male, Female } from '@element-plus/icons-vue'

// 本地存储键名
const STORAGE_KEYS = {
  boyName: 'cg_boyName',
  girlName: 'cg_girlName',
  anniversaryDate: 'cg_anniversaryDate',
  chatMessages: 'cg_chatMessages',
  activeTab: 'cg_activeTab'
}

// 情侣昵称
const boyName = ref('他')
const girlName = ref('她')

// 聊天记录
const chatMessages = ref([])
const newMessage = ref('')
const activeName = ref('chat') // 当前激活的标签页
const chatContainerRef = ref(null)

// 纪念日设置
const anniversaryDate = ref('')
const today = new Date()

// 计算在一起的天数
const daysTogether = computed(() => {
  if (!anniversaryDate.value) return 0
  const start = new Date(anniversaryDate.value)
  const timeDiff = Date.now() - start.getTime()
  return Math.floor(timeDiff / (1000 * 3600 * 24))
})

// 发送消息
const sendMessage = () => {
  if (!newMessage.value.trim()) {
    ElMessage.warning('消息不能为空哦~')
    return
  }

  // 随机决定是谁发送的消息（实际应用中可以通过用户选择或登录确定）
  const sender = Math.random() > 0.5 ? boyName.value : girlName.value

  chatMessages.value.push({
    id: Date.now(),
    sender: sender,
    content: newMessage.value,
    timestamp: new Date().toLocaleTimeString()
  })

  newMessage.value = ''

  // 自动滚动到底部
  nextTick(() => {
    const el = chatContainerRef.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

// 清空聊天记录
const clearChat = () => {
  ElMessageBox.confirm('确定要清空所有聊天记录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    chatMessages.value = []
    ElMessage.success('聊天记录已清空')
  }).catch(() => { })
}

// 真心话大冒险游戏
const truthOrDare = ref({
  mode: 'truth', // 'truth' 或 'dare'
  questions: {
    truth: [
      '你最喜欢对方的哪一点？',
      '你们第一次约会是在哪里？',
      '你最难忘的一次约会是什么时候？',
      '你最想和对方一起去哪里旅行？',
      '你们之间有什么小秘密？',
      '你第一次见到对方的感觉是什么？',
      '你们在一起后，自己有什么变化？',
      '你最欣赏对方的优点是什么？',
      '如果可以实现一个愿望，你想要什么？',
      '你们之间最有意义的礼物是什么？'
    ],
    dare: [
      '对着对方唱一首情歌',
      '给对方做一顿晚餐',
      '写一封情书给对方',
      '和对方交换一天的社交媒体账号',
      '为对方做一件家务',
      '给对方一个三分钟的按摩',
      '说出你对对方的三个赞美',
      '和对方一起自拍并设为手机壁纸一周',
      '为对方朗读一首情诗',
      '和对方一起跳一支舞'
    ]
  },
  currentQuestion: '',
  isPlaying: false
})

// 开始真心话大冒险游戏
const startTruthOrDare = () => {
  const questions = truthOrDare.value.mode === 'truth'
    ? truthOrDare.value.questions.truth
    : truthOrDare.value.questions.dare

  const randomIndex = Math.floor(Math.random() * questions.length)
  truthOrDare.value.currentQuestion = questions[randomIndex]
  truthOrDare.value.isPlaying = true
}

// 猜数字游戏
const guessNumber = ref({
  targetNumber: 0,
  minRange: 1,
  maxRange: 100,
  boyGuess: null,
  girlGuess: null,
  attempts: 0,
  isPlaying: false,
  message: '',
  winner: ''
})

// 开始猜数字游戏
const startGuessNumber = () => {
  guessNumber.value.targetNumber = Math.floor(Math.random() * 100) + 1
  guessNumber.value.attempts = 0
  guessNumber.value.minRange = 1
  guessNumber.value.maxRange = 100
  guessNumber.value.boyGuess = null
  guessNumber.value.girlGuess = null
  guessNumber.value.isPlaying = true
  guessNumber.value.message = `请猜一个${guessNumber.value.minRange}到${guessNumber.value.maxRange}之间的数字`
  guessNumber.value.winner = ''
}

// 提交猜测
const submitGuess = (player) => {
  const playerName = player === 'boy' ? boyName.value : girlName.value
  const guessValue = player === 'boy' ? guessNumber.value.boyGuess : guessNumber.value.girlGuess

  if (guessValue === null || guessValue === undefined) {
    ElMessage.warning('请输入一个数字')
    return
  }

  const guess = parseInt(guessValue)
  if (Number.isNaN(guess)) {
    ElMessage.warning('请输入有效的数字')
    return
  }

  guessNumber.value.attempts++

  if (guess === guessNumber.value.targetNumber) {
    guessNumber.value.message = `恭喜${playerName}猜对了！答案是${guessNumber.value.targetNumber}，共猜了${guessNumber.value.attempts}次`
    guessNumber.value.winner = playerName

    // 记录到聊天
    chatMessages.value.push({
      id: Date.now(),
      sender: '系统',
      content: `🎮 猜数字游戏：${playerName}赢了！答案是${guessNumber.value.targetNumber}，共猜了${guessNumber.value.attempts}次`,
      timestamp: new Date().toLocaleTimeString()
    })
  } else if (guess < guessNumber.value.targetNumber) {
    guessNumber.value.message = `${playerName}猜的${guess}太小了，再大一点`
    guessNumber.value.minRange = Math.max(guess + 1, guessNumber.value.minRange)
  } else {
    guessNumber.value.message = `${playerName}猜的${guess}太大了，再小一点`
    guessNumber.value.maxRange = Math.min(guess - 1, guessNumber.value.maxRange)
  }

  if (player === 'boy') {
    guessNumber.value.boyGuess = null
  } else {
    guessNumber.value.girlGuess = null
  }
}

// 情书接龙游戏
const loveLetter = ref({
  sentences: [
    '遇见你是我生命中最美好的意外，',
    '每一次与你对视，我的心都会加速跳动，',
    '你的笑容如阳光般温暖，照亮了我的世界，',
    '无论多远的距离，都无法阻隔我对你的思念，',
    '与你在一起的每一刻，都是我生命中的珍宝，'
  ],
  currentSentence: '',
  playerInput: '',
  chain: [],
  isPlaying: false,
  currentPlayer: ''
})

// 开始情书接龙游戏
const startLoveLetter = () => {
  const randomIndex = Math.floor(Math.random() * loveLetter.value.sentences.length)
  loveLetter.value.currentSentence = loveLetter.value.sentences[randomIndex]
  loveLetter.value.chain = [loveLetter.value.currentSentence]
  loveLetter.value.playerInput = ''
  loveLetter.value.isPlaying = true
  loveLetter.value.currentPlayer = boyName.value
}

// 提交情书接龙
const submitLoveLetter = () => {
  if (!loveLetter.value.playerInput.trim()) {
    ElMessage.warning('请输入内容继续接龙')
    return
  }

  // 添加到接龙链
  loveLetter.value.chain.push(loveLetter.value.playerInput)

  // 切换玩家
  loveLetter.value.currentPlayer = loveLetter.value.currentPlayer === boyName.value ? girlName.value : boyName.value

  // 记录到聊天
  if (loveLetter.value.chain.length > 3) {
    chatMessages.value.push({
      id: Date.now(),
      sender: '系统',
      content: `💌 情书接龙：${loveLetter.value.chain.join('')}`,
      timestamp: new Date().toLocaleTimeString()
    })

    // 重置游戏
    loveLetter.value.isPlaying = false
  } else {
    // 继续游戏
    loveLetter.value.currentSentence = loveLetter.value.playerInput
    loveLetter.value.playerInput = ''
  }
}

// 本地持久化与初始化
onMounted(() => {
  try {
    const storedBoy = localStorage.getItem(STORAGE_KEYS.boyName)
    const storedGirl = localStorage.getItem(STORAGE_KEYS.girlName)
    const storedDate = localStorage.getItem(STORAGE_KEYS.anniversaryDate)
    const storedChat = localStorage.getItem(STORAGE_KEYS.chatMessages)
    const storedTab = localStorage.getItem(STORAGE_KEYS.activeTab)

    if (storedBoy) boyName.value = storedBoy
    if (storedGirl) girlName.value = storedGirl
    if (storedDate) anniversaryDate.value = storedDate
    if (storedTab) activeName.value = storedTab
    if (storedChat) {
      const parsed = JSON.parse(storedChat)
      if (Array.isArray(parsed)) chatMessages.value = parsed
    }
  } catch (e) {
    // ignore malformed storage
  }

  if (chatMessages.value.length === 0) {
    chatMessages.value.push({
      id: Date.now(),
      sender: '系统',
      content: '欢迎来到情侣互动小游戏！在这里你们可以聊天、记录纪念日、玩互动游戏，享受甜蜜时光~',
      timestamp: new Date().toLocaleTimeString()
    })
  }

  nextTick(() => {
    const el = chatContainerRef.value
    if (el) el.scrollTop = el.scrollHeight
  })
})

watch(boyName, (v) => localStorage.setItem(STORAGE_KEYS.boyName, v))
watch(girlName, (v) => localStorage.setItem(STORAGE_KEYS.girlName, v))
watch(anniversaryDate, (v) => localStorage.setItem(STORAGE_KEYS.anniversaryDate, v || ''))
watch(activeName, (v) => localStorage.setItem(STORAGE_KEYS.activeTab, v))
watch(chatMessages, (v) => {
  localStorage.setItem(STORAGE_KEYS.chatMessages, JSON.stringify(v))
  nextTick(() => {
    const el = chatContainerRef.value
    if (el) el.scrollTop = el.scrollHeight
  })
}, { deep: true })
</script>

<template>
  <div class="couple-game">
    <h1 class="app-title">情侣互动小游戏</h1>

    <!-- 昵称设置区域 -->
    <el-card class="name-card">
      <div class="name-inputs">
        <el-input v-model="boyName" placeholder="他的昵称" class="name-input boy-name">
          <template #prepend>
            <el-icon>
              <Male />
            </el-icon>
          </template>
        </el-input>

        <div class="heart-icon">❤️</div>

        <el-input v-model="girlName" placeholder="她的昵称" class="name-input girl-name">
          <template #prepend>
            <el-icon>
              <Female />
            </el-icon>
          </template>
        </el-input>
      </div>

      <!-- 纪念日设置 -->
      <div class="anniversary-section">
        <el-date-picker v-model="anniversaryDate" type="date" placeholder="设置你们的纪念日"
          :disabled-date="date => date > today" format="YYYY-MM-DD" value-format="YYYY-MM-DD"
          class="anniversary-picker" />

        <div v-if="anniversaryDate" class="days-together">
          <div class="days-count">{{ daysTogether }}</div>
          <div class="days-label">天</div>
          <div class="together-text">在一起</div>
        </div>
      </div>
    </el-card>

    <!-- 主要内容区域 -->
    <el-tabs v-model="activeName" class="main-tabs">
      <el-tab-pane label="聊天" name="chat">
        <!-- 聊天区域 -->
        <el-card class="chat-card">
          <template #header>
            <div class="chat-header">
              <span>甜蜜聊天室</span>
              <el-button type="danger" plain size="small" @click="clearChat">
                清空聊天
              </el-button>
            </div>
          </template>

          <div class="chat-container" ref="chatContainerRef">
            <div v-for="msg in chatMessages" :key="msg.id" :class="['message',
              msg.sender === boyName ? 'boy-message' :
                msg.sender === girlName ? 'girl-message' : 'system-message']">
              <div class="message-sender">{{ msg.sender }}</div>
              <div class="message-content">{{ msg.content }}</div>
              <div class="message-time">{{ msg.timestamp }}</div>
            </div>
          </div>

          <div class="message-input">
            <el-input v-model="newMessage" placeholder="输入甜蜜话语..." @keyup.enter="sendMessage">
              <template #append>
                <el-button @click="sendMessage">发送</el-button>
              </template>
            </el-input>
          </div>
        </el-card>
      </el-tab-pane>

      <el-tab-pane label="小游戏" name="games">
        <!-- 游戏区域 -->
        <el-card class="games-card">
          <el-tabs tab-position="left" class="games-tabs">
            <!-- 真心话大冒险 -->
            <el-tab-pane label="真心话大冒险" name="truth-or-dare">
              <div class="game-container">
                <h3>真心话大冒险</h3>
                <p class="game-desc">随机抽取问题或挑战，增进彼此了解和互动</p>

                <div class="game-controls">
                  <el-radio-group v-model="truthOrDare.mode" class="mode-selector">
                    <el-radio-button label="truth">真心话</el-radio-button>
                    <el-radio-button label="dare">大冒险</el-radio-button>
                  </el-radio-group>

                  <el-button type="primary" @click="startTruthOrDare">开始游戏</el-button>
                </div>

                <div v-if="truthOrDare.isPlaying" class="game-result">
                  <el-card shadow="always" class="question-card">
                    <h4>{{ truthOrDare.mode === 'truth' ? '真心话问题' : '大冒险挑战' }}</h4>
                    <p class="question-text">{{ truthOrDare.currentQuestion }}</p>
                  </el-card>
                </div>
              </div>
            </el-tab-pane>

            <!-- 猜数字游戏 -->
            <el-tab-pane label="猜数字" name="guess-number">
              <div class="game-container">
                <h3>猜数字游戏</h3>
                <p class="game-desc">猜一个1-100之间的数字，看谁最先猜中</p>

                <div class="game-controls">
                  <el-button type="primary" @click="startGuessNumber"
                    :disabled="guessNumber.isPlaying && !guessNumber.winner">
                    {{ guessNumber.isPlaying && !guessNumber.winner ? '游戏进行中' : '开始游戏' }}
                  </el-button>
                </div>

                <div v-if="guessNumber.isPlaying" class="game-result">
                  <el-alert :title="guessNumber.message" :type="guessNumber.winner ? 'success' : 'info'"
                    :closable="false" class="guess-message" />

                  <div v-if="!guessNumber.winner" class="guess-inputs">
                    <div class="player-guess">
                      <h4>{{ boyName }}的猜测</h4>
                      <div class="guess-input-group">
                        <el-input-number v-model="guessNumber.boyGuess" :min="guessNumber.minRange"
                          :max="guessNumber.maxRange" class="guess-input" />
                        <el-button type="primary" @click="submitGuess('boy')">猜!</el-button>
                      </div>
                    </div>

                    <div class="player-guess">
                      <h4>{{ girlName }}的猜测</h4>
                      <div class="guess-input-group">
                        <el-input-number v-model="guessNumber.girlGuess" :min="guessNumber.minRange"
                          :max="guessNumber.maxRange" class="guess-input" />
                        <el-button type="primary" @click="submitGuess('girl')">猜!</el-button>
                      </div>
                    </div>
                  </div>
                  <div v-else style="margin-top: 12px;">
                    <el-button type="primary" @click="startGuessNumber">再来一局</el-button>
                  </div>
                </div>
              </div>
            </el-tab-pane>

            <!-- 情书接龙 -->
            <el-tab-pane label="情书接龙" name="love-letter">
              <div class="game-container">
                <h3>情书接龙</h3>
                <p class="game-desc">轮流接续情话，共同创作一封甜蜜情书</p>

                <div class="game-controls">
                  <el-button type="primary" @click="startLoveLetter" :disabled="loveLetter.isPlaying">
                    {{ loveLetter.isPlaying ? '游戏进行中' : '开始游戏' }}
                  </el-button>
                </div>

                <div v-if="loveLetter.isPlaying" class="game-result">
                  <el-card shadow="always" class="letter-card">
                    <h4>当前情书内容</h4>
                    <p class="letter-text">{{ loveLetter.chain.join('') }}</p>

                    <div class="letter-input">
                      <h4>轮到 {{ loveLetter.currentPlayer }} 接龙</h4>
                      <el-input v-model="loveLetter.playerInput" type="textarea" :rows="2" placeholder="继续接龙..."
                        class="letter-textarea" />
                      <el-button type="primary" @click="submitLoveLetter">提交</el-button>
                    </div>
                  </el-card>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped>
/* 整体样式与主题 */
.couple-game {
  max-width: 1000px;
  margin: 20px auto;
  padding: 20px;
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', '微软雅黑', Arial, sans-serif;
  background-color: #fdf0f5;
  /* 浅粉色背景 */
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(255, 107, 129, 0.1);
}

.app-title {
  text-align: center;
  color: #e91e63;
  /* 深粉色 */
  margin-bottom: 25px;
  font-weight: 700;
  font-size: 2.5em;
  letter-spacing: 2px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.05);
}

/* 通用卡片样式 */
.el-card {
  border-radius: 16px;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  background-color: #fdf0f5;
  /* 浅粉色 */
}

.el-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

/* 昵称设置区域 */
.name-card {
  margin-bottom: 25px;
  background: linear-gradient(135deg, #fff5f7 0%, #ffffff 100%);
}

.name-inputs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 25px;
}

.name-input {
  width: 40%;
}

.boy-name :deep(.el-input__wrapper) {
  background-color: #bbdefb !important;
  /* 浅蓝色 */
  box-shadow: none !important;
}

.girl-name :deep(.el-input__wrapper) {
  background-color: #f8bbd0 !important;
  /* 浅粉色 */
  box-shadow: none !important;
}

.heart-icon {
  font-size: 30px;
  color: #e91e63;
  animation: heartbeat 1.5s infinite ease-in-out;
}

@keyframes heartbeat {

  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.3);
  }
}

/* 纪念日区域 */
.anniversary-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.anniversary-picker {
  width: 40%;
}

.days-together {
  display: flex;
  align-items: baseline;
  background: linear-gradient(135deg, #ff8a9a, #ff6b81);
  color: white;
  padding: 12px 25px;
  border-radius: 50px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}

.days-count {
  font-size: 36px;
  font-weight: bold;
  margin-right: 8px;
}

.days-label {
  font-size: 18px;
  margin-right: 12px;
}

.together-text {
  font-size: 18px;
  font-weight: 300;
}

/* 主要内容区域 */
.main-tabs {
  margin-top: 25px;
}

/* 聊天区域 */
.chat-card {
  height: 550px;
  display: flex;
  flex-direction: column;
}

.chat-card :deep(.el-card__body) {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 15px;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.2em;
  font-weight: 600;
  color: #333;
}

.chat-container {
  flex: 1;
  overflow-y: auto;
  padding: 15px;
  background-color: #f9fafb;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* 美化滚动条 */
.chat-container::-webkit-scrollbar {
  width: 6px;
}

.chat-container::-webkit-scrollbar-thumb {
  background: #e91e63;
  border-radius: 3px;
}

.chat-container::-webkit-scrollbar-track {
  background: #f9fafb;
}

.message {
  max-width: 75%;
  padding: 12px 18px;
  border-radius: 20px;
  position: relative;
  display: flex;
  flex-direction: column;
}

.boy-message {
  align-self: flex-start;
  background-color: #bbdefb;
  border-bottom-left-radius: 4px;
}

.girl-message {
  align-self: flex-end;
  background-color: #f8bbd0;
  border-bottom-right-radius: 4px;
  text-align: left;
}

.system-message {
  align-self: center;
  background-color: #f0f2f5;
  color: #888;
  text-align: center;
  max-width: 90%;
  font-size: 0.9em;
  padding: 8px 12px;
}

.message-sender {
  font-weight: bold;
  margin-bottom: 6px;
  font-size: 0.95em;
}

.message-content {
  word-break: break-word;
  line-height: 1.6;
}

.message-time {
  font-size: 12px;
  color: #999;
  margin-top: 8px;
  align-self: flex-end;
}

.boy-message .message-time,
.system-message .message-time {
  align-self: flex-end;
}

.girl-message .message-time {
  align-self: flex-end;
}

.message-input {
  margin-top: 15px;
}

/* 游戏区域 */
.games-card {
  min-height: 550px;
}

.games-tabs {
  height: 100%;
}

.game-container {
  padding: 10px 25px;
  text-align: center;
}

.game-container h3 {
  font-size: 1.8em;
  color: #ff6b81;
  margin-bottom: 10px;
}

.game-desc {
  color: #777;
  margin-bottom: 25px;
  font-size: 1.1em;
}

.game-controls {
  margin-bottom: 25px;
  display: flex;
  gap: 15px;
  justify-content: center;
}

.game-result {
  margin-top: 25px;
  padding: 20px;
  background-color: rgba(255, 255, 255, 0.7);
  border-radius: 12px;
}

/* 真心话大冒险 */
.question-card {
  background: linear-gradient(135deg, #fff8e1, #ffecb3);
}

.question-text {
  font-size: 1.3em;
  color: #c56c00;
  font-weight: 500;
  padding: 10px;
}

/* 猜数字游戏 */
.guess-message {
  margin-bottom: 25px;
}

.guess-inputs {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 25px;
}

.player-guess {
  text-align: center;
  padding: 20px;
  border-radius: 12px;
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.07);
  width: 45%;
}

.player-guess h4 {
  margin-bottom: 15px;
  font-size: 1.2em;
}

.guess-input-group {
  display: flex;
  gap: 10px;
  justify-content: center;
}

/* 情书接龙 */
.letter-card {
  background: linear-gradient(135deg, #f8bbd0, #fce4ec);
}

.letter-text {
  font-size: 1.1em;
  line-height: 1.7;
  color: #ad1457;
  margin-bottom: 25px;
  font-style: italic;
}

.letter-input {
  margin-top: 20px;
}

.letter-textarea {
  margin-bottom: 15px;
}

/* 按钮样式 */
.el-button--primary {
  background-color: #e91e63;
  border-color: #e91e63;
}

.el-button--primary:hover {
  background-color: #c2185b;
  border-color: #c2185b;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .couple-game {
    padding: 10px;
    margin: 10px;
  }

  .name-inputs,
  .anniversary-section {
    flex-direction: column;
    gap: 15px;
  }

  .name-input,
  .anniversary-picker {
    width: 90%;
  }

  .guess-inputs {
    flex-direction: column;
    gap: 15px;
  }

  .player-guess {
    width: 100%;
  }

  .chat-card,
  .games-card {
    height: auto;
    min-height: 450px;
  }
}
</style>
