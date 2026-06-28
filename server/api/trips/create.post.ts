// POST /api/trips/create
// Host เรียก API นี้เพื่อสร้างทริป → ได้ invite_code กลับมา
// PostgreSQL จะ generate_invite_code() ให้อัตโนมัติ

import type { Database } from '~/types/database.types'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event)

  // ตรวจสอบว่า Login อยู่
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    throw createError({ statusCode: 401, message: 'กรุณา Login ก่อนสร้างทริป' })
  }

  // รับข้อมูลทริปจาก Request Body
  const body = await readBody(event)

  const { title, date, location, target_date, stay_nights } = body

  if (!title?.trim()) {
    throw createError({ statusCode: 400, message: 'กรุณาระบุชื่อทริป' })
  }

  // INSERT trip → PostgreSQL auto-generate invite_code ผ่าน DEFAULT generate_invite_code()
  const { data: trip, error } = await supabase
    .from('trips')
    .insert({
      title:       title.trim(),
      date:        date        ?? null,
      location:    location    ?? null,
      target_date: target_date ?? null,
      stay_nights: stay_nights ?? 1,
      host_id:     user.id
      // invite_code ไม่ต้องส่ง → PostgreSQL สร้างให้อัตโนมัติ
    })
    .select('id, title, invite_code') // ดึง invite_code ที่ถูก gen มาด้วย
    .single()

  if (error) {
    throw createError({ statusCode: 500, message: error.message })
  }

  // เพิ่ม Host เป็น member คนแรกของทริปอัตโนมัติ
  await supabase
    .from('members')
    .insert({
      trip_id:        trip.id,
      user_id:        user.id,
      display_name:   user.user_metadata?.display_name ?? user.email ?? 'Host',
      avatar_url:     user.user_metadata?.avatar_url   ?? null,
      status:         'confirmed',
      is_host:        true,
      joined_via_code: trip.invite_code
    })

  // คืนค่า invite_code + invite_link กลับให้ frontend
  const baseUrl = getRequestURL(event).origin

  return {
    trip_id:     trip.id,
    title:       trip.title,
    invite_code: trip.invite_code,
    invite_link: `${baseUrl}/invite/${trip.invite_code}`
  }
})
