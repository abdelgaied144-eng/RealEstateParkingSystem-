# Design System: Real Estate & Smart Parking Portal

## Design Philosophy
**Modern Professional with Premium Accessibility**

This frontend embodies a sophisticated, enterprise-grade aesthetic that balances accessibility with visual refinement. The design prioritizes clear information hierarchy, intuitive navigation, and premium interactions that reflect the high-value nature of real estate and parking services.

## Color Palette

### Primary Colors
- **Primary Blue**: `#2563EB` (Blue-600) - Trust, professionalism, primary actions
- **Secondary Slate**: `#64748B` (Slate-500) - Secondary information, muted states
- **Accent Emerald**: `#10B981` (Emerald-500) - Success states, availability indicators

### Semantic Colors
- **Success**: `#10B981` (Emerald-500) - Confirmed bookings, available spots
- **Warning**: `#F59E0B` (Amber-500) - Pending actions, limited availability
- **Danger**: `#EF4444` (Red-500) - Errors, unavailable spots
- **Info**: `#3B82F6` (Blue-500) - Information, notifications

### Neutral Palette
- **Background**: `#FFFFFF` (White) - Primary background
- **Surface**: `#F9FAFB` (Gray-50) - Secondary surfaces, cards
- **Border**: `#E5E7EB` (Gray-200) - Subtle dividers
- **Text Primary**: `#1F2937` (Gray-900) - Main content
- **Text Secondary**: `#6B7280` (Gray-600) - Secondary content

## Typography

### Font Stack
- **Display**: "Sora" (Google Fonts) - Bold, modern, premium feel
- **Body**: "Inter" (System) - Readable, professional, accessible

### Type Scale
- **H1 (Display)**: 48px, Weight 700, Line-height 1.2
- **H2 (Hero)**: 36px, Weight 700, Line-height 1.3
- **H3 (Section)**: 28px, Weight 600, Line-height 1.4
- **H4 (Subsection)**: 20px, Weight 600, Line-height 1.5
- **Body Large**: 16px, Weight 400, Line-height 1.6
- **Body Regular**: 14px, Weight 400, Line-height 1.6
- **Caption**: 12px, Weight 500, Line-height 1.5

## Layout & Spacing

### Grid System
- **Base Unit**: 4px
- **Spacing Scale**: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
- **Container Max-width**: 1280px
- **Responsive Breakpoints**:
  - Mobile: 320px - 640px
  - Tablet: 641px - 1024px
  - Desktop: 1025px+

### Component Spacing
- **Card Padding**: 24px (desktop), 16px (mobile)
- **Section Gap**: 48px (desktop), 32px (mobile)
- **Element Gap**: 16px (default)

## Visual Elements

### Shadows
- **Subtle**: `0 1px 2px rgba(0, 0, 0, 0.05)`
- **Soft**: `0 4px 6px rgba(0, 0, 0, 0.1)`
- **Medium**: `0 10px 15px rgba(0, 0, 0, 0.1)`
- **Elevated**: `0 20px 25px rgba(0, 0, 0, 0.15)`

### Border Radius
- **Small**: 4px
- **Medium**: 8px
- **Large**: 12px
- **Full**: 9999px

### Transitions
- **Fast**: 150ms
- **Standard**: 300ms
- **Slow**: 500ms
- **Easing**: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-in-out)

## Component Guidelines

### Navigation
- **Header**: Fixed, minimal, clean
- **Sidebar**: Collapsible, persistent for authenticated users
- **Breadcrumbs**: Clear path indication on detail pages

### Cards
- **Property Cards**: Image-first, with overlay gradient for text
- **Parking Spot Cards**: Icon-based status indicators
- **Booking Cards**: Timeline-based layout

### Forms
- **Input Fields**: 40px height, 12px border-radius, 16px padding
- **Labels**: Above inputs, 14px weight 500
- **Validation**: Real-time feedback with icons

### Buttons
- **Primary**: Solid blue background, white text
- **Secondary**: Outline style, blue border
- **Tertiary**: Text-only, blue color
- **Sizes**: Small (32px), Medium (40px), Large (48px)

## Interaction Patterns

### Hover States
- **Buttons**: 10% darker background
- **Cards**: Subtle lift (2px shadow increase)
- **Links**: Color change + underline

### Loading States
- **Skeleton Screens**: Animated gray placeholders
- **Spinners**: Centered, blue primary color
- **Progress**: Linear progress bar for multi-step forms

### Empty States
- **Illustration**: Minimal, on-brand
- **Message**: Clear, actionable text
- **CTA**: Primary button to create/explore

## Responsive Design

### Mobile-First Approach
- **Base**: Mobile layout (320px+)
- **Tablet**: 768px breakpoint - 2-column layouts
- **Desktop**: 1024px breakpoint - Full layouts

### Adaptive Components
- **Navigation**: Hamburger menu on mobile, full nav on desktop
- **Grid**: 1 column mobile, 2 columns tablet, 3+ columns desktop
- **Typography**: Reduced sizes on mobile, full scale on desktop

## Accessibility

### Color Contrast
- **AA Standard**: Minimum 4.5:1 for text
- **AAA Standard**: Minimum 7:1 for critical elements

### Interactive Elements
- **Focus Ring**: 2px blue outline, 2px offset
- **Keyboard Navigation**: Full support, logical tab order
- **ARIA Labels**: Semantic HTML + ARIA where needed

## Brand Voice

### Tone
- Professional yet approachable
- Clear and concise
- Confident but not aggressive
- Helpful and supportive

### Messaging
- **Headlines**: Action-oriented, benefit-focused
- **Descriptions**: Concise, jargon-free
- **CTAs**: Clear, specific, urgent when appropriate
