import { ref, computed } from 'vue'
import type { Villa, Friend, TripInfo } from '~/types/villa'

export const useTripStore = () => {
  // Trip Metadata
  const tripInfo = useState<TripInfo>('tripInfo', () => ({
    title: '🎉 ทริปพูลวิลล่า ชิลๆ กับแก๊งเพื่อน',
    date: '12 - 13 กันยายน 2026',
    location: 'นครนายก ⛰️',
    targetDate: '2026-09-12T14:00:00',
    stayNights: 1
  }))

  // Active User voter
  const currentUser = useState<string>('currentUser', () => 'ต้นน้ำ')

  // Friends List
  const friends = useState<Friend[]>('friendsList', () => [
    { id: '1', name: 'ต้นน้ำ', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80', status: 'confirmed', paidAmount: 1500 },
    { id: '2', name: 'เบลล์', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', status: 'confirmed', paidAmount: 1500 },
    { id: '3', name: 'เจมส์', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80', status: 'confirmed', paidAmount: 0 },
    { id: '4', name: 'แพรว', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', status: 'deciding', paidAmount: 0 },
    { id: '5', name: 'มาร์ค', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', status: 'confirmed', paidAmount: 1500 },
    { id: '6', name: 'มินท์', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80', status: 'deciding', paidAmount: 0 }
  ])

  // Sample Pool Villas
  const villas = useState<Villa[]>('villasList', () => [
    {
      id: 'v1',
      name: 'Mountain View Oasis Poolvilla Nakhon Nayok',
      location: 'สาริกา, นครนายก',
      pricePerNight: 9900,
      maxGuests: 12,
      bedrooms: 4,
      bathrooms: 4,
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=80',
      images: [
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&auto=format&fit=crop&q=80'
      ],
      amenities: ['สระว่ายน้ำส่วนตัววิวภูเขา', 'ห่วงยางแฟนซี', 'ระบบไฟปาร์ตี้ LED', 'เตาปิ้งย่าง BBQ', 'โต๊ะพูล', 'คาราโอเกะซาวด์การ์ด'],
      votes: ['ต้นน้ำ', 'เบลล์', 'เจมส์'],
      bookingUrl: 'https://example.com/villa-nakhonnayok-1',
      description: 'พูลวิลล่าสไตล์มินิมอลโอบล้อมด้วยธรรมชาติและวิวทิวเขา สระว่ายน้ำระบบเกลือพร้อมสไลเดอร์ อุปกรณ์ปาร์ตี้ครบครัน!',
      highlight: '🔥 ติดอันดับ 1 ในใจ'
    },
    {
      id: 'v2',
      name: 'Riverfront Glasshouse Villa Nakhon Nayok',
      location: 'แก่งสามชั้น, นครนายก',
      pricePerNight: 11500,
      maxGuests: 15,
      bedrooms: 5,
      bathrooms: 5,
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&auto=format&fit=crop&q=80',
      images: [
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80'
      ],
      amenities: ['สระว่ายน้ำติดริมลำธาร', 'คาราโอเกะไฟเทค', 'Floating Breakfast', 'เตาปิ้งย่างไร้ควัน', 'ครัวไทยครบชุด', 'สไลเดอร์ความยาว 10 เมตร'],
      votes: ['มาร์ค'],
      bookingUrl: 'https://example.com/villa-nakhonnayok-2',
      description: 'วิลล่าเรือนกระจกสุดหรูติดลำธารธรรมชาติ เล่นน้ำคลายร้อน ฟังเสียงธรรมชาติพักผ่อนหย่อนใจอย่างแท้จริง'
    },
    {
      id: 'v3',
      name: 'Waterfall Breeze Party Villa Nakhon Nayok',
      location: 'เขื่อนขุนด่านชลการชล, นครนายก',
      pricePerNight: 8900,
      maxGuests: 10,
      bedrooms: 3,
      bathrooms: 3,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80',
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80'
      ],
      amenities: ['สระว่ายน้ำน้ำตกจำลอง', 'ไฟเทค Laser Show', 'มุมปิ้งย่างบาร์บีคิวสวนใหญ่', 'เครื่องเสียงดนตรีสด', 'บอร์ดเกม'],
      votes: ['แพรว'],
      bookingUrl: 'https://example.com/villa-nakhonnayok-3',
      description: 'วิลล่าใกล้สถานที่ท่องเที่ยวและเขื่อนขุนด่าน เหมาะสำหรับการเดินทางท่องเที่ยวและปาร์ตี้ส่วนตัวกับกลุ่มเพื่อน'
    }
  ])

  // Extra Food & Activity Expenses Budget (Shared)
  const sharedBudget = useState('sharedBudget', () => 6000) // Food & drink estimation total

  // Computeds
  const totalVotesCount = computed(() => {
    return villas.value.reduce((acc, v) => acc + v.votes.length, 0)
  })

  const winningVilla = computed(() => {
    if (villas.value.length === 0) return null
    return [...villas.value].sort((a, b) => b.votes.length - a.votes.length)[0]
  })

  const confirmedFriendsCount = computed(() => {
    return friends.value.filter(f => f.status === 'confirmed').length
  })

  // Calculate per person cost based on winning villa for stayNights
  const costPerPerson = computed(() => {
    if (!winningVilla.value || confirmedFriendsCount.value === 0) return 0
    const totalVillaCost = winningVilla.value.pricePerNight * tripInfo.value.stayNights
    const grandTotal = totalVillaCost + sharedBudget.value
    return Math.round(grandTotal / confirmedFriendsCount.value)
  })

  // Actions
  const toggleVote = (villaId: string) => {
    const villa = villas.value.find(v => v.id === villaId)
    if (!villa) return

    const userIndex = villa.votes.indexOf(currentUser.value)
    if (userIndex > -1) {
      // Unvote
      villa.votes.splice(userIndex, 1)
    } else {
      // Vote
      villa.votes.push(currentUser.value)
    }
  }

  const addVilla = (newVillaData: Omit<Villa, 'id' | 'votes'>) => {
    const newId = 'v_' + Date.now()
    villas.value.push({
      ...newVillaData,
      id: newId,
      votes: [currentUser.value] // Auto vote by creator
    })
  }

  const addFriend = (name: string) => {
    if (!name.trim()) return
    const avatars = [
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    ]
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)]
    friends.value.push({
      id: 'f_' + Date.now(),
      name: name.trim(),
      avatar: randomAvatar,
      status: 'confirmed',
      paidAmount: 0
    })
  }

  const updateFriendStatus = (friendId: string, status: Friend['status']) => {
    const friend = friends.value.find(f => f.id === friendId)
    if (friend) {
      friend.status = status
    }
  }

  return {
    tripInfo,
    currentUser,
    friends,
    villas,
    sharedBudget,
    totalVotesCount,
    winningVilla,
    confirmedFriendsCount,
    costPerPerson,
    toggleVote,
    addVilla,
    addFriend,
    updateFriendStatus
  }
}
