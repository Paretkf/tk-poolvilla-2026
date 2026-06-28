<template>
  <Teleport to="body">
    <div 
      v-if="isOpen" 
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/80 backdrop-blur-md animate-fade-in"
      @click.self="$emit('close')"
    >
      <div class="glass-card max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 border-white/20 shadow-2xl relative">
        <!-- Close button -->
        <button 
          @click="$emit('close')" 
          class="absolute top-4 right-4 text-slate-400 hover:text-white w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
        >
          ✕
        </button>

        <!-- Header -->
        <div class="mb-6">
          <h3 class="text-xl font-bold text-white font-display flex items-center gap-2">
            🏡 เสนอพูลวิลล่าใหม่เข้าร่วมโหวต
          </h3>
          <p class="text-xs text-slate-400 mt-1">
            กรอกรายละเอียดพูลวิลล่าที่เพื่อน ๆ สนใจ เพื่อเปิดให้ทุกคนร่วมลงคะแนน
          </p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-4 text-xs">
          <div>
            <label class="block font-medium text-slate-300 mb-1">ชื่อพูลวิลล่า *</label>
            <input 
              v-model="form.name" 
              type="text" 
              required 
              placeholder="เช่น Sun & Sea Poolvilla Pattaya"
              class="w-full bg-dark-700 border border-white/10 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-brand-cyan transition-colors"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-300 mb-1">ทำเล / พิกัด *</label>
              <input 
                v-model="form.location" 
                type="text" 
                required 
                placeholder="เช่น หาดจอมเทียน, พัทยา"
                class="w-full bg-dark-700 border border-white/10 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-brand-cyan transition-colors"
              />
            </div>
            <div>
              <label class="block font-medium text-slate-300 mb-1">ราคาต่อคืน (บาท) *</label>
              <input 
                v-model.number="form.pricePerNight" 
                type="number" 
                required 
                placeholder="12000"
                class="w-full bg-dark-700 border border-white/10 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-brand-cyan transition-colors"
              />
            </div>
          </div>

          <div class="grid grid-cols-3 gap-3">
            <div>
              <label class="block font-medium text-slate-300 mb-1">คนสูงสุด *</label>
              <input 
                v-model.number="form.maxGuests" 
                type="number" 
                required 
                placeholder="12"
                class="w-full bg-dark-700 border border-white/10 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-brand-cyan transition-colors"
              />
            </div>
            <div>
              <label class="block font-medium text-slate-300 mb-1">ห้องนอน *</label>
              <input 
                v-model.number="form.bedrooms" 
                type="number" 
                required 
                placeholder="4"
                class="w-full bg-dark-700 border border-white/10 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-brand-cyan transition-colors"
              />
            </div>
            <div>
              <label class="block font-medium text-slate-300 mb-1">ห้องน้ำ *</label>
              <input 
                v-model.number="form.bathrooms" 
                type="number" 
                required 
                placeholder="4"
                class="w-full bg-dark-700 border border-white/10 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-brand-cyan transition-colors"
              />
            </div>
          </div>

          <div>
            <label class="block font-medium text-slate-300 mb-1">URL รูปภาพพูลวิลล่า</label>
            <input 
              v-model="form.image" 
              type="url" 
              placeholder="https://images.unsplash.com/..."
              class="w-full bg-dark-700 border border-white/10 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-brand-cyan transition-colors"
            />
          </div>

          <div>
            <label class="block font-medium text-slate-300 mb-1">สิ่งอำนวยความสะดวก (คั่นด้วยเครื่องหมายจุลภาค , )</label>
            <input 
              v-model="amenitiesInput" 
              type="text" 
              placeholder="สระว่ายน้ำส่วนตัว, คาราโอเกะ, สไลเดอร์, เตา BBQ"
              class="w-full bg-dark-700 border border-white/10 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-brand-cyan transition-colors"
            />
          </div>

          <div>
            <label class="block font-medium text-slate-300 mb-1">คำอธิบายไฮไลท์เพิ่มเติม</label>
            <textarea 
              v-model="form.description" 
              rows="3" 
              placeholder="บรรยากาศรอบๆ หรือจุดเด่นของวิลล่า..."
              class="w-full bg-dark-700 border border-white/10 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-brand-cyan transition-colors"
            ></textarea>
          </div>

          <div class="pt-3 flex justify-end gap-2">
            <button 
              type="button" 
              @click="$emit('close')" 
              class="glass-button-secondary py-2.5 px-5"
            >
              ยกเลิก
            </button>
            <button 
              type="submit" 
              class="glass-button-primary py-2.5 px-5"
            >
              🚀 ยืนยันเพิ่มที่พัก
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits(['close'])
const { addVilla } = useTripStore()

const amenitiesInput = ref('สระว่ายน้ำส่วนตัว, คาราโอเกะ, เตาปิ้งย่าง BBQ')

const form = reactive({
  name: '',
  location: 'นครนายก',
  pricePerNight: 9900,
  maxGuests: 12,
  bedrooms: 4,
  bathrooms: 4,
  image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=80',
  description: 'พูลวิลล่าสวย บรรยากาศชิล เหมาะสำหรับปาร์ตี้กับเพื่อนๆ'
})

const handleSubmit = () => {
  const amenitiesList = amenitiesInput.value
    .split(',')
    .map(s => s.trim())
    .filter(s => s.length > 0)

  addVilla({
    name: form.name,
    location: form.location,
    pricePerNight: form.pricePerNight,
    maxGuests: form.maxGuests,
    bedrooms: form.bedrooms,
    bathrooms: form.bathrooms,
    image: form.image || 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=80',
    images: [form.image],
    amenities: amenitiesList,
    description: form.description
  })

  // Reset form & close
  form.name = ''
  emit('close')
}
</script>
