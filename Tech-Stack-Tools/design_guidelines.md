# Salone Deaf Sign AI - Design Guidelines

## Design Approach

**Primary Inspiration**: Modern learning platforms (Duolingo, Khan Academy) combined with accessibility-first design principles (Apple HIG). This approach prioritizes clarity, visual feedback for learning progress, and inclusivity while maintaining engagement through thoughtful visual hierarchy and purposeful animations.

**Core Principle**: Maximum clarity and accessibility with visual warmth that encourages learning and community participation.

---

## Typography

**Font Stack**: 
- Primary: Inter (Google Fonts) - Clean, highly legible at all sizes
- Accent: Poppins (Google Fonts) - For headings and emphasis

**Hierarchy**:
- Hero Headlines: text-5xl to text-6xl, font-bold (Poppins)
- Section Headers: text-3xl to text-4xl, font-semibold (Poppins)
- Subsections: text-xl to text-2xl, font-medium (Inter)
- Body Text: text-base to text-lg, font-normal (Inter)
- Captions/Labels: text-sm, font-medium (Inter)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 24 (p-4, m-6, gap-8, py-12, px-16, my-24, etc.)

**Grid Structure**:
- Container: max-w-7xl with px-4 sm:px-6 lg:px-8
- Content areas: max-w-4xl for focused reading/learning sections
- Multi-column layouts: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for lesson cards, sign dictionary

**Viewport Strategy**:
- Hero sections: min-h-screen with natural content flow (not forced 100vh)
- Content sections: py-16 md:py-24 for generous breathing room
- Mobile-first responsive spacing: p-4 md:p-8 lg:p-12

---

## Component Library

### Navigation
- Sticky top navigation with clear hierarchy
- Large, tappable buttons for accessibility (min-h-12)
- Prominent "Practice" and "Learn" CTAs in header
- Breadcrumb navigation for lesson progression

### Learning Dashboard
- Progress cards with visual completion indicators (progress bars, circular progress)
- 3-column grid (desktop) of learning modules with video thumbnails
- Streak counter with celebratory visual treatment
- Quick access to "Continue Learning" section at top

### Sign Dictionary/Library
- Masonry or grid layout for sign cards (2-3 columns on desktop)
- Each card: large video thumbnail, sign name, category badge, difficulty indicator
- Search bar with prominent placement, filter chips for categories
- Alphabet/category quick-jump navigation

### Video Player Components
- Large, accessible video controls (play/pause buttons min 48x48px)
- Playback speed controls clearly visible
- Loop toggle for practice
- Subtitles always enabled by default
- Side-by-side comparison view (user's attempt vs. correct sign)

### Practice Mode Interface
- Split screen: webcam feed on left, reference video on right (desktop)
- Stacked vertically on mobile
- Real-time feedback overlay with skeleton tracking visualization
- Large accuracy score display (text-6xl font-bold)
- Clear "Try Again" / "Next Sign" CTAs

### Community Forum
- Card-based post layout with clear author avatars
- Category tags with rounded badges
- Upvote/helpful indicators
- Reply threading with clear visual indentation (pl-8, pl-12)

### Quiz System
- Full-screen quiz interface with minimal distractions
- Large option cards with generous padding (p-6 to p-8)
- Progress indicator at top (e.g., "Question 3 of 10")
- Immediate visual feedback (green for correct, coaching message for incorrect)

### Admin Dashboard
- Table layouts for user management (striped rows for clarity)
- Sidebar navigation with icon+label for all admin functions
- Analytics cards in 2x2 or 3-column grid
- Content upload forms with drag-drop zones clearly defined

---

## Animations & Interactions

**Minimal & Purposeful Only**:
- Progress bar fills: smooth transition
- Card hover states: subtle lift (translate-y-1) with shadow increase
- Page transitions: simple fade (no elaborate animations)
- Success celebrations: brief confetti or checkmark animation on lesson completion
- Video loading: skeleton screens, not spinners

**Avoid**: Auto-playing carousels, parallax scrolling, excessive micro-interactions

---

## Accessibility Features

- All interactive elements minimum 44x44px touch targets
- Form inputs: Large with clear labels (text-base minimum), high contrast borders
- Consistent focus indicators (ring-2 ring-offset-2)
- Video controls keyboard-accessible
- ARIA labels on all icon-only buttons
- Skip-to-content links
- Auto-enabled captions on all videos

---

## Images

**Hero Section**: Yes, include large hero image
- Full-width hero showcasing Deaf community members actively signing
- Image should convey warmth, inclusion, and learning
- Overlay with semi-transparent gradient for text readability
- CTA buttons with backdrop-blur-sm for glass morphism effect

**Additional Images**:
- Instructor profile photos in lesson cards and "Meet Our Teachers" section
- Community event photos in forum/events section
- Sign demonstration videos (primary visual content throughout)
- Celebratory graphics for milestone achievements
- Placeholder avatars with warm, friendly illustrations

---

## Page-Specific Layouts

### Landing Page (7-8 sections)
1. **Hero**: Full-width with background image, centered headline, subheadline, dual CTAs ("Start Learning" + "Explore Dictionary")
2. **Features Grid**: 3-column layout showcasing AI recognition, video lessons, community
3. **How It Works**: 3-step visual process with icons and connecting lines
4. **Sign Showcase**: Carousel of popular signs with video previews
5. **Community Impact**: Statistics cards (users, signs learned, lesson completions) in 4-column grid
6. **Testimonials**: 2-column cards with user photos and quotes
7. **CTA Section**: Centered call-to-action with supporting imagery
8. **Footer**: Multi-column with quick links, contact info, social media, newsletter signup

### Learning Dashboard
- Top section: Welcome message, streak counter, progress overview (horizontal cards)
- Main section: "Continue Learning" prominent card + grid of available lesson modules
- Sidebar (desktop): Quick access to dictionary, recent signs, upcoming challenges

### Sign Dictionary
- Sticky search/filter bar at top
- Category tabs or pills below search
- Grid of sign cards (infinite scroll or pagination)
- Quick alphabet navigation sidebar

---

## Key Design Differentiators

- **High Contrast Mode Toggle**: Essential for vision-impaired users
- **Low-Bandwidth Indicator**: Visual notification when optimizing for slow networks
- **Progress Gamification**: Badges, streaks, and achievements prominently displayed
- **Video-First Design**: Every learning element centered around video content
- **Cultural Sensitivity**: Incorporate Sierra Leone visual identity subtly (patterns, imagery of local community)