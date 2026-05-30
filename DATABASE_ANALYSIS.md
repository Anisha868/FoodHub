# Database Analysis & Structure

## Current State Analysis

### Frontend Data Structure (`restaurantsData.js`)
- **File Location**: `src/data/restaurantsData.js`
- **Current Status**: Hardcoded JavaScript array (not connected to database)
- **Data Type**: Static export of 6 restaurants with nested menu items
- **Total Records**: 6 restaurants with 24 menu items total

### Restaurant Data Schema
```javascript
{
  id: number,                    // Primary key
  name: string,                  // Restaurant name
  cuisine: string,               // Cuisine type
  rating: number (0-5),          // Rating
  deliveryTime: string,          // "30-40 min" format
  deliveryFee: string,           // "$2.99" format
  image: string,                 // Emoji 🍕
  badge: string,                 // "New" tag
  description: string,           // Brief description
  menu: [                        // Nested menu array
    {
      id: number,
      name: string,
      price: number,
      description: string,
      image: string,
      badge?: string
    }
  ]
}
```

## Backend Infrastructure

### Technology Stack
- **Server**: Express.js (running on port 5000)
- **Database**: MySQL (`restaurantdata` database)
- **Driver**: mysql2 package
- **Connection**: Direct connection (no ORM)

### Current API Endpoints (in `server.js`)
1. **GET `/restaurants`** - Fetches all restaurants
2. **GET `/restaurants/:id/menu`** - Fetches menu for specific restaurant
3. **POST `/restaurants`** - Adds new restaurant

### Database Connection
```javascript
host: localhost
user: root
password: (empty)
database: restaurantdata
```

## Missing Components

### ❌ NOT YET CREATED
1. **MySQL Table Schemas** - No CREATE TABLE statements exist
2. **Data Seed/Migration File** - No script to populate initial data
3. **Complete API Endpoint** - POST `/menu` to add menu items missing
4. **Frontend API Integration** - Home component still uses hardcoded data

## Required Actions

### Phase 1: Database Setup
- [ ] Create `restaurants` table
- [ ] Create `menu` table
- [ ] Add foreign key relationship (menu.restaurant_id → restaurants.id)
- [ ] Define indexes for performance

### Phase 2: Data Seeding
- [ ] Create seed script to insert all 6 restaurants
- [ ] Create seed script to insert all 24 menu items
- [ ] Run seeds to populate database

### Phase 3: Frontend Integration
- [ ] Update Home component to fetch from API
- [ ] Handle loading/error states
- [ ] Replace hardcoded restaurantsData.js import

## Data Distribution
| Restaurant | Cuisine | Menu Items | Total Items |
|----------|---------|-----------|------------|
| Pizza Paradise | Italian | 4 | 4 |
| Burger Bliss | American | 4 | 4 |
| Sushi Supreme | Japanese | 4 | 4 |
| Taco Fiesta | Mexican | 4 | 4 |
| Dragon Wok | Chinese | 5 | 5 |
| Momo | Nepalese | 4 | 4 |
| **TOTAL** | 6 cuisines | 25 items | **25** |
