<template>
  <div 
    class="glass-card overflow-hidden flex flex-col justify-between group relative transition-all duration-300"
    :class="{ 'border-brand-cyan/60 shadow-neon-cyan ring-1 ring-brand-cyan/40': isWinner }"
  >
    <!-- Winner / Top Voted Badge -->
    <div v-if="isWinner" class="absolute top-3 left-3 z-20 bg-gradient-to-r from-amber-400 to-amber-600 text-dark-900 font-bold text-xs px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5 animate-pulse">
      👑 อันดับ 1 ยอดนิยม (คะแนนนำ)
    </div>

    <div>
      <!-- Villa Image Carousel / Gallery Preview -->
      <div class="relative h-56 overflow-hidden bg-dark-700">
        <img 
          :src="villa.image" 
          :alt="villa.name" 
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent"></div>
        
        <!-- Location tag -->
        <div class="absolute bottom-3 left-3 bg-dark-900/80 backdrop-blur-md text-xs font-medium px-2.5 py-1 rounded-lg border border-white/10 text-brand-cyan">
          📍 {{ villa.location }}
        </div>

        <!-- Price Tag -->
        <div class="absolute bottom-3 right-3 text-right">
          <span class="text-2xl font-black text-white font-display">฿{{ villa.pricePerNight.toLocaleString() }}</span>
          <span class="text-[10px] text-slate-300 block">/ คืน</span>
        </div>
      </div>

      <!-- Content Details -->
      <div class="p-5">
        <h3 class="text-lg font-bold text-white group-hover:text-brand-cyan transition-colors line-clamp-1">
          {{ villa.name }}
        </h3>
        <p class="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
          {{ villa.description }}
        </p>

        <!-- Room Specs Grid -->
        <div class="grid grid-cols-3 gap-2 my-4 bg-dark-700/50 p-2.5 rounded-xl border border-white/5 text-center text-xs">
          <div>
            <span class="text-slate-400 block text-[10px]">👥 รองรับได้</span>
            <span class="font-bold text-white mt-0.5 block">{{ villa.maxGuests }} คน</span>
          </div>
          <div class="border-x border-white/10">
            <span class="text-slate-400 block text-[10px]">🛏️ ห้องนอน</span>
            <span class="font-bold text-white mt-0.5 block">{{ villa.bedrooms }} ห้อง</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">🚿 ห้องน้ำ</span>
            <span class="font-bold text-white mt-0.5 block">{{ villa.bathrooms }} ห้อง</span>
          </div>
        </div>

        <!-- Amenities Chips -->
        <div class="flex flex-wrap gap-1.5 mb-4">
          <span 
            v-for="(amenity, idx) in villa.amenities" 
            :key="idx" 
            class="text-[11px] bg-white/5 border border-white/10 text-slate-300 px-2 py-0.5 rounded-md"
          >
            ✨ {{ amenity }}
          </span>
        </div>
      </div>
    </div>

    <!-- Footer Voting Section -->
    <div class="p-5 pt-0 mt-auto border-t border-white/5 pt-4">
      <!-- Friends who voted avatar row -->
      <div class="flex items-center justify-between mb-3">
        <div class="flex items-center gap-1">
          <span class="text-xs text-slate-400 font-medium">คะแนนโหวต ({{ villa.votes.length }} คน):</span>
        </div>
        <div class="flex -space-x-2 overflow-hidden">
          <span 
            v-for="(voter, i) in villa.votes" 
            :key="i"
            class="inline-block h-6 w-6 rounded-full ring-2 ring-dark-900 bg-gradient-to-tr from-brand-cyan to-brand-pink text-[10px] font-bold text-dark-900 flex items-center justify-center shadow-md"
            :title="voter"
          >
            {{ voter.charAt(0) }}
          </span>
          <span v-if="villa.votes.length === 0" class="text-xs text-slate-500 italic">ยังไม่มีโหวต</span>
        </div>
      </div>

      <!-- Vote Button -->
      <button 
        @click="toggleVote(villa.id)"
        class="w-full py-2.5 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2"
        :class="hasVoted 
          ? 'bg-gradient-to-r from-brand-pink to-brand-violet text-white shadow-neon-pink hover:brightness-110 active:scale-95' 
          : 'bg-white/10 hover:bg-brand-cyan/20 hover:text-brand-cyan text-slate-200 border border-white/10 active:scale-95'"
      >
        <span class="text-base">{{ hasVoted ? '💖 โหวตแล้ว' : '🤍 กดโหวตที่พักนี้' }}</span>
        <span v-if="hasVoted" class="text-xs bg-white/20 px-2 py-0.5 rounded-full">(โหวตโดย {{ currentUser }})</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Villa } from '~/types/villa'

const props = defineProps<{
  villa: Villa
  isWinner: boolean
}>()

const { currentUser, toggleVote } = useTripStore()

const hasVoted = computed(() => {
  return props.villa.votes.includes(currentUser.value)
})
</script>
