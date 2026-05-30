# Database Setup Instructions

## Overview
This document explains how to set up the MySQL database and seed it with restaurant data.

## Prerequisites
- MySQL Server installed and running locally
- Node.js installed
- Terminal/Command Prompt access

## Step-by-Step Setup

### Step 1: Create Database
Open MySQL command line or MySQL Workbench and run:

```sql
CREATE DATABASE IF NOT EXISTS restaurantdata;
USE restaurantdata;
```

Or from terminal:
```bash
mysql -u root -p < /dev/null -e "CREATE DATABASE IF NOT EXISTS restaurantdata;"
```

---

### Step 2: Create Tables

**Option A: Using SQL File (Manual)**
```bash
cd server
mysql -u root -p restaurantdata < schema.sql
```

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Connect to MySQL
3. Open `server/schema.sql`
4. Execute the script

---

### Step 3: Populate Database with Data

**Option A: Using Node.js Seed Script (Recommended)**
```bash
cd server
node seed.js
```

Output should show:
```
🔄 Connecting to database...
✅ Connected to MySQL database
🗑️  Clearing existing data...
✅ Tables cleared
📝 Seeding restaurants and menu data...
  ✓ Added restaurant: Pizza Paradise
    └─ Added 4 menu items
  ✓ Added restaurant: Burger Bliss
    └─ Added 4 menu items
  ✓ Added restaurant: Sushi Supreme
    └─ Added 4 menu items
  ✓ Added restaurant: Taco Fiesta
    └─ Added 4 menu items
  ✓ Added restaurant: Dragon Wok
    └─ Added 5 menu items
  ✓ Added restaurant: Momo
    └─ Added 4 menu items

✅ Database seeding completed successfully!
📊 Stats:
   • Restaurants: 6
   • Menu items: 25
   • Total: 31 records

🔍 Verification:
   • Restaurants in DB: 6
   • Menu items in DB: 25
```

**Option B: Using SQL File (Manual)**
```bash
mysql -u root -p restaurantdata < seed.sql
```

---

### Step 4: Verify Data

Run these queries to verify:

```sql
-- Check restaurants
SELECT * FROM restaurants;

-- Check menu items
SELECT * FROM menu;

-- Count by restaurant
SELECT r.name, COUNT(m.id) as menu_count 
FROM restaurants r 
LEFT JOIN menu m ON r.id = m.restaurant_id 
GROUP BY r.id, r.name;
```

---

## Database Schema

### restaurants table
| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key, auto-increment |
| name | VARCHAR(100) | Restaurant name |
| cuisine | VARCHAR(50) | Cuisine type |
| rating | DECIMAL(2, 1) | Rating (0-5) |
| deliveryTime | VARCHAR(50) | Delivery time range |
| deliveryFee | VARCHAR(10) | Delivery fee |
| image | VARCHAR(10) | Emoji image |
| badge | VARCHAR(20) | Badge text (e.g., "New") |
| description | TEXT | Restaurant description |
| createdAt | TIMESTAMP | Auto-created timestamp |
| updatedAt | TIMESTAMP | Auto-updated timestamp |

### menu table
| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key, auto-increment |
| restaurant_id | INT | Foreign key to restaurants.id |
| name | VARCHAR(100) | Menu item name |
| price | DECIMAL(5, 2) | Price |
| description | TEXT | Item description |
| image | VARCHAR(10) | Emoji image |
| badge | VARCHAR(20) | Badge text |
| createdAt | TIMESTAMP | Auto-created timestamp |
| updatedAt | TIMESTAMP | Auto-updated timestamp |

---

## Running the Backend Server

After seeding, start the backend:

```bash
cd server
npm start
```

Or with nodemon for development:

```bash
cd server
npx nodemon server.js
```

Server will run on `http://localhost:5000`

---

## API Endpoints

### Get All Restaurants
```
GET /restaurants
```

Response:
```json
[
  {
    "id": 1,
    "name": "Pizza Paradise",
    "cuisine": "Italian",
    "rating": 4.8,
    "deliveryTime": "30-40 min",
    "deliveryFee": "$2.99",
    "image": "🍕",
    "badge": "New",
    "description": "Authentic Italian pizzas and pastas"
  },
  ...
]
```

### Get Restaurant Menu
```
GET /restaurants/:id/menu
```

Example: `GET /restaurants/1/menu`

Response:
```json
[
  {
    "id": 101,
    "restaurant_id": 1,
    "name": "Margherita Pizza",
    "price": 12.99,
    "description": "Classic pizza with tomato, mozzarella, and basil",
    "image": "🍕",
    "badge": "New"
  },
  ...
]
```

### Add Restaurant
```
POST /restaurants
Content-Type: application/json

{
  "name": "New Restaurant",
  "cuisine": "Thai",
  "rating": 4.7,
  "deliveryTime": "30-40 min",
  "deliveryFee": "$2.99",
  "image": "🍜",
  "description": "Thai cuisine description"
}
```

---

## Files Reference

| File | Purpose |
|------|---------|
| `server/schema.sql` | MySQL table creation scripts |
| `server/seed.sql` | SQL data insertion scripts |
| `server/seed.js` | Node.js automated seeding script |
| `server/server.js` | Express backend server |
| `src/data/restaurantsData.js` | Current hardcoded data (to be replaced) |

---

## Troubleshooting

### Connection Error: "Database Error"
- Check MySQL is running: `mysql -u root` (from command line)
- Verify database name: `SHOW DATABASES;`
- Check credentials in `server/server.js`

### "Table already exists"
- Clear tables: `TRUNCATE restaurants; TRUNCATE menu;`
- Or use seed.js which handles this automatically

### Port 5000 already in use
```bash
# Find process using port 5000
lsof -i :5000  (Mac/Linux)
netstat -ano | findstr :5000  (Windows)

# Kill process
kill -9 <PID>  (Mac/Linux)
taskkill /PID <PID> /F  (Windows)
```

### MySQL access denied
Update credentials in `server/server.js`:
```javascript
const db = mysql.createConnection({
  host: "localhost",
  user: "your_username",
  password: "your_password",
  database: "restaurantdata",
});
```

---

## Next Steps

1. ✅ Create database tables (schema.sql)
2. ✅ Seed initial data (seed.js)
3. 🔜 Update frontend Home component to fetch from API
4. 🔜 Remove hardcoded restaurantsData.js import
5. 🔜 Add error handling in frontend
6. 🔜 Add loading states in UI

---

## Summary of Data

- **6 Restaurants**: Pizza Paradise, Burger Bliss, Sushi Supreme, Taco Fiesta, Dragon Wok, Momo
- **25 Menu Items**: 4-5 items per restaurant
- **Total Records**: 31 (6 restaurants + 25 menu items)

