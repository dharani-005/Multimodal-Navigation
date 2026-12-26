# Wayfarer — Frontend (Multimodal AI-Based Navigation Planning System)

React + Vite + Tailwind CSS frontend built against the **Frontend Developer Plan v2.0** Django `/api/v1` contract and styled with the **Heritage Route Planner** experience (floating search bar, scrolling popular-places ticker, interactive map, and draggable bottom sheet with place details, route options, and tips).

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. When the Django backend (`VITE_API_BASE_URL`) is not running yet, the app transparently falls back to curated South India heritage sample data (`VITE_USE_MOCK_FALLBACK=true`) and displays a subtle **Preview data** pill in the header. Real HTTP 4xx/validation errors from a running backend are never swallowed.

## Environment variables

Copy `.env.example` to `.env.development` and configure:

| Variable | Description |
| --- | --- |
| `VITE_API_BASE_URL` | Django REST Framework base URL (default: `http://localhost:8000/api/v1`) |
| `VITE_GOOGLE_CLIENT_ID` | Browser-only Google OAuth Web Client ID for Google Identity Services |
| `VITE_GOOGLE_MAPS_BROWSER_KEY` | Referrer-restricted Google Maps JS API key (optional; falls back to interactive Heritage Vector Atlas) |
| `VITE_TIPS_URL` | Optional dedicated route tips endpoint |
| `VITE_USE_MOCK_FALLBACK` | Set to `false` to disable offline sample-data fallback |

## Project structure

```text
src/
  api/         client.js, auth.js, places.js, search.js, assistant.js, trips.js, navigation.js, mockData.js
  auth/        AuthProvider.jsx, ProtectedRoute.jsx, authStore.js
  components/  Navbar, SearchBar, VoiceSearchButton, ImageUploader, PlacesTicker, MapView,
               BottomSheet, RouteOptions, TipsBox, BestMonthsStrip, PlaceCard, PlacePhoto,
               GoogleSignInButton, Loading, ErrorState
  context/     ApiStatusContext.jsx
  pages/       Home, SearchResults, PlaceDetails, MapPage, Assistant, TripPlanner,
               MyTrips, Login, Register, Profile
  routes/      AppRoutes.jsx
```

## Implemented Django API contract (`/api/v1`)

| Feature | Method & Path |
| --- | --- |
| Featured destinations | `GET /places/featured/` |
| Text search | `GET /places/search/?q=&lat=&lng=` |
| Place details | `GET /places/{place_id}/` |
| Nearby places | `GET /places/nearby/?lat=&lng=` |
| Image landmark search | `POST /search/image/` (`FormData` with `image`) |
| Route options | `POST /navigation/route/` |
| AI assistant chat | `POST /assistant/chat/` |
| Trip generation | `POST /trips/generate/` |
| Saved trips CRUD | `GET /trips/`, `GET/PATCH/DELETE /trips/{trip_id}/` |
| Auth | `POST /auth/register/`, `POST /auth/login/`, `POST /auth/google/`, `GET/PATCH /auth/me/` |
