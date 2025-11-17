# AI Retail Marketplace - Design Guidelines

## Design Approach
**Selected System**: Material Design 3 with marketplace optimizations
**Rationale**: Information-dense B2B2C platform requiring consistent patterns across multiple user roles, robust data displays, and enterprise-grade credibility.

**Key References**: Shopify (multi-tier commerce), Alibaba (B2B marketplace patterns), Amazon Business (role-based interfaces)

## Core Design Principles
1. **Role Clarity**: Visual distinction between manufacturer, wholesaler, retailer, and consumer interfaces
2. **Information Density**: Efficient product browsing with comprehensive details at a glance
3. **Trust & Professionalism**: Enterprise-grade aesthetic with AI capabilities subtly integrated
4. **Scalability**: Consistent patterns that work across diverse product categories

## Typography System

**Font Stack**: Inter (primary), Roboto (data/numbers)
- Hero/Display: 48px/56px, Bold (landing), 32px/40px Medium (dashboard headers)
- Section Headings: 24px/32px, Semibold
- Product Titles: 18px/24px, Medium
- Body Text: 16px/24px, Regular
- Metadata/Labels: 14px/20px, Regular
- Small/Caption: 12px/16px, Regular

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 24
- Component padding: p-4 to p-6
- Section spacing: py-16 to py-24
- Card gaps: gap-6 to gap-8
- Container max-width: max-w-7xl

**Grid Strategy**:
- Product grids: 4 columns desktop (lg:grid-cols-4), 2 tablet (md:grid-cols-2), 1 mobile
- Dashboard layouts: 12-column grid with flexible sidebar (3-column sidebar, 9-column content)
- List views: Single column with structured rows

## Component Library

### Navigation & Header
**Multi-Level Navigation**: 
- Top bar: Role indicator, account menu, notifications, cart (consumers/retailers)
- Main nav: Logo, category mega-menu, search bar (prominent), quick filters, AI assistant trigger
- Sticky on scroll with elevation shadow

### Landing Page (Public)
**Hero Section** (80vh):
- Full-width hero image showing diverse business interactions (manufacturers, warehouses, retail stores)
- Centered headline + subheadline overlay with blurred-background container
- Dual CTA buttons: "Start Selling" + "Start Buying"
- Trust indicators below: "10,000+ Active Businesses" with partner logos

**Value Propositions** (3-column grid):
- Icons + headings + descriptions for Manufacturers, Wholesalers/Retailers, Consumers
- Each card includes role-specific benefits

**AI Features Showcase** (2-column split):
- Left: AI capabilities list with checkmarks (Smart matching, Auto-categorization, Price optimization)
- Right: Mockup screenshot or abstract visualization

**How It Works** (4-step horizontal flow):
- Timeline-style layout with numbered steps
- Icons above, descriptions below

**Social Proof** (3-column testimonials):
- Role badges (Manufacturer/Wholesaler/Retailer)
- Quote + company logo + name/title

**CTA Section**:
- Bold headline + registration form inline (email + role selector dropdown + CTA button)
- Benefits checklist below

### Dashboard Layouts (Role-Based)

**Sidebar Navigation** (240px fixed):
- Role identifier at top with icon
- Primary actions (Dashboard, Products, Orders, Analytics, Messages)
- AI Assistant quick access
- Settings/Profile at bottom

**Dashboard Grid** (3-column for stats, 2-column for charts):
- Metric cards: Large number + label + trend indicator + sparkline
- Charts section: Line/bar charts for sales, orders over time
- Recent activity feed: Timeline-style list

### Product Listings

**Grid View Cards**:
- Product image (square aspect ratio)
- Title + truncated description
- Pricing tier badges (Manufacturer → Wholesaler → Retail → Consumer pricing)
- Action buttons: "Add to Cart" / "Request Quote" / "View Details"
- AI match score indicator for wholesalers/retailers (percentage badge)

**List View Rows**:
- Thumbnail + product info + pricing matrix + stock status + quick actions
- Sortable columns: Name, Category, Price, Stock, Rating

**Product Detail Page**:
- Large image gallery (main + thumbnails)
- Right column: Title, pricing tiers table, quantity selector, purchase options
- Tabs below: Description, Specifications (table), Reviews, Seller Info
- AI-generated insights panel: "Similar products", "Trending in category"

### Forms & Inputs
- Floating labels on text inputs
- Clear input states (default, focused, filled, error)
- Helper text below fields
- Validation feedback inline
- File upload: Drag-drop zone with preview thumbnails

### Search & Filters
**Search Bar**: Prominent, min-width 400px desktop
- Autocomplete dropdown with categories
- Recent searches
- AI suggestions: "You might be looking for..."

**Filter Sidebar** (280px):
- Collapsible sections: Category, Price Range, Location, Ratings, Stock Status
- Multi-select checkboxes
- Range sliders for price
- Active filter chips with remove icons

### AI Chatbot
**Floating Widget**: Bottom-right corner
- Icon button trigger (pulsing indicator when suggestions available)
- Expandable chat panel (400px × 600px)
- Message bubbles with timestamps
- Quick action buttons for common queries
- Input field with send button

### Order Management
**Order Cards/Tables**:
- Order number + date + status badge + total
- Line items with thumbnails
- Timeline for order status (Placed → Processing → Shipped → Delivered)
- Action buttons based on role and status

## Images Strategy

**Hero Image**: Full-width, high-quality photograph showing modern warehouse/distribution center with diverse workers and technology
**Value Proposition Cards**: Icon illustrations (not photos)
**Product Listings**: Real product photography, square crops, consistent white/neutral backgrounds
**Testimonials**: Professional headshots, circular crops
**How It Works**: Custom iconography, consistent style
**Dashboard**: Data visualization charts, no decorative imagery

## Interactions

**Micro-interactions** (minimal, purposeful):
- Smooth transitions on card hovers (subtle elevation increase)
- Loading states: Skeleton screens for content
- Success confirmations: Toast notifications (top-right)
- Filter/sort: Immediate feedback without page reload

**No Animations**: Avoid scroll-triggered animations, parallax effects, or decorative motion

## Accessibility
- Maintain WCAG AA contrast standards throughout
- Keyboard navigation for all interactive elements
- ARIA labels on icon buttons
- Focus indicators clearly visible
- Form labels always present (not just placeholders)

## Responsive Breakpoints
- Mobile: < 768px (stacked layouts, bottom nav)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full multi-column layouts)
- Large: > 1440px (contained max-width with side margins)