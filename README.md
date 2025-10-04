# Milestone Celebrations 🎉

A full-stack Next.js application that helps open-source communities celebrate milestones like stars, commits, PRs, and anniversaries. Built with Next.js, Tailwind CSS, and Supabase.

## Features

- 🎯 **Milestone Tracking**: Track GitHub stars, commits, PRs, and custom milestones
- 🎉 **Celebration Feed**: Real-time celebration feed with confetti animations
- 🏆 **Achievement Badges**: Earn badges for contributions and community participation
- 🔐 **GitHub OAuth**: Secure authentication with GitHub
- ⚡ **Real-time Updates**: Live updates using Supabase real-time subscriptions
- 📱 **Responsive Design**: Beautiful, mobile-first UI with Tailwind CSS
- 🎨 **Celebratory Theme**: Fun, engaging design focused on celebration

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Backend**: Supabase (Database, Auth, Real-time)
- **Authentication**: GitHub OAuth via Supabase Auth
- **Animations**: Framer Motion, Canvas Confetti
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd milestone-celebrations
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 3. Set up Database

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase-schema.sql`
4. Run the SQL to create tables, policies, and sample data

### 4. Configure GitHub OAuth

1. In your Supabase dashboard, go to Authentication > Providers
2. Enable GitHub provider
3. Add your GitHub OAuth app credentials:
   - Create a GitHub OAuth app at [github.com/settings/applications/new](https://github.com/settings/applications/new)
   - Set Authorization callback URL to: `https://your-project-ref.supabase.co/auth/v1/callback`
   - Add the Client ID and Client Secret to Supabase

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── achievements/
│   │   ├── celebrations/
│   │   └── milestones/
│   ├── badges/            # Badges page
│   ├── dashboard/         # Dashboard page
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── AchievementBadge.tsx
│   ├── CelebrationFeed.tsx
│   ├── ConfettiAnimation.tsx
│   └── MilestoneCard.tsx
├── contexts/             # React contexts
│   └── AuthContext.tsx
└── lib/                  # Utilities
    └── supabase.ts       # Supabase client
```

## Database Schema

### Tables

- **users**: Extended user profiles with GitHub info
- **milestones**: User-created milestone goals
- **celebrations**: Community celebration messages
- **achievements**: User achievement badges

### Key Features

- Row Level Security (RLS) enabled on all tables
- Real-time subscriptions for live updates
- Optimized indexes for performance
- Automatic timestamp triggers

## API Endpoints

- `GET /api/milestones` - Fetch all milestones
- `POST /api/milestones` - Create new milestone
- `GET /api/celebrations` - Fetch celebration feed
- `POST /api/celebrations` - Create celebration
- `GET /api/achievements` - Fetch user achievements

## Features in Detail

### Milestone Tracking
- Create milestones for stars, commits, PRs, anniversaries, or custom goals
- Visual progress bars and achievement status
- Repository linking for GitHub integration

### Celebration Feed
- Real-time celebration messages
- Confetti animations for new celebrations
- Community engagement features

### Achievement System
- Badge types: First Contribution, Milestone Creator, Celebration Enthusiast, Community Builder
- Visual badge display with descriptions
- Achievement statistics

### Real-time Updates
- Supabase real-time subscriptions
- Live celebration feed updates
- Instant milestone updates

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

```env
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support, please open an issue on GitHub or contact the maintainers.

---

Built with ❤️ for the open-source community