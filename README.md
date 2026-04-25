# EquiRelief - Equestrian Wellness Website

A luxury, elegant website for equine health supplements featuring an interactive supplement finder wizard.

## Features

### 📄 Page 1: Homepage
- Sticky navigation with elegant branding
- Hero section with call-to-action buttons
- Featured articles grid (4 cards)
- Trust section highlighting science-backed, vet-reviewed, independent ratings
- Newsletter signup
- Complete footer with links

### 📰 Page 2: Journal (Blog Listing)
- Hero section with title
- Interactive filter tabs (All, Parasite Control, Hoof Health, Joint Health, Gut Health)
- Article listing with category tags, titles, excerpts, read times
- Sidebar with:
  - Most Popular articles
  - Categories
  - Newsletter signup
- 5 featured articles:
  - Managing Intestinal Parasites
  - Laminitis: Prevention and Support
  - Colic Prevention
  - Supporting Joint Health
  - Hoof Problems

### 🧙 Page 3: Supplement Finder (Interactive Wizard)
- 3-step wizard with progress bar
- **Step 1**: Select conditions (multi-select)
  - Joint Health
  - Gut Health & Colic
  - Hoof Health
  - Parasite Control
  - Laminitis Support
  - Calming & Behaviour
- **Step 2**: Select horse type (single select)
  - Veteran (18+)
  - Competition Horse
  - Leisure Horse
  - Recovering from Illness
  - Young Horse
  - Pony
- **Step 3**: Select priority (single select)
  - Best Overall
  - Best Value
  - Competition Safe
  - Natural/Herbal
- Results page with supplement cards showing:
  - Product name
  - Score (out of 10)
  - Why it matches
  - Price
  - Affiliate link button
- Affiliate disclosure
- Start Over button

## Brand Style

- **Background**: #F0ECE4 (Warm Cream)
- **Accent Gold**: #C8A050
- **Button Brown**: #8A6828
- **Dark Panels**: #1A1208
- **Fonts**: 
  - Playfair Display (Headings)
  - EB Garamond (Body)
- **Aesthetic**: Elegant, editorial, luxury equestrian

## Supplement Database

The wizard includes recommendations for:

- **Joint Health**: Cortaflex HA Super Fenn, NAF Five Star Joint, Science Supplements ProKalm Joint
- **Gut Health & Colic**: EquiGuard Digestive Support, Gut Recovery Bundle
- **Hoof Health**: NAF Biotin Extra
- **Parasite Control**: FEC Test Kit, Equest Pramox
- **Laminitis Support**: NAF Laminator
- **Calming & Behaviour**: Dodson & Horrell Placid

## Files

- `index.html` - Homepage
- `journal.html` - Blog/Journal page
- `supplement-finder.html` - Interactive wizard
- `styles.css` - Complete styling with responsive design
- `supplement-finder.js` - Wizard logic and results generation

## How to Use

1. Open `index.html` in a web browser
2. Navigate between pages using the sticky navigation
3. Use the supplement finder to get personalized recommendations
4. Filter articles on the journal page
5. Subscribe to newsletter for updates

## Features Implemented

✅ Sticky navigation
✅ Hero sections on all pages
✅ Responsive grid layouts
✅ Interactive filtering
✅ Multi-step wizard with validation
✅ Dynamic results generation
✅ Affiliate links with disclosure
✅ Mobile-responsive design
✅ Smooth animations and transitions
✅ Accessible form inputs

## Customization

To customize:
- Edit brand colors in `styles.css` (`:root` variables)
- Modify supplement database in `supplement-finder.js`
- Update article content in `journal.html`
- Edit footer links in all HTML files

## Responsive Design

Fully responsive for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (480px - 767px)
- Small mobile (<480px)