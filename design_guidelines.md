# Design Guidelines: Galaxy International School Forum

## Design Approach

**Selected Approach:** Hybrid - Design System Foundation with Social Platform References

**Justification:** Educational forum requiring professional functionality with engaging social features. Drawing inspiration from Discord's community feel and Linear's clean productivity aesthetic, implemented on a Tailwind-based design system foundation.

**Key Design Principles:**
- Dark-first interface with purple accent hierarchy
- Minimalist information architecture prioritizing readability
- Gamification elements that feel rewarding, not childish
- Clear visual feedback for moderation states and merit progression
- Scannable content layouts for quick information consumption

---

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background Base: 220 15% 8% (deep slate)
- Surface: 220 15% 12% (elevated slate)
- Surface Elevated: 220 15% 16% (cards, modals)
- Primary Purple: 270 70% 60% (vibrant purple for CTAs, badges)
- Purple Muted: 270 50% 40% (secondary actions, borders)
- Text Primary: 220 10% 95% (high contrast)
- Text Secondary: 220 10% 70% (metadata, labels)
- Success: 142 76% 45% (approved posts, achievements)
- Warning: 38 92% 50% (pending moderation)
- Danger: 0 84% 60% (rejected, violations)

**Light Mode (Secondary):**
- Background: 220 15% 98%
- Surface: 0 0% 100%
- Primary Purple: 270 70% 50% (adjusted for light bg)
- Text Primary: 220 15% 15%

### B. Typography

**Font Stack:**
- Primary: Inter (Google Fonts) - body text, UI elements
- Secondary: JetBrains Mono - code blocks, technical content
- Display: Inter (semi-bold/bold) - headings, emphasis

**Type Scale:**
- Display (leaderboard titles): text-4xl font-bold (36px)
- H1 (page titles): text-3xl font-semibold (30px)
- H2 (section headers): text-2xl font-semibold (24px)
- H3 (card titles): text-xl font-medium (20px)
- Body Large (post content): text-base (16px)
- Body (comments, metadata): text-sm (14px)
- Caption (timestamps): text-xs (12px)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 1, 2, 4, 6, 8, 12, 16
- Micro spacing (badges, inline): p-1, gap-2
- Component padding: p-4, p-6
- Section spacing: py-8, py-12
- Page margins: py-16

**Grid Structure:**
- Main content: max-w-6xl mx-auto
- Feed layout: 2-column (sidebar + feed) on desktop, single column mobile
- Sidebar width: w-72 (288px) for leaderboards/quick actions
- Card spacing: gap-4 to gap-6

### D. Component Library

**Navigation:**
- Top bar: Sticky dark surface with search, quick-create, profile
- Sidebar: Collapsible category navigation with active state indicators
- Tab navigation: Underline style for content sections (Feed/Pending/Trending)

**Content Cards:**
- Post cards: Rounded corners (rounded-lg), surface elevated background
- Hover state: Subtle lift with border-l-4 border-purple-500
- Status indicators: Colored dot + label (pending/approved/rejected)
- Merit badges: Small pill-shaped overlays (top-right)

**Forms & Inputs:**
- Input fields: Dark background (bg-slate-800), purple focus ring
- Rich text editor: Toolbar with icon buttons, markdown preview
- File upload: Drag-drop zone with purple dashed border on hover

**Data Displays:**
- Leaderboard tables: Zebra striping, rank badges with gradient backgrounds
- Merit history: Timeline layout with connecting lines
- Stats cards: Large number + icon + trend indicator

**Moderation UI:**
- Queue cards: Color-coded borders (yellow=pending, red=flagged)
- Quick actions: Floating approve/reject buttons with tooltips
- Moderation notes: Collapsible panel below content

**Gamification Elements:**
- Progress bars: Gradient fills (purple to pink) with glow effect
- Badges: Icon + gradient background + name
- Streak counter: Flame icon with number, pulsing animation when active
- Rank indicators: Shield/star shapes with tier colors (bronze/silver/gold/platinum)

**Chat Interface:**
- Message bubbles: Asymmetric (sent vs received), rounded-2xl
- Channel list: Icon + name + unread count badge
- Typing indicators: Animated dots in muted purple

### E. Animations

**Use Very Sparingly:**
- Page transitions: Simple fade (150ms)
- Card interactions: Scale on hover (scale-[1.02], 200ms)
- Badge unlock: Single pulse animation (one-time)
- Loading states: Skeleton screens (no spinners)
- Merit gain: +points number float-up animation (800ms, once)

**Avoid:**
- Continuous animations
- Scroll-triggered effects
- Parallax
- Auto-playing carousels

---

## Images

**Profile & Content:**
- User avatars: 40px circular (posts), 96px (profiles), placeholder gradients for missing images
- Post attachments: Inline with max-h-96, rounded-lg, lazy loaded
- Badge icons: SVG icons from Heroicons library (24px, 32px for large displays)
- No hero images needed - this is a utility forum application

**Icon Library:** Heroicons (outline style for navigation, solid for actions)

---

## Key UX Patterns

**Moderation Workflow:**
- Pending posts: Yellow left border, "Awaiting Review" badge
- AI-flagged content: Red border, expanded moderation panel by default
- Approved: Green checkmark badge, normal display
- Clear visual hierarchy: Moderator actions always visible, notes collapsible

**Merit & Rewards:**
- Live merit counter in navbar (updates with animation on gain)
- Progress to next rank: Thin bar below profile, percentage shown on hover
- Leaderboard: Top 3 with podium visual, rest in table format
- Reward shop: Grid of cards with point cost prominently displayed

**Engagement Hooks:**
- Daily streak: Front and center on dashboard with flame icon
- Achievement toasts: Bottom-right corner, auto-dismiss after 5s
- Leaderboard reset timer: Countdown in leaderboard header
- New content indicators: Purple dot badges on navigation items