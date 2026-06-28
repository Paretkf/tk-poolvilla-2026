<template>
  <div class="glass-card p-6">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h2 class="text-lg font-bold text-white font-display flex items-center gap-2">
          👥 แก๊งเพื่อนในทริป (RSVP)
        </h2>
        <p class="text-xs text-slate-400 mt-0.5">
          เช็คสถานะการเดินทาง เพื่อคำนวณงบประมาณเฉลี่ยต่อคน
        </p>
      </div>
      <span class="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full font-bold">
        ไปแน่นอน {{ confirmedFriendsCount }} คน
      </span>
    </div>

    <!-- Add Friend Inline Input -->
    <form @submit.prevent="handleAddFriend" class="flex gap-2 mb-4">
      <input 
        v-model="newFriendName" 
        type="text" 
        placeholder="เพิ่มชื่อเพื่อนในกลุ่ม..." 
        class="bg-dark-700/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white outline-none focus:border-brand-cyan flex-grow"
      />
      <button 
        type="submit" 
        class="glass-button-secondary text-xs py-2 px-3 flex-shrink-0"
      >
        + เพิ่มเพื่อน
      </button>
    </form>

    <!-- Friends List Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
      <div 
        v-for="friend in friends" 
        :key="friend.id"
        class="bg-dark-700/40 p-3 rounded-xl border border-white/5 flex items-center justify-between gap-3"
      >
        <div class="flex items-center gap-2.5">
          <img 
            :src="friend.avatar" 
            :alt="friend.name" 
            class="w-9 h-9 rounded-full object-cover ring-2 ring-white/10"
          />
          <div>
            <span class="font-bold text-xs text-white block">{{ friend.name }}</span>
            <span 
              class="text-[10px] inline-block font-semibold mt-0.5"
              :class="{
                'text-emerald-400': friend.status === 'confirmed',
                'text-amber-400': friend.status === 'deciding',
                'text-rose-400': friend.status === 'declined'
              }"
            >
              {{ friend.status === 'confirmed' ? '✅ ไปแน่นอน' : friend.status === 'deciding' ? '❓ รอตัดสินใจ' : '❌ ไปไม่ได้' }}
            </span>
          </div>
        </div>

        <!-- Status Toggle Select -->
        <select 
          :value="friend.status" 
          @change="e => updateFriendStatus(friend.id, (e.target as HTMLSelectElement).value as any)"
          class="bg-dark-900 border border-white/10 text-[11px] text-slate-300 rounded-lg px-2 py-1 outline-none cursor-pointer"
        >
          <option value="confirmed">ไปแน่</option>
          <option value="deciding">ลังเล</option>
          <option value="declined">ไม่ไป</option>
        </select>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { friends, confirmedFriendsCount, addFriend, updateFriendStatus } = useTripStore()
const newFriendName = ref('')

const handleAddFriend = () => {
  if (newFriendName.value) {
    addFriend(newFriendName.value)
    newFriendName.value = ''
  }
}
</script>
