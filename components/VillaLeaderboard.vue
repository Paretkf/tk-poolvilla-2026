<template>
  <div class="glass-card p-6 border-brand-cyan/20">
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🏆</span>
        <h2 class="text-lg font-bold text-white font-display">
          สรุปผลการโหวตที่พักยอดนิยม
        </h2>
      </div>
      <span class="text-xs bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/30 px-3 py-1 rounded-full font-medium">
        รวม {{ totalVotesCount }} คะแนนโหวต
      </span>
    </div>

    <!-- Leaderboard Items -->
    <div class="space-y-4">
      <div 
        v-for="(villa, index) in sortedVillas" 
        :key="villa.id"
        class="bg-dark-700/40 p-3.5 rounded-xl border border-white/5 transition-all"
        :class="{ 'border-brand-cyan/40 bg-brand-cyan/5': index === 0 && villa.votes.length > 0 }"
      >
        <div class="flex items-center justify-between text-xs font-semibold mb-1.5">
          <div class="flex items-center gap-2">
            <span 
              class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold"
              :class="index === 0 ? 'bg-amber-400 text-dark-900' : index === 1 ? 'bg-slate-300 text-dark-900' : 'bg-amber-700/50 text-amber-200'"
            >
              {{ index + 1 }}
            </span>
            <span class="text-white line-clamp-1 max-w-[200px] sm:max-w-md">{{ villa.name }}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-brand-cyan font-bold">{{ villa.votes.length }} คะแนน</span>
            <span class="text-slate-400 text-[11px]">({{ getPercentage(villa.votes.length) }}%)</span>
          </div>
        </div>

        <!-- Progress Bar -->
        <div class="w-full h-2.5 bg-dark-900 rounded-full overflow-hidden p-0.5 border border-white/5">
          <div 
            class="h-full rounded-full transition-all duration-500 bg-gradient-to-r"
            :class="index === 0 ? 'from-brand-cyan to-brand-blue shadow-neon-cyan' : 'from-brand-pink/70 to-brand-violet/70'"
            :style="{ width: getPercentage(villa.votes.length) + '%' }"
          ></div>
        </div>

        <!-- Voters list tags -->
        <div v-if="villa.votes.length > 0" class="mt-2 flex items-center gap-1 flex-wrap">
          <span class="text-[10px] text-slate-400">ผู้โหวต:</span>
          <span 
            v-for="(voter, vIdx) in villa.votes" 
            :key="vIdx" 
            class="text-[10px] bg-white/10 text-slate-200 px-2 py-0.5 rounded-md"
          >
            👤 {{ voter }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { villas, totalVotesCount } = useTripStore()

const sortedVillas = computed(() => {
  return [...villas.value].sort((a, b) => b.votes.length - a.votes.length)
})

const getPercentage = (count: number) => {
  if (totalVotesCount.value === 0) return 0
  return Math.round((count / totalVotesCount.value) * 100)
}
</script>
