# UI Visual Guide & Component Breakdown

## 🏠 Home Page Layout

```
┌─────────────────────────────────────────────────────────┐
│  🍔 FoodHub                           Home | 🛒 Cart (0)  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  🍽️  Welcome to FoodHub                                  │
│  Discover amazing restaurants and order your favorite food│
└─────────────────────────────────────────────────────────┘

Restaurant Cards Grid (Auto-fill, minmax 280px):

┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│              │  │              │  │              │
│     🍕       │  │     🍔       │  │     🍣       │
│   [New]      │  │   [New]      │  │   [New]      │
│              │  │              │  │              │
├──────────────┤  ├──────────────┤  ├──────────────┤
│              │  │              │  │              │
│Pizza Paradise│  │ Burger Bliss │  │Sushi Supreme │
│Italian Cuisine   │American Cuisine │Japanese Cuisine
│Authentic...  │  │Fresh burgers..   │Fresh sushi...
│              │  │              │  │              │
│⭐ Rating ⏰   │  │⭐ Rating ⏰   │  │⭐ Rating ⏰   │
│4.8 30-40min  │  │4.6 25-35min  │  │4.9 35-45min  │
│              │  │              │  │              │
│💲 $2.99      │  │💲 $1.99      │  │💲 $3.99      │
│              │  │              │  │              │
│┌────────────┐│  │┌────────────┐│  │┌────────────┐│
││View Menu..││  ││View Menu..││  ││View Menu..││
│└────────────┘│  │└────────────┘│  │└────────────┘│
└──────────────┘  └──────────────┘  └──────────────┘

┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│              │  │              │  │              │
│     🌮       │  │     🥢       │  │     🥟       │
│   [New]      │  │   [New]      │  │   [New]      │
│              │  │              │  │              │
├──────────────┤  ├──────────────┤  ├──────────────┤
│              │  │              │  │              │
│Taco Fiesta   │  │ Dragon Wok   │  │     Momo     │
│Mexican Cuisine   │Chinese Cuisine   │Nepalese Cuisine
│Delicious...  │  │Authentic...  │  │Authentic...  │
│              │  │              │  │              │
│⭐ Rating ⏰   │  │⭐ Rating ⏰   │  │⭐ Rating ⏰   │
│4.7 20-30min  │  │4.5 30-40min  │  │4.8 30-40min  │
│              │  │              │  │              │
│💲 $1.49      │  │💲 $2.49      │  │💲 $2.99      │
│              │  │              │  │              │
│┌────────────┐│  │┌────────────┐│  │┌────────────┐│
││View Menu..││  ││View Menu..││  ││View Menu..││
│└────────────┘│  │└────────────┘│  │└────────────┘│
└──────────────┘  └──────────────┘  └──────────────┘
```

---

## 🍕 Restaurant Detail Page

```
┌─────────────────────────────────────────────────────────┐
│  🍔 FoodHub                           Home | 🛒 Cart (0)  │
└─────────────────────────────────────────────────────────┘

← Back to Home

┌─────────────────────────────────────────────────────────┐
│                                                          │
│                        🍕                               │
│                                                          │
│                   Pizza Paradise                         │
│                   Italian Cuisine                        │
│          Authentic Italian pizzas and pastas            │
│                                                          │
│   ⭐ Rating: 4.8  │  ⏰ Delivery: 30-40 min  │  💲 $2.99 │
│                                                          │
└─────────────────────────────────────────────────────────┘

📋 Menu Items

┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│              │  │              │  │              │
│     🍕       │  │     🍕       │  │     🍝       │
│              │  │              │  │              │
├──────────────┤  ├──────────────┤  ├──────────────┤
│              │  │              │  │              │
│Margherita Pi..  │Pepperoni Pizza   │Pasta Carbonara
│[New]            │                  │               
│Classic pizza.   │Delicious pizza..  │Creamy pasta..
│              │  │              │  │              │
│₹ 12.99       │  │₹ 14.99       │  │₹ 13.99       │
│              │  │              │  │              │
│┌────────────┐│  │┌────────────┐│  │┌────────────┐│
││+ Add Cart ││  ││+ Add Cart ││  ││+ Add Cart ││
│└────────────┘│  │└────────────┘│  │└────────────┘│
└──────────────┘  └──────────────┘  └──────────────┘

┌──────────────┐
│              │
│     🍞       │
│              │
├──────────────┤
│              │
│Garlic Bread  │
│              │
│Crispy garlic.
│              │
│₹ 5.99        │
│              │
│┌────────────┐│
││+ Add Cart ││
│└────────────┘│
└──────────────┘
```

---

## 🛒 Order Form Page

```
┌─────────────────────────────────────────────────────────┐
│  🍔 FoodHub                           Home | 🛒 Cart (0)  │
└─────────────────────────────────────────────────────────┘

← Back to Home

                ┌─────────────────┐
                │ 📦 Complete     │
                │   Your Order    │
                │                 │
                ├─────────────────┤
                │                 │
                │       🍕        │
                │                 │
                │ Margherita Pizza│
                │ Classic pizza...│
                │                 │
                │   ₹ 12.99       │
                │                 │
                └─────────────────┘

                ┌─────────────────┐
                │ 👤 Full Name    │
                │                 │
                │[Enter your name]│
                │                 │
                ├─────────────────┤
                │ 📱 Phone Number │
                │                 │
                │[Enter phone]    │
                │                 │
                ├─────────────────┤
                │ 📍 Delivery Addr│
                │                 │
                │[Enter address]  │
                │[...]            │
                │                 │
                ├─────────────────┤
                │ 📦 Quantity     │
                │                 │
                │[  1  ]          │
                │                 │
                ├─────────────────┤
                │ Order Total:    │
                │ ₹ 12.99         │
                │                 │
                │ ┌─────────────┐ │
                │ │✅ Place Order│ │
                │ └─────────────┘ │
                └─────────────────┘
```

---

## 🎨 Color Palette

```
Primary Gradient Background:
┌─────────────────────────────────┐
│ #667eea (Blue-Purple) ──→ #764ba2 (Purple) │
│  ▐░░░░░░░░░░░░░░░░░░░░░░░░░░░▌ │
└─────────────────────────────────┘

Accent Colors:
- Badge Red:     #ff6b6b  ▌ (New, Special)
- Success Green: #51cf66  ▌ (Available)
- Text Dark:     #333    ▌ (Main text)
- Text Light:    #666    ▌ (Secondary text)
- Border Gray:   #ddd    ▌ (Separators)
```

---

## 📐 Component Dimensions

```
Restaurant Card:
┌─────────────────────┐
│     250-280px       │
├─────────────────────┤
│  Image/Emoji:       │
│  Height: 150px      │
│  Font: 4rem         │
├─────────────────────┤
│  Content Area:      │
│  Padding: 1.5rem    │
│  Name Font: 1.25rem │
│  Text: 0.9rem       │
├─────────────────────┤
│  Rating/Delivery:   │
│  Grid: 3 columns    │
│  Height: 50px       │
├─────────────────────┤
│  Button:            │
│  Height: 40px       │
│  Radius: 8px        │
└─────────────────────┘
```

---

## 🔤 Typography Scale

```
Large Headlines:      2.5rem   (Welcome, Page Titles)
Section Titles:       2rem     (Menu Items, Orders)
Card Titles:          1.25rem  (Restaurant Names)
Labels:               0.9rem   (Details, Descriptions)
Small Text:           0.75rem  (Badges, Secondary Info)
```

---

## ✨ Interactive States

### Button States:
```
Normal:      [View Menu & Order]  (Primary Blue)
Hover:       [View Menu & Order]  (Lifted +8px)
Active:      [View Menu & Order]  (Darker)
Disabled:    [Processing...]      (Gray)
```

### Card States:
```
Normal:      ┌─────────────────┐
             │   Restaurant    │
             │   Card Content  │
             └─────────────────┘

Hover:       ┌─────────────────┐  ↑ Lifted
             │   Restaurant    │    -8px
             │   Card Content  │  ↑ Darker
             └─────────────────┘    Shadow
```

### Input States:
```
Normal:      ┌─────────────────────┐
             │ [Enter your name]   │

Focus:       ┌═════════════════════┐
             │ [Enter your name]   │  Blue Border
             └═════════════════════┘

Filled:      ┌─────────────────────┐
             │ John Doe            │
             └─────────────────────┘
```

---

## 📱 Responsive Breakpoints

```
Mobile (< 768px):
├─ 1 column layout
├─ Full-width cards
├─ Stacked form
└─ Touch-optimized

Tablet (768px - 1024px):
├─ 2-3 column grid
├─ Medium cards
├─ Optimized spacing
└─ Balanced layout

Desktop (> 1024px):
├─ 3-4 column grid
├─ Large cards
├─ Comfortable spacing
└─ Full features

```

---

## 🎬 Animation Timings

```
Card Hover:        0.3s ease (translateY -8px)
Button Hover:      0.3s ease (color/shadow change)
Form Input Focus:  0.3s ease (border-color change)
Navigation:        Instant (React Router)
```

---

## 🏗️ Component Structure

```
App
├── Header
│   ├── Logo & Brand
│   ├── Navigation Links
│   └── Cart Badge
│
├── Routes
│   ├── Home
│   │   ├── Banner
│   │   └── Restaurant Cards Grid
│   │
│   ├── RestaurantDetail (/:restaurantId)
│   │   ├── Back Button
│   │   ├── Restaurant Header
│   │   └── Menu Items Grid
│   │
│   ├── OrderNow (/order)
│   │   ├── Order Summary
│   │   └── Order Form
│   │
│   └── Cart (/cart)
│       ├── Cart Items List
│       └── Order Summary
│
└── Footer (optional)
```

