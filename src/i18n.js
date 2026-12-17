/* Arabic translation layer.
   English stays the source text in the HTML and JS. When Arabic is chosen, every text node and
   label on the page (including text the scripts render later) is swapped for its Arabic version,
   and the page switches to right-to-left. */

const KEY = 'noora:lang';
export const LANG = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'ar' || q === 'en') { try { localStorage.setItem(KEY, q); } catch {} return q; }
  try { return localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'; } catch { return 'en'; }
})();
export const AR = LANG === 'ar';
if (AR) { document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl'; }

export function setLang(l) {
  try { localStorage.setItem(KEY, l); } catch {}
  const u = new URL(location.href); u.searchParams.delete('lang');
  if (u.href === location.href) location.reload(); else location.href = u.href;
}

const D = {
  // chrome
  'Home': 'الرئيسية', 'Our Menu': 'قائمتنا', 'Branches': 'الفروع', 'Catering': 'الضيافة', 'Main': 'القائمة الرئيسية',
  'Open menu': 'فتح القائمة', 'Noora Cafe home': 'الصفحة الرئيسية لنورة كافيه', 'Brewing': 'جارٍ التحضير',
  'Freshly baked pastries and specialty coffee, poured with care in every cup across Qatar.': 'معجنات طازجة وقهوة مختصة، نُحضّرها بعناية في كل كوب في أنحاء قطر.',
  'Explore': 'استكشف', 'Contact': 'تواصل معنا', 'Chat on WhatsApp': 'تحدّث معنا عبر واتساب', 'Back to top': 'العودة إلى الأعلى',
  'Instagram': 'إنستغرام', 'Facebook': 'فيسبوك', 'TikTok': 'تيك توك', 'WhatsApp': 'واتساب',
  'Chat with Noora on WhatsApp': 'تحدّث مع نورة عبر واتساب', 'Noora': 'نورة', 'Noora Cafe': 'نورة كافيه',

  // places
  'Qatar': 'قطر', 'Doha': 'الدوحة', 'West Bay': 'الخليج الغربي', 'Al Sadd': 'السد',
  'Al Dafna': 'الدفنة', 'Al Dafna – Al Areen Tower': 'الدفنة – برج العرين', 'Al Gharafa': 'الغرافة',
  'The Commercial Avenue': 'كوميرشال أفينيو', 'Al Kheesa': 'الخيسة', 'UDST': 'جامعة الدوحة للعلوم والتكنولوجيا',
  'Al Khor': 'الخور', 'Al Rayyan': 'الريان', 'Al Wakra': 'الوكرة', 'Umm Salal': 'أم صلال', 'Duhail': 'دحيل', 'Al Khor City': 'مدينة الخور',
  'you': 'موقعك', 'My location': 'موقعي',

  // home — hero
  'Delight Your Senses': 'دلّل حواسك', 'With Fresh Pastries': 'بمعجنات طازجة', '& Specialty Coffee.': 'وقهوة مختصة.',
  'A chilled assortment of Noora Café’s bottled matcha drinks,': 'تشكيلة مبرّدة من مشروبات الماتشا المعبّأة من نورة كافيه،',
  'packed on ice and ready to share.': 'موضوعة على الثلج وجاهزة للمشاركة.',
  'Order Now': 'اطلب الآن', 'View Menu': 'عرض القائمة',
  'A steaming cup of Noora specialty coffee on a saucer surrounded by roasted beans': 'كوب من قهوة نورة المختصة يتصاعد منه البخار على صحن تحيط به حبوب البن المحمّصة',
  'Our branches': 'فروعنا',
  // home — great taste
  'GREAT TASTE': 'مذاق رائع',
  'Noora Cafe is dedicated to bringing you the finest selection of freshly baked pastries and gourmet coffee.': 'تلتزم نورة كافيه بأن تقدّم لك أجود تشكيلة من المعجنات الطازجة والقهوة الفاخرة.',
  'Hand-lettered artwork: Noora Cafe is always good': 'عمل فني بخط اليد: نورة كافيه دائمًا رائع',
  // home — bento
  'Baked Fresh,': 'طازجة من الفرن،', 'Brewed with Heart.': 'ومُحضّرة بكل حب.',
  'Our passion for quality and taste is evident in every bite and sip. Indulge in our delectable treats and energizing brews, carefully crafted to elevate your dining experience.': 'يظهر شغفنا بالجودة والمذاق في كل قضمة ورشفة. استمتع بحلوياتنا الشهية ومشروباتنا المنعشة، المُعدّة بعناية لترتقي بتجربتك.',
  'Crafted Daily,': 'نُحضّرها يوميًا،', 'Cup by Cup.': 'كوبًا بعد كوب.',
  'From specialty coffee to fresh-baked pastries, explore everything we pour and bake every single day.': 'من القهوة المختصة إلى المعجنات الطازجة، اكتشف كل ما نُحضّره ونخبزه كل يوم.',
  '8 branches': '8 فروع', 'Across Doha, Qatar': 'في أنحاء الدوحة، قطر', 'See Locations': 'عرض المواقع',
  'Fresh Pastries,': 'معجنات طازجة،', 'Baked Daily': 'تُخبز يوميًا',
  'Latte with heart latte art beside a croissant on a marble table': 'لاتيه برسمة قلب بجانب كرواسون على طاولة رخامية',
  'Tray of croissants, a cinnamon roll and almond pastries': 'صينية كرواسون ولفافة قرفة ومعجنات باللوز',
  // home — bar
  'Poured with care,': 'نُحضّرها بعناية،', 'every single cup.': 'في كل كوب.',
  'Rich, velvety crema. Our specialty roast at its most concentrated.': 'كريما غنية ومخملية. محمصتنا المختصة في أقوى حالاتها.',
  'Clean and bold, stretched long with hot water for slow sipping.': 'نقية وجريئة، ممدودة بالماء الساخن لرشفات هادئة.',
  'Silky steamed milk and espresso, finished with hand-poured art.': 'حليب مبخّر ناعم مع الإسبريسو، تزيّنه رسمة تُسكب يدويًا.',
  'Sweet, creamy and comforting — a house favourite across Doha.': 'حلوة وكريمية ومريحة — المفضّلة لدى زبائننا في الدوحة.',
  'Espresso, steamed milk and thick foam, finished with a dusting of cinnamon.': 'إسبريسو وحليب مبخّر ورغوة كثيفة، مع رشّة من القرفة.',
  'Vibrant matcha whisked into silky milk and finished with latte art.': 'ماتشا زاهية مخفوقة في حليب ناعم ومزيّنة برسمة لاتيه.',
  'Rich chocolate melted into steamed milk, served with a chocolate stirrer.': 'شوكولاتة غنية مذابة في حليب مبخّر، تُقدَّم مع عصا شوكولاتة للتقليب.',
  'Hand-poured slowly through a V60 for a clean, bright cup.': 'تُسكب يدويًا ببطء عبر V60 لكوب نقي ومُشرق.',
  'V60 Pour Over': 'قهوة V60 المقطّرة', 'Hungry for more?': 'تشتهي المزيد؟', 'See the full menu': 'عرض القائمة كاملة',
  'Noora espresso in a navy double-wall cup': 'إسبريسو نورة في كوب كحلي مزدوج الجدار', 'Noora americano in a navy cup': 'أمريكانو نورة في كوب كحلي',
  'Noora latte with heart latte art': 'لاتيه نورة برسمة قلب', 'Noora Spanish latte in a cup with the Noora mark': 'لاتيه إسباني من نورة في كوب يحمل شعار نورة',
  'Noora cappuccino with a cinnamon-dusted foam top': 'كابتشينو نورة برغوة مرشوشة بالقرفة', 'Noora matcha latte with rosetta latte art': 'ماتشا لاتيه نورة برسمة وردة',
  'Noora hot chocolate with a chocolate stirrer': 'شوكولاتة ساخنة من نورة مع عصا شوكولاتة', 'Noora pour-over coffee beside a V60 dripper': 'قهوة نورة المقطّرة بجانب أداة V60',
  // home — locations
  'Noora is always': 'نورة دائمًا', 'around the corner.': 'قريبة منك.',
  'Eight branches across Qatar, from West Bay to Al Wakra. Find your nearest Noora for freshly baked pastries and specialty coffee.': 'ثمانية فروع في أنحاء قطر، من الخليج الغربي إلى الوكرة. اعثر على أقرب فرع لنورة واستمتع بالمعجنات الطازجة والقهوة المختصة.',
  'View all branches': 'عرض جميع الفروع', 'Find the nearest one': 'اعثر على الأقرب', 'Enter your location': 'أدخل موقعك',
  'NEXT STOP': 'وجهتك التالية', 'YOUR NEAREST NOORA': 'أقرب فرع لنورة', 'Get directions': 'احصل على الاتجاهات', 'Closest': 'الأقرب',
  'Doha West Bay skyline with a winding elevated road': 'أفق الخليج الغربي في الدوحة مع طريق مرتفع متعرّج',
  'Map of Noora branches': 'خريطة فروع نورة', 'Noora branches near you': 'فروع نورة القريبة منك', 'Use my current location': 'استخدم موقعي الحالي',
  'Closest branches': 'أقرب الفروع', 'You are here': 'أنت هنا',
  'Finding the closest Noora…': 'جارٍ البحث عن أقرب فرع لنورة…',
  'We couldn’t find that place in Qatar. Try an area like “West Bay” or “Al Sadd”.': 'لم نعثر على هذا المكان في قطر. جرّب منطقة مثل “الخليج الغربي” أو “السد”.',
  'Type your area to find the closest branch.': 'اكتب اسم منطقتك للعثور على أقرب فرع.', 'Finding you…': 'جارٍ تحديد موقعك…',
  'Location is off — type your area instead.': 'خدمة الموقع متوقفة — اكتب اسم منطقتك بدلًا من ذلك.',
  'Noora Cafe — Fresh Pastries & Specialty Coffee in Qatar': 'نورة كافيه — معجنات طازجة وقهوة مختصة في قطر',
  'Noora Cafe — freshly baked pastries and gourmet coffee, poured with care across eight branches in Qatar.': 'نورة كافيه — معجنات طازجة وقهوة فاخرة، نُحضّرها بعناية في ثمانية فروع في قطر.',

  // menu page
  'Menu — Noora Cafe Qatar': 'القائمة — نورة كافيه قطر',
  'Specialty coffee, matcha and fresh bakes at Noora Cafe — browse the menu, build your order and send it to us on WhatsApp.': 'قهوة مختصة وماتشا ومخبوزات طازجة في نورة كافيه — تصفّح القائمة وجهّز طلبك وأرسله إلينا عبر واتساب.',
  'Specialty coffee, matcha and fresh bakes made to order at every Noora across Qatar.': 'قهوة مختصة وماتشا ومخبوزات طازجة تُحضَّر حسب الطلب في كل فروع نورة في قطر.',
  'Hot Drinks': 'المشروبات الساخنة', 'Cold Drinks': 'المشروبات الباردة', 'Matcha': 'ماتشا', 'Ice Cream': 'آيس كريم',
  'Breakfast & Sandwiches': 'الفطور والساندويتشات', 'Sweets & Croissants': 'الحلويات والكرواسون', 'Healthy Snacks': 'وجبات خفيفة صحية',
  'Gathering Box': 'صناديق التجمّعات', 'Salads': 'السلطات', 'Merchandise': 'منتجات نورة',
  'All Locations': 'جميع الفروع', 'Choose a branch': 'اختر فرعًا', 'Search the menu': 'ابحث في القائمة', 'Menu categories': 'فئات القائمة',
  'Search results': 'نتائج البحث', 'ORDER': 'الطلب', 'Total': 'المجموع', 'Invoice': 'الفاتورة', 'Guest': 'ضيف',
  'Empty': 'فارغ', 'Sent': 'تم الإرسال', 'Pending': 'قيد الانتظار', 'QAR': 'ر.ق', 'Proceed to Order': 'متابعة الطلب',
  'Customer support is waiting....': 'فريق خدمة العملاء بانتظارك....', 'Nothing added yet — tap + to add.': 'لم تُضِف شيئًا بعد — اضغط + للإضافة.',
  'Choose a pickup branch above first.': 'اختر فرع الاستلام في الأعلى أولًا.', 'Order sent — we’ll confirm on WhatsApp.': 'تم إرسال الطلب — سنؤكّده عبر واتساب.',
  'Your order': 'طلبك', 'Clear order': 'مسح الطلب', 'View your order': 'عرض طلبك', 'Close order': 'إغلاق الطلب',
  'Ask in store': 'اسأل في الفرع', 'Ask on WhatsApp': 'اسأل عبر واتساب', 'Planning an event?': 'تخطّط لمناسبة؟',
  'From weddings to office mornings, we bring the Noora bar to you.': 'من حفلات الزفاف إلى صباحات المكتب، نأتي إليك بركن نورة.',
  'Learn More': 'اعرف المزيد', 'Filter Roast': 'تحميص الفلتر', 'Signature': 'سيغنتشر', 'V60': 'V60', 'Infused V60': 'V60 منقوعة', 'Infused': 'منقوعة', 'Yemen': 'يمني',

  // menu items — hot
  'Spanish Latte': 'لاتيه إسباني', 'Café Latte': 'كافيه لاتيه', 'Americano': 'أمريكانو', 'Espresso Double': 'إسبريسو دبل',
  'Cortado': 'كورتادو', 'Flat White': 'فلات وايت', 'Cappuccino': 'كابتشينو', 'Noora Signature': 'نورة سيغنتشر',
  'Noora Special': 'نورة سبيشل', 'Cinnamon Latte': 'لاتيه بالقرفة', 'Tiramisu Latte': 'لاتيه تيراميسو', 'Blue Velvet': 'بلو فيلفت',
  'Red Velvet': 'ريد فيلفت', 'Hot Chocolate': 'شوكولاتة ساخنة', 'Affogato': 'أفوغاتو', 'Hot Tea': 'شاي ساخن', 'Hot Matcha': 'ماتشا ساخنة',
  'Rose Latte': 'لاتيه بالورد', 'Hot V60': 'V60 ساخن', 'Chemex': 'كيمكس', 'Espresso': 'إسبريسو', 'Latte': 'لاتيه', 'Matcha Latte': 'ماتشا لاتيه',
  // cold
  'Dragon Fruit Lemonade': 'ليموناضة فاكهة التنين', 'Cold Brew Dragon Fruit': 'كولد برو بفاكهة التنين', 'Iced White Mocha': 'وايت موكا مثلّجة',
  'Dirty Espresso': 'ديرتي إسبريسو', 'Iced Americano': 'أمريكانو مثلّج', 'Iced Flat White': 'فلات وايت مثلّج', 'Iced Latte': 'لاتيه مثلّج',
  'Iced Cappuccino': 'كابتشينو مثلّج', 'Iced Spanish Latte': 'لاتيه إسباني مثلّج', 'Iced Noora Signature': 'نورة سيغنتشر مثلّج',
  'Iced Rose Latte': 'لاتيه بالورد مثلّج', 'Iced Cinnamon Latte': 'لاتيه بالقرفة مثلّج', 'Iced Tiramisu Latte': 'لاتيه تيراميسو مثلّج',
  'Iced Blue Velvet': 'بلو فيلفت مثلّج', 'Iced Red Velvet': 'ريد فيلفت مثلّج', 'Iced Chocolate': 'شوكولاتة مثلّجة', 'Noora Slush': 'سلاش نورة',
  'Cold Brew': 'كولد برو', 'Iced Chemex': 'كيمكس مثلّج', 'Iced V60': 'V60 مثلّج', 'Fresh Orange Juice': 'عصير برتقال طازج', 'Hibiscus': 'كركديه',
  'Sunset Smoothie': 'سموذي الغروب', 'Protein Smoothie': 'سموذي البروتين', 'Green Smoothie': 'سموذي أخضر', 'Passion Fruit Iced Tea': 'شاي مثلّج بفاكهة الباشن',
  'Lemonade': 'ليموناضة', 'Cold Matcha': 'ماتشا باردة', 'Strawberry Matcha': 'ماتشا بالفراولة', 'Matcha Frappe': 'ماتشا فرابيه', 'Mango Matcha': 'ماتشا بالمانجو',
  // matcha / ice cream
  'Ceremonial Matcha Can 30 gm': 'علبة ماتشا احتفالية 30 غ', 'Matcha Box': 'صندوق الماتشا', 'Mango Yoghurt': 'زبادي المانجو',
  'Vanilla Ice Cream': 'آيس كريم فانيلا', 'Chocolate Ice Cream': 'آيس كريم شوكولاتة', '4 oz': '4 أونصات', '8 oz': '8 أونصات',
  // breakfast
  'Shakshuka with Oat Bread': 'شكشوكة مع خبز الشوفان', 'Mushroom Benedict': 'بنديكت بالفطر', 'Avocado Benedict': 'بنديكت بالأفوكادو',
  'Turkey Ham Benedict': 'بنديكت بلحم الديك الرومي', 'Avocado Toast': 'توست الأفوكادو', 'Turkish Egg': 'بيض تركي',
  'Egg Avocado Sandwich': 'ساندويتش البيض والأفوكادو', 'Burrito Sandwich': 'ساندويتش بوريتو', 'Chicken Quesadilla Sandwich': 'ساندويتش كاساديا الدجاج',
  'Chicken Curry Sandwich': 'ساندويتش دجاج بالكاري', 'Club Sandwich': 'كلوب ساندويتش', 'Halloumi Sandwich': 'ساندويتش حلومي', 'Croque Madame': 'كروك مدام',
  // gathering
  'Hot Chocolate Box — DIY': 'صندوق الشوكولاتة الساخنة — حضّرها بنفسك', 'Hot Chocolate Box': 'صندوق الشوكولاتة الساخنة',
  'Hot Chocolate Box — Ready Made': 'صندوق الشوكولاتة الساخنة — جاهز', 'Russian Honey Cake Whole': 'كيكة العسل الروسية كاملة', 'Bites': 'لقيمات',
  'Box of Cakes': 'صندوق كيك', 'Mini Sandwich Box': 'صندوق ساندويتشات صغيرة', 'Assorted Mini Croissant': 'كرواسون صغير مشكّل',
  'Noora Pudding Box': 'صندوق بودينغ نورة', 'Strawberry Mini Cheesecake (16 pcs)': 'تشيز كيك صغير بالفراولة (16 قطعة)',
  'Chocolate Profiteroles (16 pcs)': 'بروفيترول بالشوكولاتة (16 قطعة)', 'Crunchy Bites (30 pcs)': 'لقيمات مقرمشة (30 قطعة)',
  'Choco Scoop Cookies': 'كوكيز شوكو سكوب', 'Choco Hazelnut Crunch': 'شوكو بندق مقرمش',
  'Summer Box Frozen Yoghurt 8 oz (10 cups)': 'صندوق الصيف — زبادي مجمّد 8 أونصات (10 أكواب)', 'Yoghurt & Drinks': 'زبادي ومشروبات',
  'Summer Box Frozen Yoghurt 4 oz (10 cups)': 'صندوق الصيف — زبادي مجمّد 4 أونصات (10 أكواب)', 'Ice Box Drink Bottles (15 bottles)': 'صندوق مشروبات مبرّدة (15 زجاجة)',
  'Hot & Cold 1L Flask Box': 'صندوق ترمس 1 لتر ساخن وبارد', 'Coffee Box': 'صندوق القهوة',
  // healthy
  'Raspberry Granola': 'جرانولا بالتوت', 'Granola': 'جرانولا', 'Peanut Butter Granola': 'جرانولا بزبدة الفول السوداني', 'Fresh Granola': 'جرانولا طازجة',
  'Energy Pistachio Ball': 'كرة الطاقة بالفستق', 'Healthy': 'صحي', 'Protein Oat Bar': 'لوح الشوفان بالبروتين', 'Overnight Oats': 'شوفان منقوع',
  // merch
  'Noora T-Shirt': 'قميص نورة', 'Noora Bag': 'حقيبة نورة', 'Noora Mugs': 'أكواب نورة', 'Noora Tumbler (White)': 'كوب نورة الحراري (أبيض)',
  'Tumbler': 'كوب حراري', 'Noora Tumbler (Blue)': 'كوب نورة الحراري (أزرق)', 'Noora Tumbler (Pink)': 'كوب نورة الحراري (وردي)',
  // salads
  'Quinoa Salad': 'سلطة الكينوا', 'Salad': 'سلطة', 'Caesar Salad with Grilled Chicken': 'سلطة سيزر مع الدجاج المشوي', 'Waraq Enab': 'ورق عنب',
  'Stuffed Leaves': 'ورق محشي', 'Malfouf': 'ملفوف',
  // sweets
  'Molten Cookie': 'كوكيز ذائبة', 'Sweets': 'حلويات', 'Tiramisu Cake': 'كيكة تيراميسو', 'Mango Coconut Tiramisu': 'تيراميسو المانجو وجوز الهند',
  'Blueberry Cheesecake': 'تشيز كيك التوت الأزرق', 'Chocolate Jar': 'برطمان الشوكولاتة', 'Russian Honey Cake': 'كيكة العسل الروسية', 'Noora Pudding': 'بودينغ نورة',
  'Crunchy Bites (6 pcs)': 'لقيمات مقرمشة (6 قطع)', 'Chocolate Profiteroles (3 pcs)': 'بروفيترول بالشوكولاتة (3 قطع)', 'Chocolate Brownies': 'براونيز الشوكولاتة',
  'Chocolate Cookie (1 pc)': 'كوكيز الشوكولاتة (قطعة واحدة)', 'Chocolate Cookie (2 pcs)': 'كوكيز الشوكولاتة (قطعتان)', 'Churros': 'تشوروز',
  'French Toast Caramel': 'فرنش توست بالكراميل', 'Marble Cake': 'كيكة الرخام', 'Almond Cake Gluten Free': 'كيكة اللوز خالية من الغلوتين',
  'Strawberry Cheesecake': 'تشيز كيك الفراولة', 'Mini Croissants Plain (3 pcs)': 'كرواسون صغير سادة (3 قطع)', 'Croissants': 'كرواسون',
  'Mini Croissants Zaatar (3 pcs)': 'كرواسون صغير بالزعتر (3 قطع)', 'Mini Croissants Strawberry (3 pcs)': 'كرواسون صغير بالفراولة (3 قطع)',
  'Mini Croissants Chocolate (3 pcs)': 'كرواسون صغير بالشوكولاتة (3 قطع)', 'Mini Croissants Cheese (3 pcs)': 'كرواسون صغير بالجبن (3 قطع)',
  'Mini Croissants Turkey Ham & Cheese (3 pcs)': 'كرواسون صغير بلحم الديك الرومي والجبن (3 قطع)', 'Marble Cake Full': 'كيكة الرخام كاملة',
  'Loaf Cake': 'كيك القالب', 'Sourdough Full': 'خبز العجين المخمّر كامل', 'Loaf': 'رغيف',

  // ingredients (used one by one, between commas)
  'Condensed Milk': 'حليب مكثّف', 'Fresh Milk': 'حليب طازج', 'Steamed Milk': 'حليب مبخّر', 'Latte Art': 'رسمة لاتيه', 'Hot Water': 'ماء ساخن',
  'Double Shot': 'جرعة مزدوجة', 'Golden Crema': 'كريما ذهبية', 'Silky Steamed Milk': 'حليب مبخّر ناعم', 'Double Ristretto': 'ريستريتو مزدوج',
  'Microfoam': 'رغوة ناعمة', 'Milk Foam': 'رغوة الحليب', 'Cocoa Dust': 'رشّة كاكاو', 'House Blend': 'خلطة نورة الخاصة', 'House Special': 'وصفة نورة الخاصة',
  'Ask Your Barista': 'اسأل الباريستا', 'Cinnamon': 'قرفة', 'Tiramisu': 'تيراميسو', 'House Recipe': 'وصفة خاصة', 'Rich Chocolate': 'شوكولاتة غنية',
  'Freshly Brewed': 'مُحضّر طازجًا', 'Rose': 'ورد', 'Hand-Poured Filter Coffee': 'قهوة مفلترة تُسكب يدويًا', 'Slow Brew': 'تحضير بطيء', 'Pour Over': 'تقطير يدوي',
  'Dragon Fruit': 'فاكهة التنين', 'White Mocha': 'موكا بيضاء', 'Ice': 'ثلج', 'Cold Milk': 'حليب بارد', 'Water': 'ماء', 'Milk': 'حليب', 'Chocolate': 'شوكولاتة',
  'House Slush': 'سلاش نورة', 'Crushed Ice': 'ثلج مجروش', 'Slow-Steeped': 'منقوع ببطء', 'Served Cold': 'يُقدَّم باردًا', 'Over Ice': 'على الثلج',
  'Hand-Poured': 'يُسكب يدويًا', 'Freshly Squeezed Oranges': 'برتقال معصور طازجًا', 'Fruit Smoothie': 'سموذي فواكه', 'Blended': 'مخفوق',
  'Iced Tea': 'شاي مثلّج', 'Passion Fruit': 'فاكهة الباشن', 'Fresh Lemon': 'ليمون طازج', 'Strawberry': 'فراولة', 'Blended Ice': 'ثلج مخفوق', 'Mango': 'مانجو',
  'Ceremonial-Grade Matcha': 'ماتشا من الدرجة الاحتفالية', '30 g': '30 غ', 'Bottled Matcha Drinks': 'مشروبات ماتشا معبّأة', 'Packed on Ice': 'على الثلج',
  'Frozen Yoghurt': 'زبادي مجمّد', 'Soft Serve': 'آيس كريم طري', 'No Added Sugar': 'بدون سكر مضاف',
  'Tomato Salsa': 'صلصة الطماطم', 'Poached Egg': 'بيض بوشيه', 'Sourdough': 'خبز العجين المخمّر', 'Sesame': 'سمسم', 'Dill': 'شبت',
  'Sautéed Mushrooms': 'فطر سوتيه', 'Cheese Sauce': 'صلصة الجبن', 'Avocado': 'أفوكادو', 'Toasted Sourdough': 'خبز عجين مخمّر محمّص',
  'Turkey Ham': 'لحم الديك الرومي', 'Classic Benedict': 'بنديكت كلاسيكي', 'Garlic Herb Cream': 'كريمة الثوم والأعشاب', 'Spicy Sauce': 'صلصة حارة',
  'Scrambled Egg': 'بيض مخفوق', 'Herb Spread': 'دهن الأعشاب', 'Oat Bread': 'خبز الشوفان', 'Omelette Egg': 'أومليت', 'Cheddar': 'شيدر',
  'Sriracha': 'سريراتشا', 'Grilled Chicken': 'دجاج مشوي', 'Jalapeño': 'هالبينو', 'Marinated Chicken Curry Filling': 'حشوة دجاج متبّل بالكاري',
  'Turkey': 'ديك رومي', 'Egg': 'بيض', 'Lettuce': 'خس', 'Tomato': 'طماطم', 'Focaccia': 'فوكاتشيا', 'Halloumi': 'حلومي', 'Pesto': 'بيستو',
  'Labneh': 'لبنة', 'Mozzarella': 'موزاريلا',

  // branches page
  'Branches — Noora Cafe Qatar': 'الفروع — نورة كافيه قطر',
  'Find your nearest Noora Cafe — eight branches across Qatar, from West Bay to Al Wakra.': 'اعثر على أقرب فرع لنورة كافيه — ثمانية فروع في أنحاء قطر، من الخليج الغربي إلى الوكرة.',
  'Eight branches.': 'ثمانية فروع.', 'One great taste.': 'ومذاق رائع واحد.', 'Eight branches. One great taste.': 'ثمانية فروع. ومذاق رائع واحد.',
  'From West Bay to Al Wakra, there’s always a Noora around the corner. Pick a branch to get directions, or let us find the nearest one to you.': 'من الخليج الغربي إلى الوكرة، هناك دائمًا فرع لنورة قريب منك. اختر فرعًا للحصول على الاتجاهات، أو دعنا نجد لك أقرب فرع.',
  'All 8 branches': 'جميع الفروع الثمانية', 'Find your Noora across Qatar': 'اعثر على فرع نورة في أنحاء قطر',
  'Slide through every branch, then tap to get directions or call ahead.': 'تصفّح جميع الفروع، ثم اضغط للحصول على الاتجاهات أو للاتصال مسبقًا.',
  'Fresh every visit': 'طازج في كل زيارة', 'Always good taste': 'مذاق رائع دائمًا', 'Not sure which is closest?': 'لست متأكدًا أيّها الأقرب؟',
  'Share your location and we’ll point you to the nearest Noora.': 'شارك موقعك وسنرشدك إلى أقرب فرع لنورة.',
  'Noora Cafe branches': 'فروع نورة كافيه', 'Previous branch': 'الفرع السابق', 'Next branch': 'الفرع التالي', 'Call Noora Cafe': 'اتصل بنورة كافيه',
  'Location isn’t available in this browser — pick a branch above.': 'خدمة الموقع غير متاحة في هذا المتصفح — اختر فرعًا من الأعلى.',
  'We couldn’t get your location — pick a branch above.': 'تعذّر تحديد موقعك — اختر فرعًا من الأعلى.',

  // catering page
  'Catering — Noora Cafe Qatar': 'الضيافة — نورة كافيه قطر',
  'Noora Cafe catering for weddings, corporate gatherings and family celebrations across Qatar. Call or WhatsApp us to plan your event.': 'خدمات ضيافة نورة كافيه لحفلات الزفاف وفعاليات الشركات والاحتفالات العائلية في أنحاء قطر. اتصل بنا أو راسلنا عبر واتساب لنخطط لمناسبتك.',
  'Catering for every': 'ضيافة لكل', 'celebration.': 'مناسبة.', 'Catering for every celebration.': 'ضيافة لكل مناسبة.',
  'Weddings, corporate gatherings and family celebrations — we bring a diverse Noora menu of specialty coffee, matcha and fresh bakes to your event.': 'حفلات الزفاف وفعاليات الشركات والاحتفالات العائلية — نقدّم في مناسبتك قائمة متنوعة من نورة تضم القهوة المختصة والماتشا والمخبوزات الطازجة.',
  'Call us': 'اتصل بنا', 'Call Us': 'اتصل بنا', 'MENU': 'القائمة', 'CATERING': 'الضيافة',
  'Weddings, corporate gatherings and family celebrations and more we bring a diverse Noora menu of specialty coffee, matcha and fresh bakes to your event.': 'حفلات الزفاف وفعاليات الشركات والاحتفالات العائلية وغيرها — نقدّم في مناسبتك قائمة متنوعة من نورة تضم القهوة المختصة والماتشا والمخبوزات الطازجة.', 'WhatsApp us': 'راسلنا عبر واتساب', 'branches across Qatar': 'فروع في أنحاء قطر',
  'menu categories to choose from': 'فئات في القائمة للاختيار منها', 'ways to book — call or WhatsApp': 'طريقتان للحجز — اتصال أو واتساب',
  'Weddings': 'حفلات الزفاف', 'Corporate': 'الشركات', 'Family celebrations': 'الاحتفالات العائلية', 'Wedding': 'زفاف', 'Family': 'عائلية', 'Other': 'أخرى',
  'Made for the moments that matter.': 'صُمّمت للّحظات التي تهمّك.', 'Tell us the occasion and we’ll shape the menu around it.': 'أخبرنا بالمناسبة وسنُعدّ القائمة بما يناسبها.',
  'Elegant coffee and sweet tables for your big day.': 'طاولات قهوة وحلويات أنيقة ليومك المميّز.', 'Corporate gatherings': 'فعاليات الشركات',
  'Meetings, launches and office mornings, fuelled properly.': 'اجتماعات وحفلات إطلاق وصباحات مكتبية، بطاقة كاملة.',
  'Birthdays, Eid and get-togethers — treats for everyone.': 'أعياد الميلاد والعيد واللقاءات — ضيافة تُرضي الجميع.',
  'A diverse menu, poured on site.': 'قائمة متنوعة، تُحضَّر في موقع مناسبتك.',
  'Choose from our café favourites and build a spread that suits your guests.': 'اختر من مفضّلات المقهى لدينا وكوّن ضيافة تناسب ضيوفك.',
  'Hot drinks': 'المشروبات الساخنة', 'Cold drinks': 'المشروبات الباردة', 'Sweets & croissants': 'الحلويات والكرواسون',
  'Breakfast & sandwiches': 'الفطور والساندويتشات', 'Healthy snacks': 'وجبات خفيفة صحية', 'Browse the full menu': 'تصفّح القائمة كاملة',
  'Planning is simple.': 'التخطيط سهل.', 'Tell us about your event': 'أخبرنا عن مناسبتك',
  'Send the date, guest count and occasion by phone, WhatsApp or the form below.': 'أرسل التاريخ وعدد الضيوف ونوع المناسبة عبر الهاتف أو واتساب أو النموذج أدناه.',
  'Shape the menu together': 'نُعدّ القائمة معًا', 'We’ll suggest drinks and bites from our menu to match your guests.': 'سنقترح مشروبات ولقيمات من قائمتنا تناسب ضيوفك.',
  'Enjoy the day': 'استمتع بيومك', 'Relax with your guests while Noora takes care of the coffee.': 'استرخِ مع ضيوفك بينما تتولّى نورة أمر القهوة.',
  'Let’s plan your event.': 'لنخطّط لمناسبتك.',
  'Fill this in and we’ll open WhatsApp with your details ready to send. Prefer to talk? Call us any time.': 'املأ النموذج وسنفتح واتساب ببياناتك جاهزة للإرسال. تفضّل الحديث؟ اتصل بنا في أي وقت.',
  'Your name': 'اسمك', 'Phone': 'الهاتف', 'Event date': 'تاريخ المناسبة', 'Number of guests': 'عدد الضيوف', 'Anything else?': 'أي تفاصيل أخرى؟',
  'Please add your name and phone number.': 'يُرجى إضافة اسمك ورقم هاتفك.', 'Send on WhatsApp': 'أرسل عبر واتساب', 'Occasion': 'المناسبة',
  'Location, timing, favourite drinks…': 'الموقع، التوقيت، المشروبات المفضّلة…',
  'A Noora coffee catering station with a barista serving guests at an evening event': 'ركن قهوة من نورة مع باريستا يخدم الضيوف في مناسبة مسائية',
  'A wedding dessert and coffee table with Noora cups, pastries and white flowers': 'طاولة حلويات وقهوة في حفل زفاف مع أكواب نورة ومعجنات وورود بيضاء',
  'A corporate coffee break with Noora cups, bottled matcha and pastry boxes in a Doha office': 'استراحة قهوة في مكتب بالدوحة مع أكواب نورة وماتشا معبّأة وصناديق معجنات',
  'A family celebration with a Noora gathering box of pastries, coffee and dates': 'احتفال عائلي مع صندوق تجمّعات من نورة فيه معجنات وقهوة وتمر',
};

const DAYS = { Sunday: 'الأحد', Monday: 'الإثنين', Tuesday: 'الثلاثاء', Wednesday: 'الأربعاء', Thursday: 'الخميس', Friday: 'الجمعة', Saturday: 'السبت' };
const MON = { Jan: 'يناير', Feb: 'فبراير', Mar: 'مارس', Apr: 'أبريل', May: 'مايو', Jun: 'يونيو', Jul: 'يوليو', Aug: 'أغسطس', Sep: 'سبتمبر', Oct: 'أكتوبر', Nov: 'نوفمبر', Dec: 'ديسمبر' };
const items = n => (n === 0 ? 'لا توجد منتجات' : n === 1 ? 'منتج واحد' : n === 2 ? 'منتجان' : n >= 3 && n <= 10 ? `${n} منتجات` : `${n} منتج`);

const LOWER = Object.fromEntries(Object.entries(D).map(([k, v]) => [k.toLowerCase(), v]));
const hit = s => D[s] ?? LOWER[s.toLowerCase()];
// only accept a pattern when each English piece it needs is actually known
const no = () => { throw 0; };
const must = s => { const r = tr(s); if (r === null || !s.trim()) throw 0; return r; };

const P = [
  [/^QAR (\d+(?:\.\d+)?)$/, m => `${m[1]} ر.ق`],
  [/^From QAR (\d+(?:\.\d+)?)$/, m => `من ${m[1]} ر.ق`],
  [/^QAR —$/, () => '—'],
  [/^(\d+) items?$/, m => items(+m[1])],
  [/^View order · (\d+) items?$/, m => `عرض الطلب · ${items(+m[1])}`],
  [/^Added$/, () => 'أُضيف'],
  [/^Added · (\d+)$/, m => `أُضيف · ${m[1]}`],
  [/^\+ (\d+) more$/, m => `+ ${m[1]} أخرى`],
  [/^Add (.+) to order$/, m => `أضِف ${must(m[1])} إلى الطلب`],
  [/^Add another (.+)$/, m => `أضِف ${must(m[1])} آخر`],
  [/^Remove (.+)$/, m => `إزالة ${must(m[1])}`],
  [/^Noora Cafe (.+) branch$/, m => `فرع نورة كافيه ${must(m[1])}`],
  [/^Noora Cafe, (.+)$/, m => `نورة كافيه، ${must(m[1])}`],
  [/^(.+), (\d+) of (\d+)$/, m => `${must(m[1])}، ${m[2]} من ${m[3]}`],
  [/^(\d+) of 8 branches across Qatar$/, m => `${m[1]} من 8 فروع في أنحاء قطر`],
  [/^Get directions to Noora Cafe, (.+) in Google Maps$/, m => `احصل على الاتجاهات إلى نورة كافيه، ${must(m[1])} على خرائط Google`],
  [/^About ([\d.]+) km from (.+)$/, m => `على بُعد نحو ${m[1]} كم من ${tr(m[2]) ?? m[2]}`],
  [/^Your nearest Noora is (.+) — about (\d+) km away\.$/, m => `أقرب فرع لنورة هو ${must(m[1])} — على بُعد نحو ${m[2]} كم.`],
  [/^([\d.]+) km$/, m => `${m[1]} كم`],
  [/^© (\d{4}) Noora Cafe\. All rights reserved\.$/, m => `© ${m[1]} نورة كافيه. جميع الحقوق محفوظة.`],
  [/^(\w+day)\s+(\d{1,2}) (\w{3}) (\d{2,4})(?: - (\d{2})\.(\d{2}))?$/, m => `${DAYS[m[1]] ?? no()} ${m[2]} ${MON[m[3]] ?? no()} ${m[4]}${m[5] ? ` - ${m[5]}:${m[6]}` : ''}`],
  [/^(.+) is coming to the website soon$/, m => `${must(m[1])} قريبًا على الموقع`],
  [/^The full (.+) selection is available at every branch\. Message us for today’s line-up\.$/, m => `تشكيلة ${must(m[1])} الكاملة متوفرة في جميع الفروع. راسلنا لمعرفة المتوفر اليوم.`],
  [/^Nothing matches “(.*)”\.$/, m => `لا توجد نتائج لـ “${m[1]}”.`],
  [/^Noora (.+)$/, m => `${must(m[1])} من نورة`],
];

const EMOJI = /^([\p{Extended_Pictographic}\uFE0F\u200D\s]+)?(.*?)([\s\p{Extended_Pictographic}\uFE0F\u200D]+)?$/u;

function tr(raw) {
  const s = raw.replace(/\s+/g, ' ').trim();
  if (!s || !/[A-Za-z]/.test(s) || /[\u0600-\u06FF]/.test(s)) return s;
  const h = hit(s); if (h !== undefined) return h;
  for (const [re, fn] of P) { const m = s.match(re); if (m) { try { return fn(m); } catch {} } }
  const e = s.match(EMOJI);
  if (e && (e[1] || e[3]) && e[2]) { const c = tr(e[2]); if (c !== null) return `${e[1] || ''}${c}${e[3] || ''}`; }
  if (s.includes(' · ')) { try { return s.split(' · ').map(must).join(' · '); } catch {} }
  if (/,/.test(s)) {
    const parts = s.split(/\s*,\s*/); const trail = parts.at(-1) === '' ? parts.pop() : null;
    try { return parts.map(must).join('، ') + (trail !== null ? '،' : ''); } catch {}
  }
  return null;
}

export const MISSING = new Set();
export function t(s) {
  if (!AR || s == null) return s;
  const r = tr(String(s));
  if (r === null) { MISSING.add(String(s).replace(/\s+/g, ' ').trim()); return s; }
  return r;
}
// ingredient lists: translate the whole list, then break it onto two lines again
export function tIng(ing) {
  if (!AR) return null;
  const flat = ing.replace(/\s*\n\s*/g, ' ');
  const whole = tr(flat);
  if (whole === null) { MISSING.add(flat); return null; }
  const parts = whole.split('، ');
  if (parts.length < 2) return whole;
  const cut = Math.ceil(parts.length / 2);
  return parts.slice(0, cut).join('، ') + '،<br>' + parts.slice(cut).join('، ');
}

const ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];
const SKIP = 'script,style,[data-no-i18n],.logo,.loader__word,.footer__wordmark';
function swapText(n) {
  const p = n.parentElement; if (!p || p.closest(SKIP)) return;
  const v = n.nodeValue; if (!/[A-Za-z]/.test(v)) return;
  const r = t(v); if (r === v) return;
  const lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0];
  n.nodeValue = lead + r + tail;
}
function swapAttrs(el) {
  if (el.closest(SKIP)) return;
  for (const a of ATTRS) { const v = el.getAttribute(a); if (v && /[A-Za-z]/.test(v)) { const r = t(v); if (r !== v) el.setAttribute(a, r); } }
}
export function translate(root) {
  if (!AR || !root) return;
  if (root.nodeType === 3) { swapText(root); return; }
  if (root.nodeType !== 1) return;
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n; while ((n = tw.nextNode())) swapText(n);
  swapAttrs(root); root.querySelectorAll('*').forEach(swapAttrs);
}

let started = false;
export function startI18n() {
  if (!AR || started) return; started = true;
  document.title = t(document.title);
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = t(md.content);
  translate(document.body);
  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'characterData') swapText(m.target);
      else if (m.type === 'attributes') swapAttrs(m.target);
      else m.addedNodes.forEach(translate);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  window.__i18nMissing = MISSING;
}
