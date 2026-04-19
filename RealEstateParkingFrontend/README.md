# RealPark Frontend - Real Estate & Smart Parking Portal

A modern, responsive React application for browsing real estate properties and managing smart parking reservations. Built with React 19, TypeScript, and Tailwind CSS.

## Features

**Property Management**
- Browse and search properties with advanced filtering
- Filter by city, property type, price range, and more
- View detailed property information with image galleries
- Schedule property visits and contact owners

**Smart Parking**
- Real-time parking spot availability
- Easy reservation system with date/time selection
- QR code generation for seamless entry
- Manage and cancel reservations

**User Authentication**
- Secure JWT-based authentication
- Role-based access control (User, Owner, Admin)
- User registration and login
- Session persistence

**Admin Dashboard**
- System-wide statistics and metrics
- User management
- Transaction monitoring
- Property and parking spot oversight

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui components
- **Routing**: Wouter (lightweight client-side routing)
- **HTTP Client**: Axios with interceptors
- **State Management**: React Context API
- **Icons**: Lucide React
- **Notifications**: Sonner (toast notifications)

## Project Structure

```
client/
├── src/
│   ├── pages/              # Page components
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── PropertyList.tsx
│   │   ├── PropertyDetail.tsx
│   │   ├── ParkingList.tsx
│   │   ├── MyReservations.tsx
│   │   ├── AdminDashboard.tsx
│   │   └── NotFound.tsx
│   ├── components/         # Reusable components
│   │   ├── Layout.tsx      # Main layout with header/footer
│   │   ├── ErrorBoundary.tsx
│   │   └── ui/             # shadcn/ui components
│   ├── contexts/           # React contexts
│   │   ├── AuthContext.tsx
│   │   └── ThemeContext.tsx
│   ├── hooks/              # Custom hooks
│   │   └── useApi.ts       # API data fetching hooks
│   ├── lib/                # Utilities
│   │   └── api.ts          # API client configuration
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # React entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
└── index.html              # HTML template
```

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- Backend API running at `http://localhost:5000/api`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd RealEstateParkingFrontend
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Configure API endpoint** (optional)
   - The default API URL is `http://localhost:5000/api`
   - To change it, set the `VITE_API_URL` environment variable

### Development

Start the development server:
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

### Building for Production

Build the application:
```bash
pnpm build
```

Preview the production build:
```bash
pnpm preview
```

## API Integration

The frontend communicates with the backend API through the `apiClient` service located in `client/src/lib/api.ts`. The client handles:

- **Authentication**: JWT token management and auto-refresh
- **Request Interceptors**: Automatically adds auth tokens to requests
- **Response Interceptors**: Handles 401 errors and redirects to login
- **Error Handling**: Consistent error handling across all API calls

### Available API Endpoints

**Authentication**
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

**Properties**
- `GET /properties` - List all properties
- `GET /properties/:id` - Get property details
- `GET /properties/search` - Search properties with filters
- `POST /properties` - Create property (Owner only)
- `PUT /properties/:id` - Update property (Owner only)
- `DELETE /properties/:id` - Delete property (Owner only)

**Parking**
- `GET /parking/spots` - List all parking spots
- `GET /parking/spots/available` - List available spots
- `POST /parking/reserve` - Create reservation
- `GET /parking/my-reservations` - Get user's reservations
- `DELETE /parking/reserve/:id` - Cancel reservation

**Admin**
- `GET /admin/users` - List all users
- `GET /admin/dashboard-stats` - Get system statistics
- `GET /admin/transactions` - List all transactions

## Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Token is stored in localStorage
4. Token is automatically included in all API requests
5. On token expiration (401 error), user is redirected to login

## Component Architecture

### Layout Component
The `Layout` component provides:
- Persistent header with navigation
- Mobile-responsive hamburger menu
- Footer with links and information
- Consistent styling across all pages

### Page Components
Each page component:
- Uses custom hooks for data fetching
- Handles loading and error states
- Displays appropriate UI based on authentication status
- Integrates with the Layout component

### Context Providers
- **AuthContext**: Manages user authentication state and operations
- **ThemeContext**: Handles light/dark theme switching

## Styling

The application uses Tailwind CSS with custom design tokens defined in `client/src/index.css`. Key design elements:

- **Primary Color**: Blue (#2563EB)
- **Border Radius**: 0.65rem
- **Spacing Scale**: 4px base unit
- **Typography**: Sora (display) + Inter (body)

## Error Handling

The application includes:
- Global error boundary for React errors
- API error handling with user-friendly messages
- Toast notifications for feedback
- Fallback pages for 404 and error states

## Performance Optimizations

- Code splitting by route
- Lazy loading of images
- Optimized re-renders with React Context
- Efficient API caching strategies

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT

## Support

For issues or questions, please contact the development team or create an issue in the repository.
