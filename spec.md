# Super Mart

## Current State
New project with empty backend and default frontend scaffold. No backend actors, no UI components.

## Requested Changes (Diff)

### Add
- Backend actors for Products, Offers, and Membership content management
- Public-facing store website: green header, dark nav, main content cards, dark footer
- Management panel (admin only) for CRUD on products, offers, and membership content
- Authorization-gated admin panel using the authorization component

### Modify
- Frontend main entry to route between public site and admin panel

### Remove
- Nothing (new project)

## Implementation Plan

### Backend
1. `Product` type: id, name, category, price, description, inStock
2. `Offer` type: id, title, description, active
3. `MembershipContent` type: id, title, description
4. CRUD endpoints for all three entities
5. Seed data: sample products, the two specified offers (Buy 1 Get 1 on Snacks, 10% on vegetables), membership benefits

### Frontend
1. Public site layout:
   - Green header with "Super Mart" branding and tagline
   - Dark navigation bar: Home, Products, Offers, Membership, Contact
   - Main section with cards: Welcome, Today's Offers, Membership Benefits — data fetched from backend
   - Products page listing all products with category filter
   - Dark footer with copyright and contact number 9876543210
2. Admin panel (authorization-gated):
   - Products manager: add/edit/delete products
   - Offers manager: add/edit/delete/toggle offers
   - Membership content manager: add/edit/delete membership benefit items
   - Accessible via /admin route or admin link in nav
