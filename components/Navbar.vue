<template>
  <header class="sticky top-0 z-40 backdrop-blur-md bg-dark-900/80 border-b border-white/10 py-4 px-4 sm:px-8">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <!-- Logo & Trip Title -->
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-cyan via-brand-blue to-brand-pink p-0.5 shadow-neon-cyan flex-shrink-0">
          <div class="w-full h-full bg-dark-900 rounded-[14px] flex items-center justify-center text-2xl">
            🏖️
          </div>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h1 class="text-xl font-bold text-white tracking-wide font-display">
              {{ tripInfo.title }}
            </h1>
          </div>
          <p class="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
            <span>📅 {{ tripInfo.date }}</span>
            <span>•</span>
            <span class="text-brand-cyan font-medium">{{ tripInfo.location }}</span>
          </p>
        </div>
      </div>

      <!-- Quick Stats & Voter Switcher & Action Button -->
      <div class="flex items-center gap-3 flex-wrap justify-center">
        <!-- Voter Switcher (For testing multi-user voting) -->
        <div class="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-300">
          <span class="text-slate-400 font-medium">👤 คุณคือ:</span>
          <select 
            v-model="currentUser" 
            class="bg-dark-800 text-brand-cyan font-semibold outline-none border border-brand-cyan/30 rounded-lg px-2 py-1 cursor-pointer hover:border-brand-cyan"
          >
            <option v-for="friend in friends" :key="friend.id" :value="friend.name">
              {{ friend.name }}
            </option>
          </select>
        </div>

        <!-- Add Villa Modal Trigger Button -->
        <button 
          @click="$emit('open-modal')" 
          class="glass-button-primary text-xs font-semibold py-2.5 px-4"
        >
          <span class="text-base">✨</span> เสนอพูลวิลล่าใหม่
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const { tripInfo, currentUser, friends } = useTripStore()
defineEmits(['open-modal'])
</script>
