src/
  app/ layout.tsx, page.tsx, globals.css, admin/(login, layout, page, bookings, rooms, dining, gallery, offers, reviews, settings)
  components/
    3d/ HeroScene.tsx, HeroCanvas.tsx
    sections/ Navbar, Hero, QuickBookBar, Story, Rooms, Dining, Banquets, Wellness, Gallery, Reviews, Footer, ConciergeDock, BookingDrawer
    admin/ Sidebar, KpiCard, DataTable, StatusPill, SettingsForm
  lib/ supabase/(client.ts, server.ts), settings.ts, seed.ts, store.ts (localStorage CRUD fallback)
supabase/schema.sql
