# IjtimoiyUy

Social housing management system for Samarqand city administration.

## Features

- Dashboard with KPIs
- Houses management (Uylar)
- Citizens management (Fuqarolar)
- Applications management (Arizalar) with Kanban board
- Contracts (Shartnomalar)
- Monitoring
- Map view (Xarita)
- Land plots (Yer uchastkalari)
- Queue management (Navbat)
- Reports (Hisobotlar)
- Notifications (Xabarnomalar)
- Settings (Sozlamalar)
- Audit history (Amallar tarixi)
- Control panel (Nazorat paneli)
- Completed works (Yakunlangan ishlar)

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- ShadCN UI
- Zustand (state management)
- React Query
- DnD Kit (drag & drop)
- Leaflet (maps)
- React Hook Form + Zod

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000)

## Login Credentials

- **Hokim**: hokim / hokim123
- **Uy-joy bo'limi**: uyjoy / uyjoy123
- **Ayollar bo'limi**: ayollar / ayollar123

## Deployment

This project is ready for deployment on Vercel.

1. Push to GitHub
2. Connect to Vercel
3. Deploy

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_APP_NAME=IjtimoiyUy
```

## Project Structure

```
/app - Next.js app router pages
/components - Reusable components
/modules - Feature modules
/services - API and data services
/hooks - Custom hooks
/lib - Utilities
/types - TypeScript types
/store - Zustand stores
/public - Static assets
```

## License

MIT
