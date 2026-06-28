<template>
  <div class="min-h-screen pb-16">
    <!-- Navbar -->
    <Navbar @open-modal="isModalOpen = true" />

    <!-- Main Container -->
    <main class="max-w-7xl mx-auto px-4 sm:px-8 pt-8 space-y-8">
      
      <!-- Hero Countdown Banner -->
      <section class="glass-card p-6 sm:p-8 bg-gradient-to-r from-dark-800/90 via-dark-800/70 to-brand-violet/20 relative overflow-hidden">
        <div class="absolute -right-10 -bottom-10 w-64 h-64 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none"></div>
        <div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span class="px-3 py-1 bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/30 rounded-full text-xs font-bold inline-block mb-3 shadow-neon-cyan">
              🏖️ ทริปพูลวิลล่าแก๊งเพื่อน
            </span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight leading-tight">
              เลือกพูลวิลล่าในดวงใจ <br class="hidden sm:inline" />
              <span class="gradient-text">แล้วเตรียมปาร์ตี้กันเลย!</span>
            </h2>
            <p class="text-slate-300 text-sm mt-2 max-w-xl leading-relaxed">
              ร่วมโหวตพูลวิลล่าที่คุณชอบที่สุด เช็คว่ามีเพื่อนคนไหนไปบ้าง พร้อมคำนวณงบประมาณหารเฉลี่ยต่อคนได้ทันทีในที่เดียว
            </p>
          </div>

          <!-- Dynamic Countdown Box -->
          <div class="bg-dark-900/80 border border-white/10 p-5 rounded-2xl shadow-xl flex items-center gap-4 text-center">
            <div>
              <span class="text-3xl font-black text-brand-cyan font-display block">{{ countdown.days }}</span>
              <span class="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">วัน</span>
            </div>
            <span class="text-2xl text-slate-600">:</span>
            <div>
              <span class="text-3xl font-black text-brand-blue font-display block">{{ countdown.hours }}</span>
              <span class="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">ชั่วโมง</span>
            </div>
            <span class="text-2xl text-slate-600">:</span>
            <div>
              <span class="text-3xl font-black text-brand-pink font-display block">{{ countdown.minutes }}</span>
              <span class="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">นาที</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Live Leaderboard Section -->
      <section>
        <VillaLeaderboard />
      </section>

      <!-- Villa Voting Cards Section -->
      <section>
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-xl font-bold text-white font-display flex items-center gap-2">
              🏡 พูลวิลล่าที่เปิดให้โหวต ({{ villas.length }} แห่ง)
            </h2>
            <p class="text-xs text-slate-400 mt-1">
              คลิกปุ่ม "โหวตที่พักนี้" เพื่อลงคะแนนให้วิลล่าที่คุณต้องการพัก
            </p>
          </div>
          <button 
            @click="isModalOpen = true" 
            class="glass-button-secondary text-xs py-2 px-3 hidden sm:flex"
          >
            + เสนอวิลล่าใหม่
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <VillaCard 
            v-for="villa in villas" 
            :key="villa.id" 
            :villa="villa" 
            :is-winner="winningVilla?.id === villa.id"
          />
        </div>
      </section>

      <!-- Friend Roster Section -->
      <section>
        <FriendRoster />
      </section>
    </main>

    <!-- Add Villa Modal -->
    <AddVillaModal 
      :is-open="isModalOpen" 
      @close="isModalOpen = false" 
    />
  </div>
</template>

<script setup lang="ts">
const { tripInfo, villas, winningVilla } = useTripStore()
const isModalOpen = ref(false)

const countdown = reactive({
  days: '00',
  hours: '00',
  minutes: '00'
})

const updateCountdown = () => {
  const target = new Date(tripInfo.value.targetDate).getTime()
  const now = new Date().getTime()
  const diff = target - now

  if (diff <= 0) {
    countdown.days = '00'
    countdown.hours = '00'
    countdown.minutes = '00'
    return
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

  countdown.days = String(days).padStart(2, '0')
  countdown.hours = String(hours).padStart(2, '0')
  countdown.minutes = String(minutes).padStart(2, '0')
}

let timer: any = null
onMounted(() => {
  updateCountdown()
  timer = setInterval(updateCountdown, 60000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>
