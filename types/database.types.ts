export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      trips: {
        Row: {
          id: string
          title: string
          date: string | null
          location: string | null
          target_date: string | null
          stay_nights: number
          invite_code: string
          host_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          date?: string | null
          location?: string | null
          target_date?: string | null
          stay_nights?: number
          invite_code?: string
          host_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          date?: string | null
          location?: string | null
          target_date?: string | null
          stay_nights?: number
          invite_code?: string
          host_id?: string | null
          updated_at?: string
        }
      }
      members: {
        Row: {
          id: string
          trip_id: string
          user_id: string
          display_name: string
          avatar_url: string | null
          status: 'confirmed' | 'deciding' | 'declined'
          is_host: boolean
          joined_via_code: string | null
          paid_amount: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          trip_id: string
          user_id: string
          display_name: string
          avatar_url?: string | null
          status?: 'confirmed' | 'deciding' | 'declined'
          is_host?: boolean
          joined_via_code?: string | null
          paid_amount?: number
        }
        Update: {
          display_name?: string
          avatar_url?: string | null
          status?: 'confirmed' | 'deciding' | 'declined'
          paid_amount?: number
          updated_at?: string
        }
      }
      villas: {
        Row: {
          id: string
          trip_id: string
          name: string
          location: string | null
          price_per_night: number
          max_guests: number | null
          bedrooms: number | null
          bathrooms: number | null
          image: string | null
          images: string[]
          amenities: string[]
          description: string | null
          booking_url: string | null
          proposed_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          trip_id: string
          name: string
          location?: string | null
          price_per_night?: number
          max_guests?: number | null
          bedrooms?: number | null
          bathrooms?: number | null
          image?: string | null
          images?: string[]
          amenities?: string[]
          description?: string | null
          booking_url?: string | null
          proposed_by?: string | null
        }
        Update: {
          name?: string
          location?: string | null
          price_per_night?: number
          max_guests?: number | null
          bedrooms?: number | null
          bathrooms?: number | null
          image?: string | null
          images?: string[]
          amenities?: string[]
          description?: string | null
          booking_url?: string | null
        }
      }
      votes: {
        Row: {
          id: string
          villa_id: string
          user_id: string
          created_at: string
        }
        Insert: {
          id?: string
          villa_id: string
          user_id: string
        }
        Update: never
      }
    }
    Views: {
      villas_with_votes: {
        Row: {
          id: string
          trip_id: string
          name: string
          location: string | null
          price_per_night: number
          max_guests: number | null
          bedrooms: number | null
          bathrooms: number | null
          image: string | null
          images: string[]
          amenities: string[]
          description: string | null
          booking_url: string | null
          proposed_by: string | null
          created_at: string
          updated_at: string
          votes: Array<{ user_id: string }>
        }
      }
    }
    Functions: {
      generate_invite_code: {
        Args: Record<string, never>
        Returns: string
      }
    }
  }
}
