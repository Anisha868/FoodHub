-- ============================================
-- SEED DATA FOR RESTAURANT DATABASE
-- Inserts all 6 restaurants with their menu items
-- ============================================

-- 1. PIZZA PARADISE
INSERT INTO restaurants (id, name, cuisine, rating, deliveryTime, deliveryFee, image, badge, description) 
VALUES (1, 'Pizza Paradise', 'Italian', 4.8, '30-40 min', '$2.99', '/images/pizza.jpg', 'New', 'Authentic Italian pizzas and pastas');

INSERT INTO menu (id, restaurant_id, name, price, description, image, badge) VALUES 
(101, 1, 'Margherita Pizza', 12.99, 'Classic pizza with tomato, mozzarella, and basil', 'https://picsum.photos/seed/marginherita-pizza/400/300', 'New'),
(102, 1, 'Pepperoni Pizza', 14.99, 'Delicious pizza with pepperoni and fresh toppings', 'https://picsum.photos/seed/pepperoni-pizza/400/300', NULL),
(103, 1, 'Pasta Carbonara', 13.99, 'Creamy pasta with bacon and parmesan cheese', 'https://picsum.photos/seed/pasta-carbonara/400/300', NULL),
(104, 1, 'Garlic Bread', 5.99, 'Crispy garlic bread with herbs', 'https://picsum.photos/seed/garlic-bread/400/300', NULL);

-- 2. BURGER BLISS
INSERT INTO restaurants (id, name, cuisine, rating, deliveryTime, deliveryFee, image, badge, description) 
VALUES (2, 'Burger Bliss', 'American', 4.6, '25-35 min', '$1.99', '/images/burger.jpg', NULL, 'Fresh burgers and fries');

INSERT INTO menu (id, restaurant_id, name, price, description, image, badge) VALUES 
(201, 2, 'Classic Burger', 9.99, 'Juicy beef patty with lettuce and tomato', 'https://picsum.photos/seed/classic-burger/400/300', NULL),
(202, 2, 'Cheese Burger', 10.99, 'Classic burger with melted cheddar cheese', 'https://picsum.photos/seed/cheese-burger/400/300', NULL),
(203, 2, 'French Fries', 4.99, 'Golden crispy seasoned fries', 'https://picsum.photos/seed/french-fries/400/300', NULL),
(204, 2, 'Chicken Burger', 10.99, 'Crispy chicken breast burger with sauce', 'https://picsum.photos/seed/chicken-burger/400/300', NULL);

-- 3. SUSHI SUPREME
INSERT INTO restaurants (id, name, cuisine, rating, deliveryTime, deliveryFee, image, badge, description) 
VALUES (3, 'Sushi Supreme', 'Japanese', 4.9, '35-45 min', '$3.99', '/images/sushi.jpg', 'New', 'Fresh sushi and Japanese cuisine');

INSERT INTO menu (id, restaurant_id, name, price, description, image, badge) VALUES 
(301, 3, 'California Roll', 11.99, 'Sushi roll with crab, avocado, and cucumber', 'https://picsum.photos/seed/california-roll/400/300', NULL),
(302, 3, 'Spicy Tuna Roll', 12.99, 'Sushi roll with spicy tuna and jalapeño', 'https://picsum.photos/seed/spicy-tuna-roll/400/300', NULL),
(303, 3, 'Salmon Nigiri', 13.99, 'Fresh salmon nigiri sushi with wasabi', 'https://picsum.photos/seed/salmon-nigiri/400/300', NULL),
(304, 3, 'Miso Soup', 3.99, 'Traditional miso soup with tofu and seaweed', 'https://picsum.photos/seed/miso-soup/400/300', NULL);

-- 4. TACO FIESTA
INSERT INTO restaurants (id, name, cuisine, rating, deliveryTime, deliveryFee, image, badge, description) 
VALUES (4, 'Taco Fiesta', 'Mexican', 4.7, '20-30 min', '$1.49', '/images/taco fiesta.jpg', 'New', 'Delicious Mexican street food');

INSERT INTO menu (id, restaurant_id, name, price, description, image, badge) VALUES 
(401, 4, 'Beef Tacos', 8.99, 'Three delicious beef tacos with fresh toppings', 'https://picsum.photos/seed/beef-tacos/400/300', NULL),
(402, 4, 'Chicken Enchiladas', 11.99, 'Three cheese enchiladas with tender chicken', 'https://picsum.photos/seed/chicken-enchiladas/400/300', NULL),
(403, 4, 'Guacamole & Chips', 6.99, 'Fresh guacamole with crispy tortilla chips', 'https://picsum.photos/seed/guacamole-chips/400/300', NULL),
(404, 4, 'Burrito', 9.99, 'Large burrito filled with rice, beans and meat', 'https://picsum.photos/seed/burrito/400/300', NULL);

-- 5. DRAGON WORK
INSERT INTO restaurants (id, name, cuisine, rating, deliveryTime, deliveryFee, image, badge, description) 
VALUES (5, 'Dragon Work', 'Chinese', 4.5, '30-40 min', '$2.49', '/images/pizza.jpg', 'New', 'Authentic Chinese dishes');

INSERT INTO menu (id, restaurant_id, name, price, description, image, badge) VALUES 
(501, 5, 'Kung Pao Chicken', 10.99, 'Spicy chicken with peanuts and vegetables', 'https://picsum.photos/seed/kung-pao-chicken/400/300', NULL),
(502, 5, 'Fried Rice', 8.99, 'Delicious fried rice with vegetables and egg', 'https://picsum.photos/seed/fried-rice/400/300', NULL),
(503, 5, 'Lo Mein Noodles', 9.99, 'Stir-fried noodles with chicken and veggies', 'https://picsum.photos/seed/lo-mein-noodles/400/300', NULL),
(504, 5, 'Spring Rolls', 5.99, 'Crispy golden spring rolls with dipping sauce', 'https://picsum.photos/seed/spring-rolls/400/300', NULL);

-- 6. MOMO
INSERT INTO restaurants (id, name, cuisine, rating, deliveryTime, deliveryFee, image, badge, description) 
VALUES (6, 'Momo', 'Nepalese', 4.8, '30-40 min', '$2.99', '/images/momo.jpg', 'New', 'Authentic Nepalese momo');

INSERT INTO menu (id, restaurant_id, name, price, description, image, badge) VALUES 
(601, 6, 'Veg Momo', 12.99, 'Classic vegetable momo, steamed to perfection', 'https://picsum.photos/seed/veg-momo/400/300', NULL),
(602, 6, 'Chicken Momo', 14.00, 'Classic chicken momo, steamed with savory flavor', 'https://picsum.photos/seed/chicken-momo/400/300', NULL),
(603, 6, 'Veg C Momo', 13.50, 'Juicy vegetable momo with crispy exterior', 'https://picsum.photos/seed/veg-c-momo/400/300', NULL),
(604, 6, 'Chicken C Momo', 16.00, 'Juicy chicken momo, crispy and delicious', 'https://picsum.photos/seed/chicken-c-momo/400/300', NULL);

-- ============================================
-- Verify data insertion
-- ============================================
-- SELECT COUNT(*) as total_restaurants FROM restaurants;
-- SELECT COUNT(*) as total_menu_items FROM menu;
-- SELECT r.name, COUNT(m.id) as menu_count FROM restaurants r LEFT JOIN menu m ON r.id = m.restaurant_id GROUP BY r.id, r.name;
