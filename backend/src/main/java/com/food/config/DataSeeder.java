package com.food.config;

import com.food.entity.*;
import com.food.repositories.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RestaurantRepository restaurantRepository;
    private final MenuRepository menuRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;

    public DataSeeder(UserRepository userRepository,
                      RestaurantRepository restaurantRepository,
                      MenuRepository menuRepository,
                      OrderRepository orderRepository,
                      OrderItemRepository orderItemRepository) {
        this.userRepository = userRepository;
        this.restaurantRepository = restaurantRepository;
        this.menuRepository = menuRepository;
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        System.out.println("[DataSeeder] Seeding comprehensive initial data...");
        
        // Clear existing data in correct order
        orderItemRepository.deleteAll();
        orderRepository.deleteAll();
        menuRepository.deleteAll();
        restaurantRepository.deleteAll();

        // Create admin user for restaurants
        User admin = userRepository.findByEmail("admin@foodhub.com");
        if (admin == null) {
            admin = new User("Admin", "admin123", "admin@foodhub.com", 9000000000L, "FoodHub HQ, Bangalore");
            admin = userRepository.save(admin);
        }

        // ── RESTAURANTS ──────────────────────────────────────────────────────────
        Restaurant r1 = restaurantRepository.save(new Restaurant("Spice Garden", "North Indian", "25-35 min", "MG Road, Bangalore", "4.5", true, "/assets/restaurants/spice_garden.png", admin, Category.VEG));
        Restaurant r2 = restaurantRepository.save(new Restaurant("Dragon Palace", "Chinese", "30-40 min", "Linking Rd, Mumbai", "4.3", true, "/assets/restaurants/dragon_palace.png", admin, Category.CHINESE));
        Restaurant r3 = restaurantRepository.save(new Restaurant("Burger Barn", "Fast Food", "15-25 min", "Connaught Place, Delhi", "4.6", true, "/assets/restaurants/burger_barn.png", admin, Category.FAST_FOOD));
        Restaurant r4 = restaurantRepository.save(new Restaurant("The Coffee House", "Cafe & Snacks", "20-30 min", "Park Street, Kolkata", "4.7", true, "/assets/restaurants/the_coffee_house.png", admin, Category.CAFE));
        Restaurant r5 = restaurantRepository.save(new Restaurant("Sweet Delights", "Desserts & Bakery", "20-30 min", "Brigade Rd, Bangalore", "4.4", true, "/assets/restaurants/sweet_delights.png", admin, Category.DESSERT));
        Restaurant r6 = restaurantRepository.save(new Restaurant("Tandoor Nights", "Mughlai & Grills", "30-45 min", "FC Road, Pune", "4.8", true, "/assets/restaurants/tandoor_nights.png", admin, Category.NON_VEG));
        Restaurant r7 = restaurantRepository.save(new Restaurant("Meghana Foods", "Andhra Style Biryani", "20-30 min", "Koramangala, Bangalore", "4.6", true, "/assets/restaurants/meghana_foods.png", admin, Category.NON_VEG));
        Restaurant r8 = restaurantRepository.save(new Restaurant("Empire Restaurant", "North Indian & Mughlai", "25-35 min", "Indiranagar, Bangalore", "4.4", true, "/assets/restaurants/empire_restaurant.png", admin, Category.NON_VEG));
        Restaurant r9 = restaurantRepository.save(new Restaurant("Truffles", "American & Burgers", "30-40 min", "St. Marks Road, Bangalore", "4.7", true, "/assets/restaurants/truffles.png", admin, Category.FAST_FOOD));
        Restaurant r10 = restaurantRepository.save(new Restaurant("Leon Grill", "Burgers & Grills", "20-30 min", "HSR Layout, Bangalore", "4.5", true, "/assets/restaurants/leon_grill.png", admin, Category.FAST_FOOD));
        Restaurant r11 = restaurantRepository.save(new Restaurant("Beijing Bites", "Chinese", "25-35 min", "Jayanagar, Bangalore", "4.2", true, "/assets/restaurants/beijing_bites.png", admin, Category.CHINESE));
        Restaurant r12 = restaurantRepository.save(new Restaurant("California Burrito", "Mexican", "20-30 min", "Malleshwaram, Bangalore", "4.3", true, "/assets/restaurants/california_burrito.png", admin, Category.FAST_FOOD));
        Restaurant r13 = restaurantRepository.save(new Restaurant("Anand Sweets", "Sweets & Snacks", "15-25 min", "Commercial Street, Bangalore", "4.6", true, "/assets/restaurants/anand_sweets.png", admin, Category.VEG));
        Restaurant r14 = restaurantRepository.save(new Restaurant("A2B", "South Indian", "15-25 min", "BTM Layout, Bangalore", "4.4", true, "/assets/restaurants/a2b.png", admin, Category.VEG));
        Restaurant r15 = restaurantRepository.save(new Restaurant("Corner House", "Ice Cream & Desserts", "10-20 min", "Lavelle Road, Bangalore", "4.8", true, "/assets/restaurants/corner_house.png", admin, Category.DESSERT));
        Restaurant r16 = restaurantRepository.save(new Restaurant("Brahmin's Coffee Bar", "South Indian Breakfast", "10-20 min", "Basavanagudi, Bangalore", "4.9", true, "/assets/restaurants/brahmins_coffee_bar.png", admin, Category.VEG));
        Restaurant r17 = restaurantRepository.save(new Restaurant("Nagarjuna", "Andhra Meals", "25-35 min", "Residency Road, Bangalore", "4.5", true, "/assets/restaurants/nagarjuna.png", admin, Category.NON_VEG));
        Restaurant r18 = restaurantRepository.save(new Restaurant("CTR Bengaluru", "South Indian", "15-25 min", "Malleshwaram, Bangalore", "4.8", true, "/assets/restaurants/ctr_bengaluru.png", admin, Category.VEG));
        Restaurant r19 = restaurantRepository.save(new Restaurant("Kanti Sweets", "Sweets & Savories", "15-25 min", "Rajajinagar, Bangalore", "4.5", true, "/assets/restaurants/kanti_sweets.png", admin, Category.VEG));
        Restaurant r20 = restaurantRepository.save(new Restaurant("Cafe Coffee Day", "Cafe & Beverages", "15-25 min", "MG Road, Bangalore", "4.1", true, "/assets/restaurants/cafe_coffee_day.png", admin, Category.CAFE));
        Restaurant r21 = restaurantRepository.save(new Restaurant("MTR", "Traditional South Indian", "20-30 min", "Lalbagh Road, Bangalore", "4.7", true, "/assets/restaurants/mtr.png", admin, Category.VEG));
        Restaurant r22 = restaurantRepository.save(new Restaurant("Glen's Bakehouse", "Bakery & Desserts", "20-30 min", "Indiranagar, Bangalore", "4.6", true, "/assets/restaurants/glens_bakehouse.png", admin, Category.BAKERY));

        // ── MENUS ────────────────────────────────────────────────────────────────

        // Spice Garden (8 items)
        menuRepository.saveAll(List.of(
            new Menu("Samosa Chaat", "Crispy samosas topped with chutney & yogurt", 120, true, "/assets/menu/spice_garden_samosa_chaat.png", r1, MenuCategory.APPETIZERS),
            new Menu("Veg Spring Rolls", "Crispy rolls stuffed with seasoned vegetables", 140, true, "/assets/menu/spice_garden_veg_spring_rolls.png", r1, MenuCategory.APPETIZERS),
            new Menu("Paneer Butter Masala", "Creamy tomato-based paneer curry", 280, true, "/assets/menu/spice_garden_paneer_butter_masala.png", r1, MenuCategory.MAIN_COURSE),
            new Menu("Dal Makhani", "Slow-cooked black lentils with butter and cream", 220, true, "/assets/menu/spice_garden_dal_makhani.png", r1, MenuCategory.MAIN_COURSE),
            new Menu("Veg Biryani", "Fragrant rice with vegetables & spices", 260, true, "/assets/menu/spice_garden_veg_biryani.png", r1, MenuCategory.MAIN_COURSE),
            new Menu("Gulab Jamun", "Soft milk dumplings in sugar syrup", 100, true, "/assets/menu/spice_garden_gulab_jamun.png", r1, MenuCategory.DESSERTS),
            new Menu("Mango Lassi", "Refreshing yogurt-based mango drink", 80, true, "/assets/menu/spice_garden_mango_lassi.png", r1, MenuCategory.BEVERAGES),
            new Menu("Green Tea", "Freshly brewed green tea", 60, true, "/assets/menu/spice_garden_green_tea.png", r1, MenuCategory.BEVERAGES)
        ));

        // Dragon Palace (7 items)
        menuRepository.saveAll(List.of(
            new Menu("Veg Spring Rolls", "Crispy Chinese spring rolls", 140, true, "/assets/menu/dragon_palace_veg_spring_rolls.png", r2, MenuCategory.APPETIZERS),
            new Menu("Fried Momos", "Golden crispy dumplings", 180, true, "/assets/menu/dragon_palace_fried_momos.png", r2, MenuCategory.APPETIZERS),
            new Menu("Hakka Noodles", "Stir-fried vegetable noodles", 220, true, "/assets/menu/dragon_palace_hakka_noodles.png", r2, MenuCategory.MAIN_COURSE),
            new Menu("Schezwan Noodles", "Spicy Indo-Chinese noodles", 230, true, "/assets/menu/dragon_palace_schezwan_noodles.png", r2, MenuCategory.MAIN_COURSE),
            new Menu("Chicken Fried Rice", "Wok-tossed chicken fried rice", 240, true, "/assets/menu/dragon_palace_chicken_fried_rice.png", r2, MenuCategory.MAIN_COURSE),
            new Menu("Kulfi", "Traditional Indian frozen dessert", 100, true, "/assets/menu/dragon_palace_kulfi.png", r2, MenuCategory.DESSERTS),
            new Menu("Green Tea", "Refreshing hot tea", 60, true, "/assets/menu/dragon_palace_green_tea.png", r2, MenuCategory.BEVERAGES)
        ));

        // Burger Barn (8 items)
        menuRepository.saveAll(List.of(
            new Menu("Loaded Fries", "Fries with cheese & jalapeños", 160, true, "/assets/menu/burger_barn_loaded_fries.png", r3, MenuCategory.APPETIZERS),
            new Menu("Onion Rings", "Crispy battered onion rings", 120, true, "/assets/menu/burger_barn_onion_rings.png", r3, MenuCategory.APPETIZERS),
            new Menu("Classic Beef Burger", "Juicy beef burger with fresh veggies", 280, true, "/assets/menu/burger_barn_classic_beef_burger.png", r3, MenuCategory.MAIN_COURSE),
            new Menu("Crispy Chicken Burger", "Crunchy chicken fillet burger", 260, true, "/assets/menu/burger_barn_crispy_chicken_burger.png", r3, MenuCategory.MAIN_COURSE),
            new Menu("Double Cheese Burger", "Burger with double cheese and patties", 320, true, "/assets/menu/burger_barn_double_cheese_burger.png", r3, MenuCategory.MAIN_COURSE),
            new Menu("Brownie Sundae", "Warm brownie with vanilla ice cream", 180, true, "/assets/menu/burger_barn_brownie_sundae.png", r3, MenuCategory.DESSERTS),
            new Menu("Chocolate Milkshake", "Rich blended chocolate shake", 140, true, "/assets/menu/burger_barn_chocolate_milkshake.png", r3, MenuCategory.BEVERAGES),
            new Menu("Oreo Shake", "Creamy Oreo cookie shake", 150, true, "/assets/menu/burger_barn_oreo_shake.png", r3, MenuCategory.BEVERAGES)
        ));

        // The Coffee House (7 items)
        menuRepository.saveAll(List.of(
            new Menu("Avocado Toast", "Toasted bread with fresh avocado", 220, true, "/assets/menu/the_coffee_house_avocado_toast.png", r4, MenuCategory.APPETIZERS),
            new Menu("Club Sandwich", "Layered vegetable & cheese sandwich", 180, true, "/assets/menu/the_coffee_house_club_sandwich.png", r4, MenuCategory.APPETIZERS),
            new Menu("Alfredo Pasta", "Creamy white sauce pasta", 260, true, "/assets/menu/the_coffee_house_alfredo_pasta.png", r4, MenuCategory.MAIN_COURSE),
            new Menu("White Sauce Pasta", "Pasta in rich béchamel sauce", 240, true, "/assets/menu/the_coffee_house_white_sauce_pasta.png", r4, MenuCategory.MAIN_COURSE),
            new Menu("Chocolate Lava Cake", "Molten chocolate center cake", 150, true, "/assets/menu/the_coffee_house_chocolate_lava_cake.png", r4, MenuCategory.DESSERTS),
            new Menu("Cappuccino", "Classic frothy coffee", 120, true, "/assets/menu/the_coffee_house_cappuccino.png", r4, MenuCategory.BEVERAGES),
            new Menu("Cold Brew Coffee", "Smooth chilled coffee", 140, true, "/assets/menu/the_coffee_house_cold_brew_coffee.png", r4, MenuCategory.BEVERAGES)
        ));

        // Sweet Delights (6 items)
        menuRepository.saveAll(List.of(
            new Menu("French Macarons", "Assorted colorful sweet macarons", 250, true, "/assets/menu/sweet_delights_french_macarons.png", r5, MenuCategory.DESSERTS),
            new Menu("Cheesecake", "Classic New York style cheesecake", 220, true, "/assets/menu/sweet_delights_cheesecake.png", r5, MenuCategory.DESSERTS),
            new Menu("Tiramisu", "Italian coffee-flavored dessert", 240, true, "/assets/menu/sweet_delights_tiramisu.png", r5, MenuCategory.DESSERTS),
            new Menu("Chocolate Cake Slice", "Moist chocolate layer cake slice", 120, true, "/assets/menu/sweet_delights_chocolate_cake_slice.png", r5, MenuCategory.DESSERTS),
            new Menu("Brownie Box", "Box of fudgy chocolate brownies", 350, true, "/assets/menu/sweet_delights_brownie_box.png", r5, MenuCategory.DESSERTS),
            new Menu("Hot Chocolate", "Rich creamy warm chocolate", 140, true, "/assets/menu/sweet_delights_hot_chocolate.png", r5, MenuCategory.BEVERAGES)
        ));

        // Tandoor Nights (7 items)
        menuRepository.saveAll(List.of(
            new Menu("Chicken Tikka", "Spiced grilled chicken chunks", 320, true, "/assets/menu/tandoor_nights_chicken_tikka.png", r6, MenuCategory.APPETIZERS),
            new Menu("Seekh Kebab", "Minced meat skewers grilled", 280, true, "/assets/menu/tandoor_nights_seekh_kebab.png", r6, MenuCategory.APPETIZERS),
            new Menu("Butter Chicken", "Rich tomato-based chicken curry", 350, true, "/assets/menu/tandoor_nights_butter_chicken.png", r6, MenuCategory.MAIN_COURSE),
            new Menu("Mutton Biryani", "Aromatic rice with mutton", 420, true, "/assets/menu/tandoor_nights_mutton_biryani.png", r6, MenuCategory.MAIN_COURSE),
            new Menu("Naan Bread", "Fresh flatbread from tandoor", 60, true, "/assets/menu/tandoor_nights_naan_bread.png", r6, MenuCategory.APPETIZERS),
            new Menu("Kulfi", "Traditional frozen Indian treat", 100, true, "/assets/menu/tandoor_nights_kulfi.png", r6, MenuCategory.DESSERTS),
            new Menu("Mango Lassi", "Yogurt-based mango cooler", 90, true, "/assets/menu/tandoor_nights_mango_lassi.png", r6, MenuCategory.BEVERAGES)
        ));

        // Meghana Foods (7 items)
        menuRepository.saveAll(List.of(
            new Menu("Paneer Tikka", "Grilled paneer with spices", 260, true, "/assets/menu/meghana_foods_paneer_tikka.png", r7, MenuCategory.APPETIZERS),
            new Menu("Chicken Tikka", "Andhra style grilled chicken", 320, true, "/assets/menu/meghana_foods_chicken_tikka.png", r7, MenuCategory.APPETIZERS),
            new Menu("Hyderabadi Biryani", "World famous spicy biryani", 350, true, "/assets/menu/meghana_foods_hyderabadi_biryani.png", r7, MenuCategory.MAIN_COURSE),
            new Menu("Egg Biryani", "Biryani with spiced boiled eggs", 280, true, "/assets/menu/meghana_foods_egg_biryani.png", r7, MenuCategory.MAIN_COURSE),
            new Menu("Butter Chicken", "Rich creamy chicken curry", 340, true, "/assets/menu/meghana_foods_butter_chicken.png", r7, MenuCategory.MAIN_COURSE),
            new Menu("Gulab Jamun", "Classic Indian sweet", 100, true, "/assets/menu/meghana_foods_gulab_jamun.png", r7, MenuCategory.DESSERTS),
            new Menu("Cold Coffee", "Refreshing chilled coffee", 120, true, "/assets/menu/meghana_foods_cold_coffee.png", r7, MenuCategory.BEVERAGES)
        ));

        // Empire Restaurant (7 items)
        menuRepository.saveAll(List.of(
            new Menu("Chicken Tikka", "Juicy grilled chicken tikka", 300, true, "/assets/menu/empire_restaurant_chicken_tikka.png", r8, MenuCategory.APPETIZERS),
            new Menu("Fried Momos", "Crispy fried vegetable momos", 160, true, "/assets/menu/empire_restaurant_fried_momos.png", r8, MenuCategory.APPETIZERS),
            new Menu("Grilled Chicken", "Empire's special grilled chicken", 380, true, "/assets/menu/empire_restaurant_grilled_chicken.png", r8, MenuCategory.MAIN_COURSE),
            new Menu("Butter Chicken", "Rich tomato gravy chicken", 350, true, "/assets/menu/empire_restaurant_butter_chicken.png", r8, MenuCategory.MAIN_COURSE),
            new Menu("Chicken Fried Rice", "Wok-tossed flavored rice", 240, true, "/assets/menu/empire_restaurant_chicken_fried_rice.png", r8, MenuCategory.MAIN_COURSE),
            new Menu("Kulfi", "Traditional dessert", 100, true, "/assets/menu/empire_restaurant_kulfi.png", r8, MenuCategory.DESSERTS),
            new Menu("Mojito", "Fresh lime and mint cooler", 120, true, "/assets/menu/empire_restaurant_mojito.png", r8, MenuCategory.BEVERAGES)
        ));

        // Truffles (7 items)
        menuRepository.saveAll(List.of(
            new Menu("Peri Peri Fries", "Spicy seasoned fries", 150, true, "/assets/menu/truffles_peri_peri_fries.png", r9, MenuCategory.APPETIZERS),
            new Menu("Grilled Sandwich", "Cheesy grilled vegetable sandwich", 180, true, "/assets/menu/truffles_grilled_sandwich.png", r9, MenuCategory.APPETIZERS),
            // "Garlic Bread" used truffles_grilled_sandwich.png in old seeder, I'll use it here too but name it Grilled Sandwich
            new Menu("Loaded Burger", "Truffles special loaded burger", 320, true, "/assets/menu/truffles_loaded_burger.png", r9, MenuCategory.MAIN_COURSE),
            new Menu("White Sauce Pasta", "Creamy pasta with herbs", 280, true, "/assets/menu/truffles_white_sauce_pasta.png", r9, MenuCategory.MAIN_COURSE),
            new Menu("Brownie with Icecream", "Warm brownie with vanilla", 190, true, "/assets/menu/truffles_brownie_with_icecream.png", r9, MenuCategory.DESSERTS),
            new Menu("Chocolate Shake", "Rich chocolate milkshake", 160, true, "/assets/menu/truffles_chocolate_shake.png", r9, MenuCategory.BEVERAGES),
            new Menu("Oreo Milkshake", "Creamy Oreo blended shake", 170, true, "/assets/menu/truffles_oreo_milkshake.png", r9, MenuCategory.BEVERAGES)
        ));

        // Leon Grill (7 items)
        menuRepository.saveAll(List.of(
            new Menu("Crispy Fries", "Perfectly salted crispy fries", 130, true, "/assets/menu/leon_grill_crispy_fries.png", r10, MenuCategory.APPETIZERS),
            new Menu("Onion Rings", "Golden fried onion rings", 140, true, "/assets/menu/leon_grill_onion_rings.png", r10, MenuCategory.APPETIZERS),
            new Menu("BBQ Wings", "Smoky BBQ chicken wings", 260, true, "/assets/menu/leon_grill_bbq_wings.png", r10, MenuCategory.APPETIZERS),
            new Menu("Crispy Chicken Burger", "Crunchy chicken burger", 250, true, "/assets/menu/leon_grill_crispy_chicken_burger.png", r10, MenuCategory.MAIN_COURSE),
            new Menu("Grilled Chicken", "Classic healthy grilled chicken", 340, true, "/assets/menu/leon_grill_grilled_chicken.png", r10, MenuCategory.MAIN_COURSE),
            new Menu("Ice Cream Sundae", "Vanilla and chocolate delight", 150, true, "/assets/menu/leon_grill_ice_cream_sundae.png", r10, MenuCategory.DESSERTS),
            new Menu("Mojito", "Refreshing mint mojito", 130, true, "/assets/menu/leon_grill_mojito.jpeg", r10, MenuCategory.BEVERAGES)
        ));

        // Beijing Bites (7 items)
        menuRepository.saveAll(List.of(
            new Menu("Veg Spring Rolls", "Crispy Chinese rolls", 160, true, "/assets/menu/beijing_bites_veg_spring_rolls.png", r11, MenuCategory.APPETIZERS),
            new Menu("Fried Momos", "Golden dumplings with spicy dip", 180, true, "/assets/menu/beijing_bites_fried_momos.png", r11, MenuCategory.APPETIZERS),
            new Menu("Chicken Ramen", "Noodle soup with chicken", 320, true, "/assets/menu/beijing_bites_chicken_ramen.png", r11, MenuCategory.MAIN_COURSE),
            new Menu("Schezwan Noodles", "Spicy vegetable noodles", 240, true, "/assets/menu/beijing_bites_schezwan_noodles.png", r11, MenuCategory.MAIN_COURSE),
            new Menu("Chicken Fried Rice", "Flavored chicken rice", 260, true, "/assets/menu/beijing_bites_chicken_fried_rice.png", r11, MenuCategory.MAIN_COURSE),
            new Menu("Kulfi", "Traditional dessert", 100, true, "/assets/menu/beijing_bites_kulfi.png", r11, MenuCategory.DESSERTS),
            new Menu("Green Tea", "Hot green tea", 60, true, "/assets/menu/beijing_bites_green_tea.png", r11, MenuCategory.BEVERAGES)
        ));

        // California Burrito (6 items)
        menuRepository.saveAll(List.of(
            new Menu("Loaded Fries", "Fries with salsa & cheese", 180, true, "/assets/menu/california_burrito_loaded_fries.png", r12, MenuCategory.APPETIZERS),
            new Menu("Garlic Bread", "Buttery garlic toast", 150, true, "/assets/menu/california_burrito_garlic_bread.png", r12, MenuCategory.APPETIZERS),
            new Menu("Veg Pizza", "Garden fresh vegetable pizza", 320, true, "/assets/menu/california_burrito_veg_pizza.png", r12, MenuCategory.MAIN_COURSE),
            new Menu("Margherita Pizza", "Classic cheese pizza", 280, true, "/assets/menu/california_burrito_margherita_pizza.png", r12, MenuCategory.MAIN_COURSE),
            new Menu("Brownie Sundae", "Fudgy brownie with ice cream", 190, true, "/assets/menu/california_burrito_brownie_sundae.png", r12, MenuCategory.DESSERTS),
            new Menu("Mojito", "Lime and mint cooler", 130, true, "/assets/menu/california_burrito_mojito.png", r12, MenuCategory.BEVERAGES)
        ));

        // Anand Sweets (6 items)
        menuRepository.saveAll(List.of(
            new Menu("Samosa Chaat", "Famous street style samosa", 110, true, "/assets/menu/anand_sweets_samosa_chaat.png", r13, MenuCategory.APPETIZERS),
            new Menu("Gulab Jamun", "Soft and sweet dessert", 90, true, "/assets/menu/anand_sweets_gulab_jamun.png", r13, MenuCategory.DESSERTS),
            new Menu("Red Velvet Cake", "Moist red velvet slice", 140, true, "/assets/menu/anand_sweets_red_velvet_cake.png", r13, MenuCategory.DESSERTS),
            new Menu("Black Forest Cake", "Classic chocolate cherry cake", 130, true, "/assets/menu/anand_sweets_black_forest_cake.png", r13, MenuCategory.DESSERTS),
            new Menu("Cheesecake", "New York style cheesecake", 220, true, "/assets/menu/anand_sweets_cheesecake.png", r13, MenuCategory.DESSERTS),
            new Menu("Masala Chai", "Hot spiced Indian tea", 50, true, "/assets/menu/anand_sweets_masala_chai.png", r13, MenuCategory.BEVERAGES)
        ));

        // A2B (6 items)
        menuRepository.saveAll(List.of(
            new Menu("Veg Spring Rolls", "Crispy snack rolls", 120, true, "/assets/menu/a2b_veg_spring_rolls.jpeg", r14, MenuCategory.APPETIZERS),
            new Menu("Avocado Toast", "Healthy breakfast toast", 180, true, "/assets/menu/a2b_avocado_toast.jpeg", r14, MenuCategory.APPETIZERS),
            new Menu("Paneer Butter Masala", "Rich paneer curry", 260, true, "/assets/menu/a2b_paneer_butter_masala.png", r14, MenuCategory.MAIN_COURSE),
            new Menu("Veg Biryani", "Aromatic vegetable rice", 240, true, "/assets/menu/a2b_veg_biryani.png", r14, MenuCategory.MAIN_COURSE),
            new Menu("Gulab Jamun", "Traditional sweet", 90, true, "/assets/menu/a2b_gulab_jamun.png", r14, MenuCategory.DESSERTS),
            new Menu("Mango Lassi", "Yogurt mango drink", 80, true, "/assets/menu/a2b_mango_lassi.png", r14, MenuCategory.BEVERAGES)
        ));

        // Corner House (6 items)
        menuRepository.saveAll(List.of(
            new Menu("French Macarons", "Sweet colorful cookies", 240, true, "/assets/menu/corner_house_french_macarons.png", r15, MenuCategory.DESSERTS),
            new Menu("Cheesecake", "Creamy dessert slice", 220, true, "/assets/menu/corner_house_cheesecake.png", r15, MenuCategory.DESSERTS),
            new Menu("Blueberry Cheesecake", "Fruity cheesecake", 240, true, "/assets/menu/corner_house_blueberry_cheesecake.png", r15, MenuCategory.DESSERTS),
            new Menu("Brownie Sundae", "Classic chocolate sundae", 200, true, "/assets/menu/corner_house_brownie_sundae.png", r15, MenuCategory.DESSERTS),
            new Menu("Ice Cream Sundae", "Trio of flavors", 180, true, "/assets/menu/corner_house_ice_cream_sundae.png", r15, MenuCategory.DESSERTS),
            new Menu("Oreo Shake", "Crunchy cookie shake", 160, true, "/assets/menu/corner_house_oreo_shake.png", r15, MenuCategory.BEVERAGES)
        ));

        // Brahmin's Coffee Bar (6 items)
        menuRepository.saveAll(List.of(
            new Menu("Club Sandwich", "Morning vegetable sandwich", 140, true, "/assets/menu/brahmins_coffee_bar_club_sandwich.png", r16, MenuCategory.APPETIZERS),
            new Menu("Croissant", "Buttery flaky pastry", 120, true, "/assets/menu/brahmins_coffee_bar_croissant.png", r16, MenuCategory.APPETIZERS),
            new Menu("White Sauce Pasta", "Cheesy morning pasta", 220, true, "/assets/menu/brahmins_coffee_bar_white_sauce_pasta.png", r16, MenuCategory.MAIN_COURSE),
            new Menu("Chocolate Lava Cake", "Warm molten dessert", 150, true, "/assets/menu/brahmins_coffee_bar_chocolate_lava_cake.png", r16, MenuCategory.DESSERTS),
            new Menu("Cappuccino", "Strong filter coffee base", 100, true, "/assets/menu/brahmins_coffee_bar_cappuccino.png", r16, MenuCategory.BEVERAGES),
            new Menu("Masala Chai", "Classic spiced tea", 40, true, "/assets/menu/brahmins_coffee_bar_masala_chai.png", r16, MenuCategory.BEVERAGES)
        ));

        // Nagarjuna (7 items)
        menuRepository.saveAll(List.of(
            new Menu("Chicken Tikka", "Spicy Andhra grilled chicken", 320, true, "/assets/menu/nagarjuna_chicken_tikka.png", r17, MenuCategory.APPETIZERS),
            new Menu("BBQ Wings", "Tangy BBQ chicken wings", 280, true, "/assets/menu/nagarjuna_bbq_wings.png", r17, MenuCategory.APPETIZERS),
            new Menu("Hyderabadi Biryani", "Authentic spicy biryani", 360, true, "/assets/menu/nagarjuna_hyderabadi_biryani.png", r17, MenuCategory.MAIN_COURSE),
            new Menu("Butter Chicken", "Rich gravy chicken", 340, true, "/assets/menu/nagarjuna_butter_chicken.png", r17, MenuCategory.MAIN_COURSE),
            new Menu("Grilled Fish", "Spiced grilled fish fillet", 420, true, "/assets/menu/nagarjuna_grilled_fish.png", r17, MenuCategory.MAIN_COURSE),
            new Menu("Kulfi", "Traditional frozen dessert", 100, true, "/assets/menu/nagarjuna_kulfi.png", r17, MenuCategory.DESSERTS),
            new Menu("Mojito", "Lime mint refresher", 130, true, "/assets/menu/nagarjuna_mojito.png", r17, MenuCategory.BEVERAGES)
        ));

        // CTR Bengaluru (5 items)
        menuRepository.saveAll(List.of(
            new Menu("Samosa Chaat", "Crispy snack with yogurt", 110, true, "/assets/menu/ctr_bengaluru_samosa_chaat.png", r18, MenuCategory.APPETIZERS),
            new Menu("Dal Makhani", "Slow cooked lentils", 220, true, "/assets/menu/ctr_bengaluru_dal_makhani.png", r18, MenuCategory.MAIN_COURSE),
            new Menu("Veg Biryani", "Special vegetable biryani", 240, true, "/assets/menu/ctr_bengaluru_veg_biryani.png", r18, MenuCategory.MAIN_COURSE),
            new Menu("Gulab Jamun", "Sweet dumplings", 90, true, "/assets/menu/ctr_bengaluru_gulab_jamun.png", r18, MenuCategory.DESSERTS),
            new Menu("Masala Chai", "Strong filter tea", 50, true, "/assets/menu/ctr_bengaluru_masala_chai.png", r18, MenuCategory.BEVERAGES)
        ));

        // Kanti Sweets (6 items)
        menuRepository.saveAll(List.of(
            new Menu("French Macarons", "Assorted sweet treats", 220, true, "/assets/menu/kanti_sweets_french_macarons.png", r19, MenuCategory.DESSERTS),
            new Menu("Cheesecake", "Classic dessert slice", 200, true, "/assets/menu/kanti_sweets_cheesecake.png", r19, MenuCategory.DESSERTS),
            new Menu("Red Velvet Cake", "Red velvet delight", 140, true, "/assets/menu/kanti_sweets_red_velvet_cake.png", r19, MenuCategory.DESSERTS),
            new Menu("Black Forest Cake", "Chocolate layered cake", 130, true, "/assets/menu/kanti_sweets_black_forest_cake.png", r19, MenuCategory.DESSERTS),
            new Menu("Cupcakes", "Mini flavored cupcakes", 150, true, "/assets/menu/kanti_sweets_cupcakes.png", r19, MenuCategory.DESSERTS),
            new Menu("Elaichi Tea", "Cardamom flavored tea", 60, true, "/assets/menu/kanti_sweets_elaichi_tea.png", r19, MenuCategory.BEVERAGES)
        ));

        // Cafe Coffee Day (6 items)
        menuRepository.saveAll(List.of(
            new Menu("Avocado Toast", "Healthy cafe breakfast", 190, true, "/assets/menu/cafe_coffee_day_avocado_toast.png", r20, MenuCategory.APPETIZERS),
            new Menu("Garlic Bread", "Warm garlic delight", 140, true, "/assets/menu/cafe_coffee_day_garlic_bread.png", r20, MenuCategory.APPETIZERS),
            new Menu("Alfredo Pasta", "Creamy white pasta", 260, true, "/assets/menu/cafe_coffee_day_alfredo_pasta.png", r20, MenuCategory.MAIN_COURSE),
            new Menu("Chocolate Cake Slice", "Moist chocolate cake", 130, true, "/assets/menu/cafe_coffee_day_chocolate_cake_slice.png", r20, MenuCategory.DESSERTS),
            new Menu("Cappuccino", "Signature CCD coffee", 120, true, "/assets/menu/cafe_coffee_day_cappuccino.png", r20, MenuCategory.BEVERAGES),
            new Menu("Cold Coffee", "Chilled blended coffee", 140, true, "/assets/menu/cafe_coffee_day_cold_coffee.png", r20, MenuCategory.BEVERAGES)
        ));

        // MTR (5 items)
        menuRepository.saveAll(List.of(
            new Menu("Samosa Chaat", "Traditional street snack", 100, true, "/assets/menu/mtr_samosa_chaat.png", r21, MenuCategory.APPETIZERS),
            new Menu("Dal Makhani", "Authentic lentil curry", 200, true, "/assets/menu/mtr_dal_makhani.png", r21, MenuCategory.MAIN_COURSE),
            new Menu("Veg Biryani", "Flavorful vegetable rice", 230, true, "/assets/menu/mtr_veg_biryani.png", r21, MenuCategory.MAIN_COURSE),
            new Menu("Gulab Jamun", "Classic milk sweets", 80, true, "/assets/menu/mtr_gulab_jamun.png", r21, MenuCategory.DESSERTS),
            new Menu("Masala Chai", "Filter spiced tea", 40, true, "/assets/menu/mtr_masala_chai.png", r21, MenuCategory.BEVERAGES)
        ));

        // Glen's Bakehouse (8 items)
        menuRepository.saveAll(List.of(
            new Menu("Croissant", "French buttery pastry", 130, true, "/assets/menu/glens_bakehouse_croissant.png", r22, MenuCategory.APPETIZERS),
            new Menu("French Macarons", "Delicate sweet cookies", 250, true, "/assets/menu/glens_bakehouse_french_macarons.png", r22, MenuCategory.DESSERTS),
            new Menu("Cheesecake", "Rich creamy cheesecake", 220, true, "/assets/menu/glens_bakehouse_cheesecake.png", r22, MenuCategory.DESSERTS),
            new Menu("Red Velvet Cake", "Signature red velvet slice", 150, true, "/assets/menu/glens_bakehouse_red_velvet_cake.png", r22, MenuCategory.DESSERTS),
            new Menu("Black Forest Cake", "Classic chocolate cake", 140, true, "/assets/menu/glens_bakehouse_black_forest_cake.png", r22, MenuCategory.DESSERTS),
            new Menu("Cupcakes", "Assorted flavor cupcakes", 160, true, "/assets/menu/glens_bakehouse_cupcakes.png", r22, MenuCategory.DESSERTS),
            new Menu("Hot Chocolate", "Thick rich hot cocoa", 150, true, "/assets/menu/glens_bakehouse_hot_chocolate.png", r22, MenuCategory.BEVERAGES),
            new Menu("Elaichi Tea", "Hot cardamom tea", 60, true, "/assets/menu/glens_bakehouse_elaichi_tea.png", r22, MenuCategory.BEVERAGES)
        ));

        System.out.println("[DataSeeder] ✅ Full comprehensive seed complete with " + restaurantRepository.count() + " restaurants and " + menuRepository.count() + " menu items.");
    }
}
