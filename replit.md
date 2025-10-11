# GIS Forum - Galaxy International School Forum

## Project Overview
A private school forum application with merit-based rewards, AI-powered moderation, real-time chat, and gamified engagement features.

## Recent Changes (October 11, 2025)
- ✅ Created comprehensive schema with User, Post, Comment, Merit, Badge, Reward, Notification models
- ✅ Implemented full storage interface with in-memory database
- ✅ Built authentication system with email domain whitelist (galaxy.edu)
- ✅ Created API routes for posts, comments, merits, rewards, notifications
- ✅ Implemented auto-approval for teachers and admins (students require moderation)
- ✅ Added OpenAI content moderation integration with fallback mock mode
- ✅ Built Socket.IO real-time chat functionality
- ✅ Implemented merit point system with automatic awards:
  - Daily login: +3 points
  - Post approved: +5 points
  - Helpful reply: +10 points
  - Solution marked: +20 points
  - Upvote received: +1 point
- ✅ Created Study Corner page with filtering and search
- ✅ Designed complete UI prototype with dark purple theme

## User Roles & Auto-Approval Logic
- **Student**: Posts require moderation approval
- **Teacher**: Posts automatically approved (no moderation needed)
- **Moderator**: Posts automatically approved + can moderate others' posts
- **Admin**: Posts automatically approved + full system access

## Project Architecture

### Frontend (React + TypeScript)
- **Stack**: Wouter for routing, TanStack Query for data fetching, Shadcn UI components
- **Theme**: Dark-first design with purple accent (270° hue, 70% saturation)
- **Pages**:
  - Home: Feed with trending posts, leaderboards, streak widgets
  - Study Corner: Category-specific posts with subject filtering
  - Moderation: Queue for pending/flagged posts (moderators only)
  - Chat: Real-time messaging with channels
  - Leaderboards: Merit-based rankings
  - Rewards: Merit point redemption shop
  - Profile: User stats, badges, activity

### Backend (Express + Socket.IO)
- **Authentication**: Email-based with domain whitelist
- **Storage**: In-memory (MemStorage) - can be migrated to PostgreSQL
- **Moderation**: OpenAI API with fallback to mock mode
- **Real-time**: Socket.IO for chat
- **Merit System**: Automatic point awards and rank calculation

### API Endpoints

#### Auth
- POST `/api/auth/register` - Register with school email
- POST `/api/auth/login` - Login
- POST `/api/auth/logout` - Logout
- GET `/api/auth/me` - Get current user

#### Posts
- POST `/api/posts` - Create post (auto-approved for teachers/admins)
- GET `/api/posts` - Get posts with filters
- GET `/api/posts/:id` - Get single post
- PATCH `/api/posts/:id/approve` - Approve post (moderators only)
- PATCH `/api/posts/:id/reject` - Reject post (moderators only)
- POST `/api/posts/:id/upvote` - Upvote a post

#### Comments
- POST `/api/comments` - Create comment
- PATCH `/api/comments/:id/mark-solution` - Mark as solution

#### Merits & Rewards
- GET `/api/merits/user/:userId` - Get merit history
- POST `/api/merits/award` - Manual merit award (admins)
- GET `/api/rewards` - Get all rewards
- POST `/api/rewards/:id/redeem` - Redeem reward

#### Notifications
- GET `/api/notifications` - Get user notifications
- PATCH `/api/notifications/:id/read` - Mark as read

#### Users
- GET `/api/users/:id` - Get user profile
- PATCH `/api/users/:id/role` - Update role (admins)

#### Leaderboards
- GET `/api/leaderboards/:period` - Get rankings

#### Chat (Socket.IO)
- Event: `join-channel` - Join chat channel
- Event: `send-message` - Send message
- Event: `new-message` - Receive message

## Environment Variables
```
SESSION_SECRET=your-secret-key
ALLOWED_EMAIL_DOMAINS=galaxy.edu
OPENAI_API_KEY=your-openai-key (optional - falls back to mock)
```

## Merit Point System
- Daily login streak: +3 points/day
- Post approved: +5 points
- Helpful reply: +10 points
- Solution marked: +20 points
- Upvote received: +1 point

### Rank Progression
- Newcomer: 0-99 points
- Bronze Scholar: 100-249 points
- Silver Scholar: 250-499 points
- Gold Scholar: 500-999 points
- Platinum Scholar: 1000+ points

## Design System
- **Colors**: Dark purple theme (HSL 270° 70% 60% for primary)
- **Typography**: Inter for body, JetBrains Mono for code
- **Components**: Shadcn UI with custom styling
- **Interactions**: Hover/active elevation system
- **Icons**: Lucide React

## Next Steps
- Connect frontend to backend APIs (in progress)
- Add user authentication flow
- Implement real data fetching in all pages
- Test complete user flows
- Deploy to production
