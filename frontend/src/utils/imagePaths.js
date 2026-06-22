const restaurantImages = {
  1: "/assets/restaurants/spice_garden.png",
  2: "/assets/restaurants/dragon_palace.png",
  3: "/assets/restaurants/burger_barn.png",
  4: "/assets/restaurants/the_coffee_house.png",
  5: "/assets/restaurants/sweet_delights.png",
  6: "/assets/restaurants/tandoor_nights.png",
  7: "/assets/restaurants/meghana_foods.png",
  8: "/assets/restaurants/empire_restaurant.png",
  9: "/assets/restaurants/truffles.png",
  10: "/assets/restaurants/leon_grill.png",
  11: "/assets/restaurants/beijing_bites.png",
  12: "/assets/restaurants/california_burrito.png",
  13: "/assets/restaurants/anand_sweets.png",
  14: "/assets/restaurants/a2b.png",
  15: "/assets/restaurants/corner_house.png",
  16: "/assets/restaurants/brahmins_coffee_bar.png",
  17: "/assets/restaurants/nagarjuna.png",
  18: "/assets/restaurants/ctr_bengaluru.png",
  19: "/assets/restaurants/kanti_sweets.png",
  20: "/assets/restaurants/cafe_coffee_day.png",
  21: "/assets/restaurants/mtr.png",
  22: "/assets/restaurants/glens_bakehouse.png",
};

const restaurantImagesByName = {
  "spice garden": "/assets/restaurants/spice_garden.png",
  "dragon palace": "/assets/restaurants/dragon_palace.png",
  "burger barn": "/assets/restaurants/burger_barn.png",
  "the coffee house": "/assets/restaurants/the_coffee_house.png",
  "sweet delights": "/assets/restaurants/sweet_delights.png",
  "tandoor nights": "/assets/restaurants/tandoor_nights.png",
  "meghana foods": "/assets/restaurants/meghana_foods.png",
  "empire restaurant": "/assets/restaurants/empire_restaurant.png",
  truffles: "/assets/restaurants/truffles.png",
  "leon grill": "/assets/restaurants/leon_grill.png",
  "beijing bites": "/assets/restaurants/beijing_bites.png",
  "california burrito": "/assets/restaurants/california_burrito.png",
  "anand sweets": "/assets/restaurants/anand_sweets.png",
  a2b: "/assets/restaurants/a2b.png",
  "corner house": "/assets/restaurants/corner_house.png",
  "brahmin's coffee bar": "/assets/restaurants/brahmins_coffee_bar.png",
  nagarjuna: "/assets/restaurants/nagarjuna.png",
  "ctr bengaluru": "/assets/restaurants/ctr_bengaluru.png",
  "kanti sweets": "/assets/restaurants/kanti_sweets.png",
  "cafe coffee day": "/assets/restaurants/cafe_coffee_day.png",
  mtr: "/assets/restaurants/mtr.png",
  "glen's bakehouse": "/assets/restaurants/glens_bakehouse.png",
};

const menuImagesByName = {
  // A2B
  "a2b avocado toast": "/assets/menu/a2b_avocado_toast.jpeg",
  "a2b gulab jamun": "/assets/menu/a2b_gulab_jamun.png",
  "a2b mango lassi": "/assets/menu/a2b_mango_lassi.png",
  "a2b paneer butter masala": "/assets/menu/a2b_paneer_butter_masala.png",
  "a2b veg biryani": "/assets/menu/a2b_veg_biryani.png",
  "a2b veg spring rolls": "/assets/menu/a2b_veg_spring_rolls.jpeg",

  // Anand Sweets
  "anand sweets black forest cake": "/assets/menu/anand_sweets_black_forest_cake.png",
  "anand sweets cheesecake": "/assets/menu/anand_sweets_cheesecake.png",
  "anand sweets gulab jamun": "/assets/menu/anand_sweets_gulab_jamun.png",
  "anand sweets masala chai": "/assets/menu/anand_sweets_masala_chai.png",
  "anand sweets red velvet cake": "/assets/menu/anand_sweets_red_velvet_cake.png",
  "anand sweets samosa chaat": "/assets/menu/anand_sweets_samosa_chaat.png",

  // Beijing Bites
  "beijing bites chicken fried rice": "/assets/menu/beijing_bites_chicken_fried_rice.png",
  "beijing bites chicken ramen": "/assets/menu/beijing_bites_chicken_ramen.png",
  "beijing bites fried momos": "/assets/menu/beijing_bites_fried_momos.png",
  "beijing bites green tea": "/assets/menu/beijing_bites_green_tea.png",
  "beijing bites kulfi": "/assets/menu/beijing_bites_kulfi.png",
  "beijing bites schezwan noodles": "/assets/menu/beijing_bites_schezwan_noodles.png",
  "beijing bites veg spring rolls": "/assets/menu/beijing_bites_veg_spring_rolls.png",

  // Brahmins Coffee Bar
  "brahmins coffee bar cappuccino": "/assets/menu/brahmins_coffee_bar_cappuccino.png",
  "brahmins coffee bar chocolate lava cake": "/assets/menu/brahmins_coffee_bar_chocolate_lava_cake.png",
  "brahmins coffee bar club sandwich": "/assets/menu/brahmins_coffee_bar_club_sandwich.png",
  "brahmins coffee bar croissant": "/assets/menu/brahmins_coffee_bar_croissant.png",
  "brahmins coffee bar masala chai": "/assets/menu/brahmins_coffee_bar_masala_chai.png",
  "brahmins coffee bar white sauce pasta": "/assets/menu/brahmins_coffee_bar_white_sauce_pasta.png",

  // Burger Barn
  "burger barn brownie sundae": "/assets/menu/burger_barn_brownie_sundae.png",
  "burger barn chocolate milkshake": "/assets/menu/burger_barn_chocolate_milkshake.png",
  "burger barn classic beef burger": "/assets/menu/burger_barn_classic_beef_burger.png",
  "burger barn crispy chicken burger": "/assets/menu/burger_barn_crispy_chicken_burger.png",
  "burger barn double cheese burger": "/assets/menu/burger_barn_double_cheese_burger.png",
  "burger barn loaded fries": "/assets/menu/burger_barn_loaded_fries.png",
  "burger barn onion rings": "/assets/menu/burger_barn_onion_rings.png",
  "burger barn oreo shake": "/assets/menu/burger_barn_oreo_shake.png",

  // Cafe Coffee Day
  "cafe coffee day alfredo pasta": "/assets/menu/cafe_coffee_day_alfredo_pasta.png",
  "cafe coffee day avocado toast": "/assets/menu/cafe_coffee_day_avocado_toast.png",
  "cafe coffee day cappuccino": "/assets/menu/cafe_coffee_day_cappuccino.png",
  "cafe coffee day chocolate cake slice": "/assets/menu/cafe_coffee_day_chocolate_cake_slice.png",
  "cafe coffee day cold coffee": "/assets/menu/cafe_coffee_day_cold_coffee.png",
  "cafe coffee day garlic bread": "/assets/menu/cafe_coffee_day_garlic_bread.png",

  // California Burrito
  "california burrito brownie sundae": "/assets/menu/california_burrito_brownie_sundae.png",
  "california burrito garlic bread": "/assets/menu/california_burrito_garlic_bread.png",
  "california burrito loaded fries": "/assets/menu/california_burrito_loaded_fries.png",
  "california burrito margherita pizza": "/assets/menu/california_burrito_margherita_pizza.png",
  "california burrito mojito": "/assets/menu/california_burrito_mojito.png",
  "california burrito veg pizza": "/assets/menu/california_burrito_veg_pizza.png",

  // Corner House
  "corner house blueberry cheesecake": "/assets/menu/corner_house_blueberry_cheesecake.png",
  "corner house brownie sundae": "/assets/menu/corner_house_brownie_sundae.png",
  "corner house cheesecake": "/assets/menu/corner_house_cheesecake.png",
  "corner house french macarons": "/assets/menu/corner_house_french_macarons.png",
  "corner house ice cream sundae": "/assets/menu/corner_house_ice_cream_sundae.png",
  "corner house oreo shake": "/assets/menu/corner_house_oreo_shake.png",

  // CTR Bengaluru
  "ctr bengaluru dal makhani": "/assets/menu/ctr_bengaluru_dal_makhani.png",
  "ctr bengaluru gulab jamun": "/assets/menu/ctr_bengaluru_gulab_jamun.png",
  "ctr bengaluru masala chai": "/assets/menu/ctr_bengaluru_masala_chai.png",
  "ctr bengaluru samosa chaat": "/assets/menu/ctr_bengaluru_samosa_chaat.png",
  "ctr bengaluru veg biryani": "/assets/menu/ctr_bengaluru_veg_biryani.png",

  // Dragon Palace
  "dragon palace chicken fried rice": "/assets/menu/dragon_palace_chicken_fried_rice.png",
  "dragon palace fried momos": "/assets/menu/dragon_palace_fried_momos.png",
  "dragon palace green tea": "/assets/menu/dragon_palace_green_tea.png",
  "dragon palace hakka noodles": "/assets/menu/dragon_palace_hakka_noodles.png",
  "dragon palace kulfi": "/assets/menu/dragon_palace_kulfi.png",
  "dragon palace schezwan noodles": "/assets/menu/dragon_palace_schezwan_noodles.png",
  "dragon palace veg spring rolls": "/assets/menu/dragon_palace_veg_spring_rolls.png",

  // Empire Restaurant
  "empire restaurant butter chicken": "/assets/menu/empire_restaurant_butter_chicken.png",
  "empire restaurant chicken fried rice": "/assets/menu/empire_restaurant_chicken_fried_rice.png",
  "empire restaurant chicken tikka": "/assets/menu/empire_restaurant_chicken_tikka.png",
  "empire restaurant fried momos": "/assets/menu/empire_restaurant_fried_momos.png",
  "empire restaurant grilled chicken": "/assets/menu/empire_restaurant_grilled_chicken.png",
  "empire restaurant kulfi": "/assets/menu/empire_restaurant_kulfi.png",
  "empire restaurant mojito": "/assets/menu/empire_restaurant_mojito.png",

  // Glen's Bakehouse
  "glens bakehouse black forest cake": "/assets/menu/glens_bakehouse_black_forest_cake.png",
  "glens bakehouse cheesecake": "/assets/menu/glens_bakehouse_cheesecake.png",
  "glens bakehouse croissant": "/assets/menu/glens_bakehouse_croissant.png",
  "glens bakehouse cupcakes": "/assets/menu/glens_bakehouse_cupcakes.png",
  "glens bakehouse elaichi tea": "/assets/menu/glens_bakehouse_elaichi_tea.png",
  "glens bakehouse french macarons": "/assets/menu/glens_bakehouse_french_macarons.png",
  "glens bakehouse hot chocolate": "/assets/menu/glens_bakehouse_hot_chocolate.png",
  "glens bakehouse red velvet cake": "/assets/menu/glens_bakehouse_red_velvet_cake.png",

  // Kanti Sweets
  "kanti sweets black forest cake": "/assets/menu/kanti_sweets_black_forest_cake.png",
  "kanti sweets cheesecake": "/assets/menu/kanti_sweets_cheesecake.png",
  "kanti sweets cupcakes": "/assets/menu/kanti_sweets_cupcakes.png",
  "kanti sweets elaichi tea": "/assets/menu/kanti_sweets_elaichi_tea.png",
  "kanti sweets french macarons": "/assets/menu/kanti_sweets_french_macarons.png",
  "kanti sweets red velvet cake": "/assets/menu/kanti_sweets_red_velvet_cake.png",

  // Leon Grill
  "leon grill bbq wings": "/assets/menu/leon_grill_bbq_wings.png",
  "leon grill crispy chicken burger": "/assets/menu/leon_grill_crispy_chicken_burger.png",
  "leon grill crispy fries": "/assets/menu/leon_grill_crispy_fries.png",
  "leon grill grilled chicken": "/assets/menu/leon_grill_grilled_chicken.png",
  "leon grill ice cream sundae": "/assets/menu/leon_grill_ice_cream_sundae.png",
  "leon grill mojito": "/assets/menu/leon_grill_mojito.jpeg",
  "leon grill onion rings": "/assets/menu/leon_grill_onion_rings.png",

  // Meghana Foods
  "meghana foods butter chicken": "/assets/menu/meghana_foods_butter_chicken.png",
  "meghana foods chicken tikka": "/assets/menu/meghana_foods_chicken_tikka.png",
  "meghana foods cold coffee": "/assets/menu/meghana_foods_cold_coffee.png",
  "meghana foods egg biryani": "/assets/menu/meghana_foods_egg_biryani.png",
  "meghana foods gulab jamun": "/assets/menu/meghana_foods_gulab_jamun.png",
  "meghana foods hyderabadi biryani": "/assets/menu/meghana_foods_hyderabadi_biryani.png",
  "meghana foods paneer tikka": "/assets/menu/meghana_foods_paneer_tikka.png",

  // MTR
  "mtr dal makhani": "/assets/menu/mtr_dal_makhani.png",
  "mtr gulab jamun": "/assets/menu/mtr_gulab_jamun.png",
  "mtr masala chai": "/assets/menu/mtr_massala_chai.png",
  "mtr samosa chaat": "/assets/menu/mtr_samosa_chaat.png",
  "mtr veg biryani": "/assets/menu/mtr_veg_biryani.png",

  // Nagarjuna
  "nagarjuna bbq wings": "/assets/menu/nagarjuna_bbq_wings.png",
  "nagarjuna butter chicken": "/assets/menu/nagarjuna_butter_chicken.png",
  "nagarjuna chicken tikka": "/assets/menu/nagarjuna_chicken_tikka.png",
  "nagarjuna grilled fish": "/assets/menu/nagarjuna_grilled_fish.png",
  "nagarjuna hyderabadi biryani": "/assets/menu/nagarjuna_hyderabadi_biryani.png",
  "nagarjuna kulfi": "/assets/menu/nagarjuna_kulfi.png",
  "nagarjuna mojito": "/assets/menu/nagarjuna_mojito.png",

  // Spice Garden
  "spice garden dal makhani": "/assets/menu/spice_garden_dal_makhani.png",
  "spice garden green tea": "/assets/menu/spice_garden_green_tea.png",
  "spice garden gulab jamun": "/assets/menu/spice_garden_gulab_jamun.png",
  "spice garden mango lassi": "/assets/menu/spice_garden_mango_lassi.png",
  "spice garden paneer butter masala": "/assets/menu/spice_garden_paneer_butter_masala.png",
  "spice garden samosa chaat": "/assets/menu/spice_garden_samosa_chaat.png",
  "spice garden veg biryani": "/assets/menu/spice_garden_veg_biryani.png",
  "spice garden veg spring rolls": "/assets/menu/spice_garden_veg_spring_rolls.png",

  // Sweet Delights
  "sweet delights brownie box": "/assets/menu/sweet_delights_brownie_box.png",
  "sweet delights cheesecake": "/assets/menu/sweet_delights_cheesecake.png",
  "sweet delights chocolate cake slice": "/assets/menu/sweet_delights_chocolate_cake_slice.png",
  "sweet delights french macarons": "/assets/menu/sweet_delights_french_macarons.png",
  "sweet delights hot chocolate": "/assets/menu/sweet_delights_hot_chocolate.png",
  "sweet delights tiramisu": "/assets/menu/sweet_delights_tiramisu.png",

  // Tandoor Nights
  "tandoor nights butter chicken": "/assets/menu/tandoor_nights_butter_chicken.png",
  "tandoor nights chicken tikka": "/assets/menu/tandoor_nights_chicken_tikka.png",
  "tandoor nights kulfi": "/assets/menu/tandoor_nights_kulfi.png",
  "tandoor nights mango lassi": "/assets/menu/tandoor_nights_mango_lassi.png",
  "tandoor nights mutton biryani": "/assets/menu/tandoor_nights_mutton_biryani.png",
  "tandoor nights naan bread": "/assets/menu/tandoor_nights_naan_bread.png",
  "tandoor nights seekh kebab": "/assets/menu/tandoor_nights_seekh_kebab.png",

  // The Coffee House
  "the coffee house alfredo pasta": "/assets/menu/the_coffee_house_alfredo_pasta.png",
  "the coffee house avocado toast": "/assets/menu/the_coffee_house_avocado_toast.png",
  "the coffee house cappuccino": "/assets/menu/the_coffee_house_cappuccino.png",
  "the coffee house chocolate lava cake": "/assets/menu/the_coffee_house_chocolate_lava_cake.png",
  "the coffee house club sandwich": "/assets/menu/the_coffee_house_club_sandwich.png",
  "the coffee house cold brew coffee": "/assets/menu/the_coffee_house_cold_brew_coffee.png",
  "the coffee house white sauce pasta": "/assets/menu/the_coffee_house_white_sauce_pasta.png",

  // Truffles
  "truffles brownie with icecream": "/assets/menu/truffles_brownie_with_icecream.png",
  "truffles chocolate shake": "/assets/menu/truffles_chocolate_shake.png",
  "truffles grilled sandwich": "/assets/menu/truffles_grilled_sandwich.png",
  "truffles loaded burger": "/assets/menu/truffles_loaded_burger.png",
  "truffles oreo milkshake": "/assets/menu/truffles_oreo_milkshake.png",
  "truffles peri peri fries": "/assets/menu/truffles_peri_peri_fries.png",
  "truffles white sauce pasta": "/assets/menu/truffles_white_sauce_pasta.png",
};

// Generic mapping for when we only have the item name (no restaurant prefix)
const genericMenuImages = {
  "paneer butter masala": "/assets/menu/spice_garden_paneer_butter_masala.png",
  "dal makhani": "/assets/menu/spice_garden_dal_makhani.png",
  "veg biryani": "/assets/menu/spice_garden_veg_biryani.png",
  "samosa chaat": "/assets/menu/spice_garden_samosa_chaat.png",
  "mango lassi": "/assets/menu/spice_garden_mango_lassi.png",
  "gulab jamun": "/assets/menu/spice_garden_gulab_jamun.png",
  "veg spring rolls": "/assets/menu/spice_garden_veg_spring_rolls.png",
  "green tea": "/assets/menu/spice_garden_green_tea.png",
  "fried momos": "/assets/menu/dragon_palace_fried_momos.png",
  "hakka noodles": "/assets/menu/dragon_palace_hakka_noodles.png",
  "schezwan noodles": "/assets/menu/dragon_palace_schezwan_noodles.png",
  "chicken fried rice": "/assets/menu/dragon_palace_chicken_fried_rice.png",
  kulfi: "/assets/menu/dragon_palace_kulfi.png",
  "loaded fries": "/assets/menu/burger_barn_loaded_fries.png",
  "onion rings": "/assets/menu/burger_barn_onion_rings.png",
  "classic beef burger": "/assets/menu/burger_barn_classic_beef_burger.png",
  "crispy chicken burger": "/assets/menu/burger_barn_crispy_chicken_burger.png",
  "double cheese burger": "/assets/menu/burger_barn_double_cheese_burger.png",
  "brownie sundae": "/assets/menu/burger_barn_brownie_sundae.png",
  "chocolate milkshake": "/assets/menu/burger_barn_chocolate_milkshake.png",
  "oreo shake": "/assets/menu/burger_barn_oreo_shake.png",
  "avocado toast": "/assets/menu/the_coffee_house_avocado_toast.png",
  "club sandwich": "/assets/menu/the_coffee_house_club_sandwich.png",
  "alfredo pasta": "/assets/menu/the_coffee_house_alfredo_pasta.png",
  "white sauce pasta": "/assets/menu/the_coffee_house_white_sauce_pasta.png",
  "chocolate lava cake": "/assets/menu/the_coffee_house_chocolate_lava_cake.png",
  cappuccino: "/assets/menu/the_coffee_house_cappuccino.png",
  "cold brew coffee": "/assets/menu/the_coffee_house_cold_brew_coffee.png",
  "french macarons": "/assets/menu/sweet_delights_french_macarons.png",
  cheesecake: "/assets/menu/sweet_delights_cheesecake.png",
  tiramisu: "/assets/menu/sweet_delights_tiramisu.png",
  "chocolate cake slice": "/assets/menu/sweet_delights_chocolate_cake_slice.png",
  "brownie box": "/assets/menu/sweet_delights_brownie_box.png",
  "hot chocolate": "/assets/menu/sweet_delights_hot_chocolate.png",
  "chicken tikka": "/assets/menu/tandoor_nights_chicken_tikka.png",
  "seekh kebab": "/assets/menu/tandoor_nights_seekh_kebab.png",
  "butter chicken": "/assets/menu/tandoor_nights_butter_chicken.png",
  "mutton biryani": "/assets/menu/tandoor_nights_mutton_biryani.png",
  "naan bread": "/assets/menu/tandoor_nights_naan_bread.png",
  "paneer tikka": "/assets/menu/meghana_foods_paneer_tikka.png",
  "hyderabadi biryani": "/assets/menu/meghana_foods_hyderabadi_biryani.png",
  "egg biryani": "/assets/menu/meghana_foods_egg_biryani.png",
  "cold coffee": "/assets/menu/meghana_foods_cold_coffee.png",
  "grilled chicken": "/assets/menu/empire_restaurant_grilled_chicken.png",
  mojito: "/assets/menu/empire_restaurant_mojito.png",
};

const menuImagesByCategory = {
  BEVERAGES: "/assets/menu/spice_garden_mango_lassi.png",
  DESSERTS: "/assets/menu/sweet_delights_tiramisu.png",
  APPETIZERS: "/assets/menu/spice_garden_samosa_chaat.png",
  MAIN_COURSE: "/assets/menu/meghana_foods_hyderabadi_biryani.png",
};

const normalizePublicPath = (path) => {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return path.startsWith("/") ? path : `/${path}`;
};

export const getRestaurantImage = (restaurant) => {
  const restaurantName = String(restaurant?.name || "").toLowerCase();
  return (
    normalizePublicPath(restaurant?.imagePath) ||
    restaurantImagesByName[restaurantName] ||
    restaurantImages[restaurant?.restaurantId] ||
    "/assets/restaurants/spice_garden.png"
  );
};

export const getMenuImage = (item, restaurantName = "") => {
  const normalizedPath = normalizePublicPath(item?.imagePath || item?.image);
  if (normalizedPath && !normalizedPath.includes("undefined")) return normalizedPath;

  const itemName = String(item?.itemName || item?.name || "").toLowerCase();
  const restName = String(restaurantName || item?.restaurantName || "").toLowerCase();
  const category = String(item?.category || "").toUpperCase();

  // Try specific mapping: "restaurant item"
  const specificKey = `${restName} ${itemName}`;
  if (menuImagesByName[specificKey]) return menuImagesByName[specificKey];

  // Try generic mapping
  if (genericMenuImages[itemName]) return genericMenuImages[itemName];

  // Try category fallback
  return menuImagesByCategory[category] || "/assets/menu/spice_garden_veg_biryani.png";
};

export const getMenuDisplayItem = (item, restaurantName = "") => {
  const itemName = String(item?.itemName || item?.name || "").toLowerCase();
  const displayName = item?.itemName || item?.name || "";
  const displayDescription = item?.description || "";

  return {
    ...item,
    itemName: displayName,
    name: displayName,
    description: displayDescription,
    imagePath: getMenuImage(item, restaurantName),
    image: getMenuImage(item, restaurantName),
  };
};
