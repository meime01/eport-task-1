# Asset Manager

A full-featured Next.js 14 asset management application built with TypeScript, Tailwind CSS, and ShadCN UI. This application provides role-based access control for managing organizational assets with admin and user dashboards.

## Features

### Authentication
- Email/password login and signup
- Role-based access (Admin/User)
- Protected routes for admin and user areas

### Admin Dashboard
- **Users Management**: Create, edit, and delete user accounts with role assignment
- **Asset Categories**: Organize assets into customizable categories
- **Departments**: Manage organizational departments
- **Assets**: Full asset lifecycle management with search and CSV export
- Responsive sidebar navigation
- User dropdown with logout functionality

### User Dashboard
- **My Assets**: View assigned assets with detailed information
- **Create Asset**: Submit new assets with comprehensive form including:
  - Asset name
  - Category selection (dropdown)
  - Date picker for purchase date
  - Cost tracking
  - Department assignment
  - Status management (Active/Inactive/Maintenance)

### Shared Features
- **Asset Details Modal**: View complete asset information with QR code generation
- **QR Code Generation**: Downloadable QR codes for each asset
- **Search Functionality**: Filter assets by name or category
- **CSV Export**: Export asset data for reporting
- **Toast Notifications**: Success/error feedback for all actions
- **Delete Confirmations**: Safe deletion with confirmation modals
- **Loading States**: Spinners for async operations
- **Fully Responsive**: Mobile and desktop optimized

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: ShadCN UI
- **Icons**: Lucide React
- **QR Codes**: qrcode.react
- **Date Handling**: date-fns
- **Form Management**: React Hook Form (ready for integration)

## Getting Started

### Installation

1. Clone the repository
2. Install dependencies:

\`\`\`bash
npm install
\`\`\`

3. Run the development server:

\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000)

### Default Credentials

For testing, use these credentials:

**Admin Account:**
- Email: admin@example.com
- Password: any password (temporary mock auth)

**User Account:**
- Any other email will create a user role

## Supabase Integration Guide

The application is architected for easy Supabase integration. Follow these steps:

### 1. Database Schema

Create these tables in your Supabase project:

\`\`\`sql
-- Users table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'user')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories table
CREATE TABLE public.categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Departments table
CREATE TABLE public.departments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Assets table
CREATE TABLE public.assets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category_id UUID REFERENCES public.categories(id),
  date_purchased DATE NOT NULL,
  cost DECIMAL(10, 2) NOT NULL,
  department_id UUID REFERENCES public.departments(id),
  status TEXT NOT NULL CHECK (status IN ('Active', 'Inactive', 'Maintenance')),
  user_id UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assets ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles (users)
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for categories
CREATE POLICY "Anyone can view categories"
  ON public.categories FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage categories"
  ON public.categories FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for departments
CREATE POLICY "Anyone can view departments"
  ON public.departments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage departments"
  ON public.departments FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for assets
CREATE POLICY "Users can view their own assets"
  ON public.assets FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all assets"
  ON public.assets FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Users can create assets"
  ON public.assets FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can manage all assets"
  ON public.assets FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
\`\`\`

### 2. Install Supabase Client

\`\`\`bash
npm install @supabase/supabase-js @supabase/ssr
\`\`\`

### 3. Environment Variables

Add to your `.env.local`:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

### 4. Update Authentication

Replace the mock authentication in:
- `lib/auth.ts` - Update with Supabase auth methods
- `components/auth/login-form.tsx` - Use `supabase.auth.signInWithPassword()`
- `components/auth/signup-form.tsx` - Use `supabase.auth.signUp()`

### 5. Connect Data Tables

Update the table components to fetch from Supabase:
- `components/admin/users-table.tsx`
- `components/admin/categories-table.tsx`
- `components/admin/departments-table.tsx`
- `components/admin/assets-table.tsx`
- `components/user/my-assets-table.tsx`

### 6. Middleware (Optional)

Create `middleware.ts` for route protection:

\`\`\`typescript
import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // Implement Supabase session checking
}

export const config = {
  matcher: ['/admin/:path*', '/user/:path*']
}
\`\`\`

## Project Structure

\`\`\`
├── app/
│   ├── admin/              # Admin dashboard pages
│   ├── user/               # User dashboard pages
│   ├── login/              # Login page
│   ├── signup/             # Signup page
│   ├── layout.tsx          # Root layout
│   └── globals.css         # Global styles
├── components/
│   ├── admin/              # Admin-specific components
│   ├── auth/               # Authentication forms
│   ├── layout/             # Layout components
│   ├── modals/             # Modal dialogs
│   ├── ui/                 # ShadCN UI components
│   └── user/               # User-specific components
├── lib/
│   ├── auth.ts             # Authentication utilities
│   ├── types.ts            # TypeScript type definitions
│   └── utils.ts            # Utility functions
└── hooks/                  # Custom React hooks
\`\`\`

## Customization

### Colors

The application uses a professional blue-gray color scheme. To customize, edit the CSS variables in `app/globals.css`:

\`\`\`css
:root {
  --primary: oklch(0.27 0.05 264);
  --secondary: oklch(0.95 0.01 264);
  /* ... more color variables */
}
\`\`\`

### Components

All UI components are built with ShadCN UI and can be customized by editing the component files in `components/ui/`.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables (Supabase credentials)
4. Deploy

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
