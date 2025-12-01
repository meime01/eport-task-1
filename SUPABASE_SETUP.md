# Supabase Integration Setup Guide

This guide provides step-by-step instructions for integrating Supabase with your Asset Manager application.

## Prerequisites

- A Supabase account ([supabase.com](https://supabase.com))
- Node.js 18+ installed
- Asset Manager application cloned/downloaded

## Step 1: Create Supabase Project

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Fill in project details:
   - Name: Asset Manager
   - Database Password: (save this securely)
   - Region: Choose closest to your users
4. Click "Create new project"
5. Wait for project to be provisioned (2-3 minutes)

## Step 2: Get API Credentials

1. Go to Project Settings > API
2. Copy the following:
   - Project URL (starts with https://...)
   - Anon (public) key

## Step 3: Set Up Database

1. Go to SQL Editor in your Supabase dashboard
2. Create a new query
3. Copy and paste the entire database schema from README.md (section: Database Schema)
4. Click "Run" to execute
5. Verify tables were created in Table Editor

## Step 4: Configure Seed Data (Optional)

Add some initial categories and departments:

\`\`\`sql
INSERT INTO public.categories (name) VALUES
  ('Computer Hardware'),
  ('Office Furniture'),
  ('Software Licenses'),
  ('Mobile Devices');

INSERT INTO public.departments (name) VALUES
  ('Information Technology'),
  ('Human Resources'),
  ('Finance'),
  ('Operations');
\`\`\`

## Step 5: Install Dependencies

In your project directory:

\`\`\`bash
npm install @supabase/supabase-js @supabase/ssr
\`\`\`

## Step 6: Configure Environment Variables

1. Create `.env.local` in your project root:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
\`\`\`

2. Replace the placeholder values with your actual Supabase credentials

## Step 7: Create Supabase Client

Create `lib/supabase/client.ts`:

\`\`\`typescript
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
\`\`\`

Create `lib/supabase/server.ts`:

\`\`\`typescript
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createServerSupabaseClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    }
  )
}
\`\`\`

## Step 8: Update Authentication

Replace `lib/auth.ts` with Supabase auth:

\`\`\`typescript
'use client'

import { createClient } from './supabase/client'

export interface User {
  id: string
  email: string
  role: 'admin' | 'user'
}

export async function getCurrentUser(): Promise<User | null> {
  const supabase = createClient()
  
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', session.user.id)
    .single()

  if (!profile) return null

  return {
    id: profile.id,
    email: profile.email,
    role: profile.role
  }
}

export async function logout() {
  const supabase = createClient()
  await supabase.auth.signOut()
}
\`\`\`

## Step 9: Update Login Form

In `components/auth/login-form.tsx`, replace the mock auth with:

\`\`\`typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setIsLoading(true)

  const supabase = createClient()
  
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    toast({
      title: 'Error',
      description: error.message,
      variant: 'destructive',
    })
    setIsLoading(false)
    return
  }

  const user = await getCurrentUser()
  router.push(user?.role === 'admin' ? '/admin' : '/user')
}
\`\`\`

## Step 10: Update Signup Form

In `components/auth/signup-form.tsx`, replace the mock auth with:

\`\`\`typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setIsLoading(true)

  const supabase = createClient()
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    toast({
      title: 'Error',
      description: error.message,
      variant: 'destructive',
    })
    setIsLoading(false)
    return
  }

  if (data.user) {
    // Create profile
    await supabase.from('profiles').insert({
      id: data.user.id,
      email,
      role,
    })
  }

  toast({
    title: 'Account created',
    description: 'Please check your email to verify your account.',
  })

  router.push('/login')
}
\`\`\`

## Step 11: Enable Email Authentication

1. Go to Authentication > Providers in Supabase
2. Enable Email provider
3. Configure email templates (optional)
4. Set up email confirmation (optional)

## Step 12: Test Authentication

1. Start your development server: `npm run dev`
2. Go to http://localhost:3000/signup
3. Create a test account
4. Check Supabase Authentication > Users to verify

## Step 13: Connect Data Tables

Update each table component to fetch from Supabase. Example for categories:

\`\`\`typescript
const [categories, setCategories] = useState<Category[]>([])

useEffect(() => {
  async function fetchCategories() {
    const supabase = createClient()
    const { data } = await supabase
      .from('categories')
      .select('*')
      .order('name')
    
    if (data) setCategories(data)
  }
  fetchCategories()
}, [])
\`\`\`

## Troubleshooting

### "Invalid API key" error
- Check that environment variables are set correctly
- Restart your development server after adding .env.local

### RLS policies blocking requests
- Verify you're authenticated
- Check that your user has the correct role in the profiles table
- Review RLS policies in Supabase dashboard

### Email confirmation not working
- Check Authentication > Settings > Email Auth
- For development, you can disable email confirmation

## Next Steps

- Set up realtime subscriptions for live updates
- Add file uploads with Supabase Storage
- Implement advanced search with full-text search
- Set up automated backups
- Configure production environment variables in Vercel

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Next.js + Supabase Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [Supabase Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
