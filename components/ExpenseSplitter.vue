<template>
  <div class="glass-card p-6 bg-gradient-to-br from-dark-800/80 via-dark-800/60 to-brand-violet/10 border-brand-violet/30">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h2 class="text-lg font-bold text-white font-display flex items-center gap-2">
          💰 สรุปประมาณการค่าใช้จ่าย (หารกัน)
        </h2>
        <p class="text-xs text-slate-400 mt-0.5">
          คำนวณจากพูลวิลล่าที่คะแนนโหวตนำอยู่ ณ ปัจจุบัน (พัก {{ tripInfo.stayNights }} คืน)
        </p>
      </div>
      <span class="text-xs bg-brand-pink/20 text-brand-pink border border-brand-pink/30 px-3 py-1 rounded-full font-bold">
        พัก {{ tripInfo.stayNights }} คืน
      </span>
    </div>

    <!-- Winning Villa Highlight Bar -->
    <div v-if="winningVilla" class="bg-dark-700/60 p-4 rounded-xl border border-white/10 mb-6 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <img :src="winningVilla.image" class="w-12 h-12 rounded-lg object-cover" />
        <div>
          <span class="text-[10px] text-brand-cyan font-bold block">🏠 พูลวิลล่าอันดับ 1 ที่นำโหวต</span>
          <span class="text-sm font-bold text-white block line-clamp-1">{{ winningVilla.name }}</span>
          <span class="text-xs text-slate-400">฿{{ winningVilla.pricePerNight.toLocaleString() }} / คืน</span>
        </div>
      </div>
      <div class="text-right">
        <span class="text-xs text-slate-400 block">ค่าห้องพัก {{ tripInfo.stayNights }} คืน</span>
        <span class="text-base font-bold text-amber-400">฿{{ (winningVilla.pricePerNight * tripInfo.stayNights).toLocaleString() }}</span>
      </div>
    </div>

    <!-- Breakdown Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div class="bg-dark-900/60 p-4 rounded-xl border border-white/5 text-center">
        <span class="text-xs text-slate-400 block mb-1">🏠 ค่าที่พักรวม ({{ tripInfo.stayNights }} คืน)</span>
        <span class="text-xl font-bold text-white">
          ฿{{ winningVilla ? (winningVilla.pricePerNight * tripInfo.stayNights).toLocaleString() : 0 }}
        </span>
      </div>

      <div class="bg-dark-900/60 p-4 rounded-xl border border-white/5 text-center relative">
        <span class="text-xs text-slate-400 block mb-1">🍔 งบอาหาร เครื่องดื่ม เครื่องปิ้งย่าง</span>
        <div class="flex items-center justify-center gap-1">
          <span class="text-xl font-bold text-brand-cyan">฿</span>
          <input 
            v-model.number="sharedBudget" 
            type="number" 
            class="w-24 bg-transparent text-xl font-bold text-brand-cyan text-center border-b border-brand-cyan/40 outline-none"
          />
        </div>
        <span class="text-[10px] text-slate-500 block mt-1">(ปรับเปลี่ยนงบได้)</span>
      </div>

      <div class="bg-gradient-to-r from-brand-cyan/20 to-brand-blue/20 p-4 rounded-xl border border-brand-cyan/40 text-center shadow-neon-cyan">
        <span class="text-xs text-brand-cyan font-bold block mb-1">👥 หารเฉลี่ยต่อคน ({{ confirmedFriendsCount }} คน)</span>
        <span class="text-3xl font-black text-white font-display">
          ฿{{ costPerPerson.toLocaleString() }}
        </span>
        <span class="text-[10px] text-slate-300 block mt-0.5">/ คน สำหรับทั้งทริป</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { tripInfo, winningVilla, sharedBudget, confirmedFriendsCount, costPerPerson } = useTripStore()
</script>
