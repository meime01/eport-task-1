// Type definitions for the Asset Manager application
// Ready for Supabase integration

export interface User {
  id: string
  email: string
  role: "admin" | "user"
  created_at?: string
}

export interface Category {
  id: string
  name: string
  created_at?: string
}

export interface Department {
  id: string
  name: string
  created_at?: string
}

export interface Asset {
  id: string
  name: string
  category_id: string
  category?: string
  date_purchased: string
  cost: number
  department_id: string
  department?: string
  status: "Active" | "Inactive" | "Maintenance"
  user_id?: string
  created_at?: string
  updated_at?: string
}
