# CampusConnect

A modern college services marketplace web app built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## 🚀 Features

- **Home Page**: Hero section, featured categories, trending providers, and statistics
- **Search & Filter**: Advanced search with filters for price, rating, availability, and location
- **Provider Profiles**: Detailed tutor profiles with services, availability, and reviews
- **Chat System**: Real-time messaging between students and tutors
- **Booking System**: Schedule and manage tutoring sessions
- **Review System**: Rate and review tutors
- **Mobile-First Design**: Responsive design with bottom navigation for mobile
- **User Profiles**: Manage account settings and view booking history

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Notifications**: Sonner
- **Date Handling**: date-fns

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── search/            # Search page
│   ├── chat/              # Chat page
│   ├── profile/           # User profile page
│   ├── support/           # Support/FAQ page
│   └── provider/[id]/     # Dynamic provider profile pages
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Layout components (Header, BottomNavigation)
│   ├── cards/            # Card components (ProviderCard)
│   ├── search/           # Search components (SearchBar)
│   └── chat/             # Chat components (ChatBubble)
├── data/                 # Mock data files
│   ├── users.json        # User data
│   ├── providers.json    # Service provider data
│   ├── reviews.json      # Review data
│   ├── messages.json     # Message data
│   ├── bookings.json     # Booking data
│   └── categories.json   # Category data
├── lib/                  # Utility functions and configurations
│   ├── utils.ts          # Utility functions
│   ├── data.ts           # Data loading utilities
│   └── store.ts          # Zustand store
└── types/                # TypeScript type definitions
    └── index.ts          # Core types
```

## 🎨 Components

### Layout Components

- **Header**: Main navigation header with search and user controls
- **BottomNavigation**: Mobile bottom navigation with tabs

### UI Components

- **ProviderCard**: Display tutor information in search results
- **SearchBar**: Search input with filter functionality
- **ChatBubble**: Individual chat message component

### Pages

- **Home**: Landing page with hero, categories, and featured providers
- **Search**: Search results with filters and provider cards
- **Provider Profile**: Detailed tutor profile with services and reviews
- **Chat**: Messaging interface
- **Profile**: User account management
- **Support**: FAQ and help information

## 📊 Data Structure

### Core Types

- **User**: Basic user information
- **ServiceProvider**: Extended user with tutoring services
- **Service**: Individual tutoring services offered
- **Review**: User reviews and ratings
- **Message**: Chat messages
- **Booking**: Scheduled tutoring sessions
- **Category**: Academic subject categories

## 🚀 Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run the development server**:

   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Mobile-First Design

The app is designed with a mobile-first approach featuring:

- Responsive grid layouts
- Mobile-optimized navigation
- Touch-friendly buttons and interactions
- Bottom navigation for mobile devices
- Collapsible filters and menus

## 🔧 Customization

### Adding New Components

1. Create component in appropriate directory under `src/components/`
2. Export from component file
3. Import and use in pages

### Adding New Pages

1. Create new directory under `src/app/`
2. Add `page.tsx` file
3. Update navigation if needed

### Modifying Data

1. Update JSON files in `src/data/`
2. Update types in `src/types/index.ts` if needed
3. Update data utilities in `src/lib/data.ts`

## 🎯 Key Features Implementation

### Search & Filtering

- Real-time search with debouncing
- Multiple filter options (price, rating, availability)
- Category-based filtering
- Location-based search

### Provider Profiles

- Detailed service information
- Availability calendar
- Review system
- Booking integration

### Chat System

- Real-time messaging
- Message history
- Read/unread status
- User avatars and timestamps

### Booking System

- Session scheduling
- Payment integration
- Booking management
- Cancellation handling

## 🔮 Future Enhancements

- [ ] Real-time notifications
- [ ] Video call integration
- [ ] Payment processing
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Dark mode
- [ ] PWA capabilities
- [ ] Social features (following, recommendations)

## 📄 License

This project is licensed under the MIT License.
