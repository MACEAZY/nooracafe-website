/* Full Noora menu, from nooracafe.com/menu (Dec 2026).
   Photos: Hot Drinks use our own product shots in /img; every other item uses the
   photo from Noora's current Wix site, served through Wix's image CDN. */
const W = (id, w = 420, h = 385) => `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_85,enc_auto/${id}`;
const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const I = (n, p, img, sub, extra = {}) => ({ id: slug(n), n, p, img: img ? W(img) : null, ing: sub || '', ...extra });

export const COLD = [
  I('Dragon Fruit Lemonade', 18, 'ac7889_66749fc1600c4f1b8e6d0f4440aaf99b~mv2.jpg', 'Dragon Fruit,\nLemonade'),
  I('Cold Brew Dragon Fruit', 22, 'ac7889_86110f5f4bcc4b7e892931e281c2fa84~mv2.jpeg', 'Cold Brew,\nDragon Fruit'),
  I('Iced White Mocha', 26, 'ac7889_dd5bf12a861948dc949884a4a597c16e~mv2.jpeg', 'Espresso, White Mocha,\nIce'),
  I('Dirty Espresso', 26, 'ac7889_ee825f62c9ee4bfa96cdebf90b5e048b~mv2.jpeg', 'Espresso,\nCold Milk'),
  I('Iced Americano', 17, '2e0a19_8b8410a2c7104d4c820e88897514f79e~mv2.jpg', 'Espresso, Water,\nIce'),
  I('Iced Flat White', 18, '2e0a19_da92711ee1b8496ab1d13885c88352bb~mv2.jpg', 'Double Ristretto,\nCold Milk, Ice'),
  I('Iced Latte', 19, '2e0a19_8b9bbb0fb6624fa79190f2755020951d~mv2.jpg', 'Espresso, Milk,\nIce'),
  I('Iced Cappuccino', 19, '2e0a19_3b99ba2f141348309b9651492e8734fa~mv2.jpg', 'Espresso, Milk Foam,\nIce'),
  I('Iced Spanish Latte', 21, '2e0a19_8ba277e794b1449eb2a59b63358e50f0~mv2.jpg', 'Espresso, Condensed Milk,\nIce'),
  I('Iced Noora Signature', 25, '2e0a19_39ccabfa1983458e8c67a8d50324576b~mv2.jpg', 'House Blend,\nMilk, Ice'),
  I('Iced Rose Latte', 22, '2e0a19_155391c605244e2aa6261f7c7a3e21f8~mv2.jpg', 'Milk, Rose,\nIce'),
  I('Iced Cinnamon Latte', 21, '2e0a19_b22ed3393efc4caa9ce5354c62fb75ca~mv2.jpg', 'Espresso, Milk,\nCinnamon'),
  I('Iced Tiramisu Latte', 23, '900dcc_1bc2bffbd6a5460e8b416a0a5350b8cd~mv2.jpg', 'Espresso, Milk,\nTiramisu'),
  I('Iced Blue Velvet', 25, '2e0a19_89c3a36803314b8aad0cfe8adb8853df~mv2.jpg', 'House Recipe,\nMilk, Ice'),
  I('Iced Red Velvet', 21, '2e0a19_cfc976e2b2964fe28d4a28a67b24d431~mv2.jpg', 'House Recipe,\nMilk, Ice'),
  I('Iced Chocolate', 23, '2e0a19_30a8015b8b7f46cfbe4c4d9d79fb5931~mv2.jpg', 'Chocolate, Milk,\nIce'),
  I('Noora Slush', 24, '2e0a19_04be6b834f464adaa25076f60c0d4107~mv2.jpg', 'House Slush,\nCrushed Ice'),
  I('Cold Brew', 22, 'ac7889_da9259e8ab6f4cf2ac0e86a71ded84c7~mv2.jpg', 'Slow-Steeped,\nServed Cold'),
  I('Iced Chemex', 22, 'ac7889_8bc70a9268f042dabd00496504cbbae8~mv2.jpg', 'Slow Brew,\nOver Ice'),
  I('Iced V60', 22, 'ac7889_cecf52c250884081ad06474918acd9c2~mv2.jpg', 'Hand-Poured,\nOver Ice', { opts: [['Filter Roast', 22], ['Infused', 28], ['Yemen', 32]] }),
  I('Fresh Orange Juice', 18, '2e0a19_316b1ce5bdde4bed87599073d294c331~mv2.jpg', 'Freshly Squeezed\nOranges'),
  I('Hibiscus', 18, '2e0a19_f5156adedb374396adcea0ba6a774cd0~mv2.jpg', 'Hibiscus,\nServed Cold'),
  I('Sunset Smoothie', 22, '2e0a19_e7817ffb357845b984f787373b74304e~mv2.jpg', 'Fruit Smoothie,\nBlended'),
  I('Protein Smoothie', 22, '2e0a19_0d3a64084edd47619c55310813f1d6be~mv2.jpg', 'Protein Smoothie,\nBlended'),
  I('Green Smoothie', 22, '2e0a19_30c10a0455024aeeb07cb09f0cc930d2~mv2.jpg', 'Green Smoothie,\nBlended'),
  I('Passion Fruit Iced Tea', 18, '2e0a19_a631cf52c9ea45b5839c7fc094ae5e30~mv2.jpg', 'Iced Tea,\nPassion Fruit'),
  I('Lemonade', 18, '2e0a19_c5539c961d384a0e97b4623b18b7c92e~mv2.jpg', 'Fresh Lemon,\nServed Cold'),
  I('Cold Matcha', 24, '2e0a19_c9bf1de2467542798ab14de0240491d5~mv2.jpg', 'Matcha, Milk,\nIce'),
  I('Strawberry Matcha', 26, '900dcc_f839bb03e8d848a1948b1853ccf1ad6f~mv2.jpg', 'Matcha, Strawberry,\nMilk'),
  I('Matcha Frappe', 24, '900dcc_f8c7297e74de482180db93e7d7093911~mv2.jpg', 'Matcha, Milk,\nBlended Ice'),
  I('Mango Matcha', 26, '900dcc_0a6ec719d01544bb89ff8f7022db584d~mv2.jpg', 'Matcha, Mango,\nMilk'),
];
const byName = n => COLD.find(x => x.n === n);
export const MATCHA_EXTRA = [
  I('Ceremonial Matcha Can 30 gm', 89, 'ac7889_979106c2783f401da791516feb533ef5~mv2.jpeg', 'Ceremonial-Grade\nMatcha, 30 g'),
  I('Matcha Box', 300, 'ac7889_2cf352a507a64a85971026f6a0ac4c15~mv2.jpeg', 'Bottled Matcha Drinks,\nPacked on Ice'),
];
export const MATCHA = hot => [hot.find(x => x.id === 'hot-matcha'), byName('Cold Matcha'), MATCHA_EXTRA[0], byName('Matcha Frappe'), byName('Strawberry Matcha'), byName('Mango Matcha'), MATCHA_EXTRA[1]];
export const ICE = [
  I('Mango Yoghurt', 15, '2e0a19_8ad901f8380c4e04b5b8f396f903c286~mv2.jpg', 'Frozen Yoghurt,\nMango', { opts: [['4 oz', 15], ['8 oz', 20]] }),
  I('Vanilla Ice Cream', 16, 'ac7889_e65987e86e7248a5958fde8da97bac79~mv2.jpg', 'Soft Serve,\nNo Added Sugar', { opts: [['4 oz', 16], ['8 oz', 20]] }),
  I('Chocolate Ice Cream', 18, 'ac7889_0c975be6436d427b8a9c13ef30b32133~mv2.jpg', 'Soft Serve,\nNo Added Sugar', { opts: [['4 oz', 18], ['8 oz', 24]] }),
];
export const BREAKFAST = [
  I('Shakshuka with Oat Bread', 33, '2e0a19_3f1a3bb8dff3463a85973c6bba1a67b0~mv2.jpg', 'Tomato Salsa, Poached Egg,\nSourdough, Sesame, Dill'),
  I('Mushroom Benedict', 34, '900dcc_441245ce7f134a9a9f4ff959b648b1ab~mv2.jpg', 'Sautéed Mushrooms, Cheese\nSauce, Poached Egg'),
  I('Avocado Benedict', 34, '2e0a19_c95bb1e2a40f4b389d2f501957d694ed~mv2.jpg', 'Avocado, Poached Egg,\nToasted Sourdough'),
  I('Turkey Ham Benedict', 34, '900dcc_04c01fc7186b4db59f5b66303e74485a~mv2.jpg', 'Turkey Ham, Poached Egg,\nClassic Benedict'),
  I('Avocado Toast', 28, '900dcc_c1b5c90143ee429d94fbc92882ae311c~mv2.jpg', 'Avocado,\nToasted Sourdough'),
  I('Turkish Egg', 28, '2e0a19_772b732d30dd41908ef24467a63adf3f~mv2.jpg', 'Poached Egg, Garlic Herb\nCream, Spicy Sauce'),
  I('Egg Avocado Sandwich', 20, '2e0a19_d1579b4ef7ec4326a73bd8f92ed4b294~mv2.jpg', 'Scrambled Egg, Avocado,\nHerb Spread, Oat Bread'),
  I('Burrito Sandwich', 20, '2e0a19_12cc6bfb08e64ad7b7253a9305598a46~mv2.jpg', 'Omelette Egg, Cheddar,\nSriracha'),
  I('Chicken Quesadilla Sandwich', 20, '2e0a19_09c8cfe890974588940095e243ffb4a8~mv2.jpg', 'Grilled Chicken, Jalapeño,\nCheddar, Oat Bread'),
  I('Chicken Curry Sandwich', 22, '2e0a19_d34d91057d10420ea9c1a5ca71c1ed11~mv2.jpg', 'Marinated Chicken\nCurry Filling'),
  I('Club Sandwich', 22, '2e0a19_a3d2784b54c84c1287ba1e5ed4b7b9f7~mv2.jpg', 'Turkey, Egg, Lettuce,\nTomato'),
  I('Halloumi Sandwich', 25, '2e0a19_72a54797f55f45a19230d21f00c72f2e~mv2.jpg', 'Focaccia, Halloumi,\nPesto, Labneh'),
  I('Croque Madame', 32, '2e0a19_9edbe57b38ec4e88bb34532be9c92fd3~mv2.jpg', 'Turkey, Mozzarella,\nCheese Sauce, Egg'),
];
export const SWEETS = [
  I('Molten Cookie', 22, 'ac7889_543a1cfe1b014969a203882b40ca688a~mv2.jpeg', 'Sweets'),
  I('Tiramisu Cake', 28, '2e0a19_1e6638443bf74b59a01cd61fd2cd5169~mv2.jpg', 'Sweets'),
  I('Mango Coconut Tiramisu', 28, '2e0a19_827eee9005d744589236db1e1e3e0ef4~mv2.jpg', 'Sweets'),
  I('Blueberry Cheesecake', 28, '900dcc_81e63d534d0249a6a6cba5dce3c8170f~mv2.png', 'Sweets'),
  I('Chocolate Jar', 32, 'ac7889_e6c18665ffb44c1093b9c0798efec4c7~mv2.png', 'Sweets'),
  I('Russian Honey Cake', 22, '900dcc_41ec28c7b6304db0a459b686eb97d457~mv2.jpg', 'Sweets'),
  I('Noora Pudding', 22, '2e0a19_aea722dee20b40b58b692b4ba931b57d~mv2.jpg', 'Sweets'),
  I('Crunchy Bites (6 pcs)', 18, '900dcc_80e9057449764112a5290caf3e540500~mv2.jpg', 'Sweets'),
  I('Chocolate Profiteroles (3 pcs)', 15, '900dcc_f6beb9b260d3495caba0570edbae2b1b~mv2.jpg', 'Sweets'),
  I('Chocolate Brownies', 8, '2e0a19_e8096bd0d64743dbba38b408a9ff0735~mv2.jpg', 'Sweets'),
  I('Chocolate Cookie (1 pc)', 18, '900dcc_0b320fd767864ba2a7a234a5952866ab~mv2.png', 'Sweets'),
  I('Chocolate Cookie (2 pcs)', 30, '900dcc_f232471579f94e86b19ed19a5be16daa~mv2.jpg', 'Sweets'),
  I('Churros', 19, '900dcc_3238d1ffed1e46c986e42e5edc994591~mv2.png', 'Sweets'),
  I('French Toast Caramel', 35, '900dcc_1984c630081a44ebb84700301379a7b2~mv2.png', 'Sweets'),
  I('Marble Cake', 18, '2e0a19_87b8859127d5405684f6e82572d6b4d7~mv2.jpg', 'Sweets'),
  I('Almond Cake Gluten Free', 14, '900dcc_01d2b43dd2cb43b9adeec689b93ccdf0~mv2.jpg', 'Sweets'),
  I('Strawberry Cheesecake', 12, 'ac7889_dad4fdc00799497884d1b7fe16c705f8~mv2.jpg', 'Sweets'),
  I('Mini Croissants Plain (3 pcs)', 15, '2e0a19_0a9999cbcad54e97ae2095bb0dfb99a7~mv2.jpg', 'Croissants'),
  I('Mini Croissants Zaatar (3 pcs)', 15, '900dcc_0ec7159edb8b4df5a61f316d5befbf09~mv2.png', 'Croissants'),
  I('Mini Croissants Strawberry (3 pcs)', 15, '900dcc_8b9a6b18e76a4386bab5acaa6b1a9ad7~mv2.png', 'Croissants'),
  I('Mini Croissants Chocolate (3 pcs)', 15, '900dcc_0c0a31b2e13542d5840f2c06e82472aa~mv2.png', 'Croissants'),
  I('Mini Croissants Cheese (3 pcs)', 15, '900dcc_f08f88ac3d2d433a902678c9bcbe9515~mv2.png', 'Croissants'),
  I('Mini Croissants Turkey Ham & Cheese (3 pcs)', 20, '900dcc_65886459629b4b51b93ce7237b1d0c54~mv2.png', 'Croissants'),
  I('Marble Cake Full', 90, '900dcc_1fc69ea71fee4ea8a459ce3737facac4~mv2.jpg', 'Loaf Cake'),
  I('Sourdough Full', 40, '900dcc_d2b32b275a244f1391fbea5b10785d3b~mv2.jpg', 'Loaf'),
];
export const HEALTHY = [
  I('Raspberry Granola', 22, '2e0a19_48a459a539a94486a7b83ec89d86f86a~mv2.jpg', 'Granola'),
  I('Peanut Butter Granola', 22, '2e0a19_8ea15cbc2d8c4df88657a5121dc8069f~mv2.jpg', 'Granola'),
  I('Fresh Granola', 30, '2e0a19_0f04ee7c242e4a8b98823f75ef4824fe~mv2.jpg', 'Granola'),
  I('Energy Pistachio Ball', 5, 'ac7889_a51823c39b7745aba1a6ec58d12b73ea~mv2.jpg', 'Healthy'),
  I('Protein Oat Bar', 10, 'ac7889_7282d5dcf5494ca6bc649d5b9a03455f~mv2.jpg', 'Healthy'),
  I('Overnight Oats', 28, 'ac7889_bd7911cf0b974adb84fb17e0ec70b517~mv2.jpeg', 'Healthy'),
];
export const GATHERING = [
  I('Hot Chocolate Box — DIY', 150, 'ac7889_f4bd0555cdca43a5b1ffccbc252bfe5d~mv2.jpeg', 'Hot Chocolate Box'),
  I('Hot Chocolate Box — Ready Made', 150, 'ac7889_a9250a5f0f454446b86b6758e0203c3f~mv2.jpg', 'Hot Chocolate Box'),
  I('Russian Honey Cake Whole', 170, '2e0a19_f55a8b6ace8b4b479898171e23307154~mv2.jpg', 'Bites'),
  I('Box of Cakes', 290, '2e0a19_82528b41aaaf47f0a23e4542ee6e888e~mv2.jpg', 'Bites'),
  I('Mini Sandwich Box', 90, '2e0a19_10b3b5e6facc4f08a1b86e7615f192d2~mv2.jpg', 'Bites'),
  I('Assorted Mini Croissant', 80, '2e0a19_c6856e7aad954a2fb2141379ae49b5d4~mv2.jpg', 'Bites'),
  I('Noora Pudding Box', 180, '2e0a19_082310aaf73b4e47b207fd6c41acfe07~mv2.jpg', 'Bites'),
  I('Strawberry Mini Cheesecake (16 pcs)', 140, '900dcc_cfff1d9634eb42018c3d428c3f5b9f25~mv2.jpg', 'Bites'),
  I('Chocolate Profiteroles (16 pcs)', 80, '2e0a19_3b714ce0fb254365863d45d66300e6d3~mv2.jpg', 'Bites'),
  I('Crunchy Bites (30 pcs)', 90, '900dcc_6523eb8ac972430fb86114626aa4b9b9~mv2.png', 'Bites'),
  I('Choco Scoop Cookies', 240, 'ac7889_90d57c5e6fc943aa9e18c7c38ed14bcd~mv2.jpeg', 'Bites'),
  I('Choco Hazelnut Crunch', 170, 'ac7889_614827c37703427c919fb1b7c7bd87ae~mv2.jpeg', 'Bites'),
  I('Summer Box Frozen Yoghurt 8 oz (10 cups)', 200, '2e0a19_79f192c28d2a4ec4a5024a1e13772601~mv2.jpg', 'Yoghurt & Drinks'),
  I('Summer Box Frozen Yoghurt 4 oz (10 cups)', 140, '900dcc_c786a37122f847e584fbd0d3066f15de~mv2.jpg', 'Yoghurt & Drinks'),
  I('Ice Box Drink Bottles (15 bottles)', 250, '900dcc_f83d6d945e264e899259b427bbca21f2~mv2.jpg', 'Yoghurt & Drinks'),
  I('Hot & Cold 1L Flask Box', 64, '900dcc_fbbe3d0323354c46b22b5b386d6860cc~mv2.jpg', 'Coffee Box', { opts: [['Latte', 64], ['Signature', 76], ['V60', 62], ['Infused V60', 98]] }),
];
export const SALADS = [
  I('Quinoa Salad', 40, '2e0a19_ad4e0a3a68ee44c69acdfd11234d9205~mv2.jpg', 'Salad'),
  I('Caesar Salad with Grilled Chicken', 40, '2e0a19_d21bc8a1703349b98525753ad92a5104~mv2.jpg', 'Salad'),
  I('Waraq Enab', 40, '2e0a19_0ce0930afd9746c19d879881ba0b6948~mv2.jpg', 'Stuffed Leaves'),
  I('Malfouf', 35, '2e0a19_b40103c71dcb4da0aebed626ec567690~mv2.jpg', 'Stuffed Leaves'),
];
export const MERCH = [
  I('Noora T-Shirt', 69, '2e0a19_623bad44dbb64939b1f6be057990134e~mv2.jpg', 'Merchandise'),
  I('Noora Bag', 69, '2e0a19_6536897347b748fa95371e98e342f1a6~mv2.jpg', 'Merchandise'),
  I('Noora Mugs', 39, '2e0a19_c4b3fca5777443a596966e29c3c93787~mv2.jpg', 'Merchandise'),
  MATCHA_EXTRA[0],
  I('Noora Tumbler (White)', 120, '900dcc_b183601933644e969c7ac0ce95429546~mv2.png', 'Tumbler'),
  I('Noora Tumbler (Blue)', 120, '900dcc_5168e57d060f49dc83f3237419d1953c~mv2.png', 'Tumbler'),
  I('Noora Tumbler (Pink)', 120, '900dcc_7c46855ccc144377a1aee01b70eb550f~mv2.png', 'Tumbler'),
];
