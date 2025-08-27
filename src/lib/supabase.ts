import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          university: string
          major?: string
          year?: number
          avatar_url?: string
          is_provider: boolean
          created_at: string
        }
        Insert: {
          id?: string
          email: string
          name: string
          university: string
          major?: string
          year?: number
          avatar_url?: string
          is_provider?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          university?: string
          major?: string
          year?: number
          avatar_url?: string
          is_provider?: boolean
          created_at?: string
        }
      }
      providers: {
        Row: {
          id: string
          user_id: string
          hourly_rate: number
          location: string
          description: string
          services: any
          availability: any
          tags: string[]
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          hourly_rate: number
          location: string
          description: string
          services?: any
          availability?: any
          tags?: string[]
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          hourly_rate?: number
          location?: string
          description?: string
          services?: any
          availability?: any
          tags?: string[]
          created_at?: string
        }
      }
      bookings: {
        Row: {
          id: string
          user_id: string
          provider_id: string
          service_id: string
          date: string
          time: string
          duration: number
          status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
          total_price: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          provider_id: string
          service_id: string
          date: string
          time: string
          duration: number
          status?: 'pending' | 'confirmed' | 'completed' | 'cancelled'
          total_price: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          provider_id?: string
          service_id?: string
          date?: string
          time?: string
          duration?: number
          status?: 'pending' | 'confirmed' | 'completed' | 'cancelled'
          total_price?: number
          created_at?: string
        }
      }
    }
  }
}
