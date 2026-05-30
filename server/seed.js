const mysql = require("mysql2/promise");

// Database configuration
const dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
  database: "restaurantdata",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

// Restaurant data to seed
const restaurantsData = [
  {
    id: 1,
    name: "Pizza Paradise",
    cuisine: "Italian",
    rating: 4.8,
    deliveryTime: "30-40 min",
    deliveryFee: "$2.99",
    image: "/images/pizza.jpg",
    badge: "New",
    description: "Authentic Italian pizzas and pastas",
    menu: [
      {
        id: 101,
        name: "Margherita Pizza",
        price: 12.99,
        description: "Classic pizza with tomato, mozzarella, and basil",
        image: "/images/margherita_pizza.jpg",
        badge: "New",
      },
      {
        id: 102,
        name: "Pepperoni Pizza",
        price: 14.99,
        description: "Delicious pizza with pepperoni",
        image: "/images/pizza.jpg",
      },
      {
        id: 103,
        name: "Pasta Carbonara",
        price: 13.99,
        description: "Creamy pasta with bacon and parmesan",
        image: "/images/pasta_carbonara.jpg",
      },
      {
        id: 104,
        name: "Garlic Bread",
        price: 5.99,
        description: "Crispy garlic bread",
        image: "/images/garlic_bread.jpg",
      },
    ],
  },
  {
    id: 2,
    name: "Burger Bliss",
    cuisine: "American",
    rating: 4.6,
    deliveryTime: "25-35 min",
    deliveryFee: "$1.99",
    image: "/images/burger.jpg",
    badge: "New",
    description: "Fresh burgers and fries",
    menu: [
      {
        id: 201,
        name: "Classic Burger",
        price: 9.99,
        description: "Juicy beef patty with lettuce and tomato",
        image: "/images/classic_burger.jpg",
      },
      {
        id: 202,
        name: "Cheese Burger",
        price: 10.99,
        description: "Classic burger with melted cheese",
        image: "/images/cheese_burger.jpg",
      },
      {
        id: 203,
        name: "French Fries",
        price: 4.99,
        description: "Golden crispy fries",
        image: "/images/french_fries.jpg",
      },
      {
        id: 204,
        name: "Chicken Burger",
        price: 10.99,
        description: "Crispy chicken breast burger",
        image: "/images/chicken_burger.jpg",
      },
    ],
  },
  {
    id: 3,
    name: "Sushi Supreme",
    cuisine: "Japanese",
    rating: 4.9,
    deliveryTime: "35-45 min",
    deliveryFee: "$3.99",
    image: "/images/sushi.jpg",
    badge: "New",
    description: "Fresh sushi and Japanese cuisine",
    menu: [
      {
        id: 301,
        name: "California Roll",
        price: 11.99,
        description: "Sushi roll with crab, avocado, and cucumber",
        image: "/images/california_roll.jpg",
        
      },
      {
        id: 302,
        name: "Spicy Tuna Roll",
        price: 12.99,
        description: "Sushi roll with spicy tuna",
        image: "/images/spicy_tuna_roll.jpg",
      },
      {
        id: 303,
        name: "Salmon Nigiri",
        price: 13.99,
        description: "Fresh salmon nigiri sushi",
        image: "/images/salmon_nigiri.jpg",
      },
      {
        id: 304,
        name: "Miso Soup",
        price: 3.99,
        description: "Traditional miso soup",
        image: "/images/miso_soup.jpg",
      },
    ],
  },
  {
    id: 4,
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.7,
    deliveryTime: "20-30 min",
    deliveryFee: "$1.49",
    image: "/images/taco_fiesta.jpg",
    badge: "New",
    description: "Delicious Mexican street food",
    menu: [
      {
        id: 401,
        name: "Beef Tacos",
        price: 8.99,
        description: "Three delicious beef tacos",
        image: "/images/beef_tacos.jpg",
      },
      {
        id: 402,
        name: "Chicken Enchiladas",
        price: 11.99,
        description: "Three cheese enchiladas with chicken",
        image: "/images/chicken_enchiladas.jpg",
      },
      {
        id: 403,
        name: "Guacamole & Chips",
        price: 6.99,
        description: "Fresh guacamole with tortilla chips",
        image: "/images/guacamole_chips.jpg",
      },
      {
        id: 404,
        name: "Burrito",
        price: 9.99,
        description: "Large burrito filled with rice and beans",
        image: "/images/burrito.jpg",
      },
    ],
  },
  {
    id: 5,
    name: "Dragon Work",
    cuisine: "Chinese",
    rating: 4.5,
    deliveryTime: "30-40 min",
    deliveryFee: "$2.49",
    image: "/images/fork.jpg",
    badge: "New",
    description: "Authentic Chinese dishes",
    menu: [
      {
        id: 501,
        name: "Kung Pao Chicken",
        price: 10.99,
        description: "Spicy chicken with peanuts",
        image: "/images/kung_pao_chicken.jpg",
      },
      {
        id: 502,
        name: "Fried Rice",
        price: 8.99,
        description: "Delicious fried rice with vegetables",
        image: "/images/fried_rice.jpg",
      },
      {
        id: 503,
        name: "Lo Mein Noodles",
        price: 9.99,
        description: "Stir-fried noodles with vegetables",
        image: "/images/lo_mein_noodles.jpg",
      },
      {
        id: 504,
        name: "Spring Rolls",
        price: 5.99,
        description: "Crispy spring rolls",
        image: "/images/spring_rolls.jpg",
      },
    ],
  },
  {
    id: 6,
    name: "Momo",
    cuisine: "Nepalese",
    rating: 4.8,
    deliveryTime: "30-40 min",
    deliveryFee: "$2.99",
    image: "/images/veg_momo.jpg",
    badge: "New",
    description: "Authentic Nepalese momo",
    menu: [
      {
        id: 601,
        name: "Veg momo",
        price: 12.99,
        description: "Classic vg momo,steamed to perfection with savory flavors",
        image: "/images/veg_momo.jpg",
      },
      {
        id: 602,
        name: "chicken momo",
        price: 14,
        description: "Classic chicken momo,steamed to perfection with savory flavors",
        image: "/images/chicken_momo.jpg",
      },
      {
        id: 603,
        name: "veg c momo",
        price: 13.5,
        description: "Juicy veg momo,filled with tender seasoned veg and steamed to perfection. Served hot and delicious!",
        image: "/images/veg_c_momo.jpg",
      },
      {
        id: 604,
        name: "chicken c momo",
        price: 16,
        description: "Juicy chicken momo,filled with tender seasoned chicken and steamed to perfection. Served hot and delicious!",
        image: "/images/chicken_c_momo.jpg",
      },
    ],
  },
];

async function seedDatabase() {
  let connection;
  try {
    console.log("🔄 Connecting to database...");
    connection = await mysql.createConnection(dbConfig);
    console.log("✅ Connected to MySQL database");

    // Clear existing data
    console.log("🗑️  Clearing existing data...");
    await connection.query("DELETE FROM menu");
    await connection.query("DELETE FROM restaurants");
    await connection.query("ALTER TABLE restaurants AUTO_INCREMENT = 1");
    await connection.query("ALTER TABLE menu AUTO_INCREMENT = 1");
    console.log("✅ Tables cleared");

    // Insert restaurants and their menus
    console.log("📝 Seeding restaurants and menu data...");
    let restaurantCount = 0;
    let menuItemCount = 0;

    for (const restaurant of restaurantsData) {
      // Insert restaurant
      const restaurantQuery = `
        INSERT INTO restaurants 
        (id, name, cuisine, rating, deliveryTime, deliveryFee, image, badge, description) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      await connection.query(restaurantQuery, [
        restaurant.id,
        restaurant.name,
        restaurant.cuisine,
        restaurant.rating,
        restaurant.deliveryTime,
        restaurant.deliveryFee,
        restaurant.image,
        restaurant.badge,
        restaurant.description,
      ]);

      restaurantCount++;
      console.log(`  ✓ Added restaurant: ${restaurant.name}`);

      // Insert menu items for this restaurant
      for (const menuItem of restaurant.menu) {
        const menuQuery = `
          INSERT INTO menu 
          (id, restaurant_id, name, price, description, image, badge) 
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        await connection.query(menuQuery, [
          menuItem.id,
          restaurant.id,
          menuItem.name,
          menuItem.price,
          menuItem.description,
          menuItem.image,
          menuItem.badge || null,
        ]);

        menuItemCount++;
      }

      console.log(
        `    └─ Added ${restaurant.menu.length} menu items`
      );
    }

    console.log("\n✅ Database seeding completed successfully!");
    console.log(`📊 Stats:`);
    console.log(`   • Restaurants: ${restaurantCount}`);
    console.log(`   • Menu items: ${menuItemCount}`);
    console.log(`   • Total: ${restaurantCount + menuItemCount} records`);

    // Verify data
    const [restaurants] = await connection.query(
      "SELECT COUNT(*) as count FROM restaurants"
    );
    const [menuItems] = await connection.query(
      "SELECT COUNT(*) as count FROM menu"
    );

    console.log("\n🔍 Verification:");
    console.log(`   • Restaurants in DB: ${restaurants[0].count}`);
    console.log(`   • Menu items in DB: ${menuItems[0].count}`);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log("\n🔌 Connection closed");
    }
  }
}

// Run seed if executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
