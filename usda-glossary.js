// =============================================================================
// Hebrew → English food words, used only to turn a Hebrew search into an English
// query for USDA FoodData Central (whose food names are English only).
// The participant always sees the English query and picks from English results,
// so a missing or rough word here can never change a recorded value.
// Keys are matched after the app's normalizeText() (no geresh / quotes, lower case).
// Multi-word keys win over single words. Keep translations unambiguous: foods
// that are Israeli-specific (e.g. גבינה לבנה, במבה) belong in Tzameret, not here.
// =============================================================================
window.USDA_HE_EN = {
    // ---- Vegetables
    'עגבניה': 'tomato', 'עגבנייה': 'tomato', 'עגבניות': 'tomatoes', 'עגבניות שרי': 'cherry tomatoes', 'עגבניית שרי': 'cherry tomatoes',
    'מלפפון': 'cucumber', 'מלפפונים': 'cucumber', 'מלפפון חמוץ': 'pickles cucumber', 'חמוצים': 'pickles',
    'גזר': 'carrot', 'גזרים': 'carrots', 'בצל': 'onion', 'בצלים': 'onions', 'בצל ירוק': 'scallions', 'שום': 'garlic',
    'תפוח אדמה': 'potato', 'תפוחי אדמה': 'potatoes', 'תפוד': 'potato', 'תפודים': 'potatoes', 'בטטה': 'sweet potato', 'בטטות': 'sweet potato',
    'פלפל': 'pepper', 'פלפל אדום': 'red pepper', 'פלפל ירוק': 'green pepper', 'פלפל צהוב': 'yellow pepper', 'פלפל חריף': 'hot chili pepper', 'גמבה': 'sweet pepper',
    'חסה': 'lettuce', 'כרוב': 'cabbage', 'כרוב סגול': 'red cabbage', 'כרובית': 'cauliflower', 'ברוקולי': 'broccoli', 'כרוב ניצנים': 'brussels sprouts',
    'קישוא': 'zucchini', 'קישואים': 'zucchini', 'חציל': 'eggplant', 'חצילים': 'eggplant', 'דלעת': 'pumpkin', 'דלורית': 'butternut squash',
    'תרד': 'spinach', 'סלק': 'beets', 'צנון': 'radish', 'צנונית': 'radish', 'סלרי': 'celery', 'שומר': 'fennel', 'ארטישוק': 'artichoke',
    'אספרגוס': 'asparagus', 'פטריות': 'mushrooms', 'פטריה': 'mushroom', 'פטרייה': 'mushroom', 'תירס': 'corn', 'אפונה': 'peas',
    'שעועית ירוקה': 'green beans', 'קולרבי': 'kohlrabi', 'לפת': 'turnip', 'כרישה': 'leeks', 'קייל': 'kale', 'רוקט': 'arugula', 'ארוגולה': 'arugula',
    'נבטים': 'sprouts', 'פטרוזיליה': 'parsley', 'כוסברה': 'cilantro', 'שמיר': 'dill', 'נענע': 'mint', 'בזיליקום': 'basil', 'זיתים': 'olives', 'זית': 'olive',
    'אבוקדו': 'avocado', 'ירקות': 'vegetables', 'ירק': 'vegetable', 'סלט': 'salad', 'סלט ירקות': 'vegetable salad', 'סלט ירוק': 'green salad',
    // ---- Fruit
    'תפוח': 'apple', 'תפוחים': 'apples', 'תפוח עץ': 'apple', 'בננה': 'banana', 'בננות': 'bananas', 'תפוז': 'orange', 'תפוזים': 'oranges',
    'קלמנטינה': 'clementine', 'מנדרינה': 'tangerine', 'אשכולית': 'grapefruit', 'לימון': 'lemon', 'ליים': 'lime', 'ענבים': 'grapes', 'ענב': 'grapes',
    'אבטיח': 'watermelon', 'מלון': 'melon cantaloupe', 'אגס': 'pear', 'אגסים': 'pears', 'אפרסק': 'peach', 'אפרסקים': 'peaches', 'נקטרינה': 'nectarine',
    'שזיף': 'plum', 'שזיפים': 'plums', 'משמש': 'apricot', 'משמשים': 'apricots', 'דובדבן': 'cherries', 'דובדבנים': 'cherries',
    'תות': 'strawberries', 'תותים': 'strawberries', 'תות שדה': 'strawberries', 'אוכמניות': 'blueberries', 'פטל': 'raspberries', 'חמוציות': 'cranberries',
    'מנגו': 'mango', 'אננס': 'pineapple', 'קיווי': 'kiwi', 'פפאיה': 'papaya', 'רימון': 'pomegranate', 'תאנה': 'figs', 'תאנים': 'figs',
    'תמר': 'dates', 'תמרים': 'dates', 'צימוקים': 'raisins', 'פירות יבשים': 'dried fruit', 'פרי': 'fruit', 'פירות': 'fruit', 'קוקוס': 'coconut',
    'אפרסמון': 'persimmon', 'גויאבה': 'guava', 'ליצי': 'litchi', 'פסיפלורה': 'passion fruit', 'שסק': 'loquat',
    // ---- Dairy & eggs
    'חלב': 'milk', 'חלב סויה': 'soymilk', 'חלב שקדים': 'almond milk', 'חלב שיבולת שועל': 'oat milk', 'חלב דל שומן': 'milk lowfat', 'חלב מלא': 'milk whole',
    'גבינה': 'cheese', 'גבינות': 'cheese', 'קוטג': 'cottage cheese', 'גבינת קוטג': 'cottage cheese', 'שמנת': 'cream', 'שמנת חמוצה': 'sour cream',
    'שמנת מתוקה': 'heavy cream', 'גבינת שמנת': 'cream cheese', 'מוצרלה': 'mozzarella', 'פרמזן': 'parmesan', 'צדר': 'cheddar', 'צ׳דר': 'cheddar',
    'גאודה': 'gouda', 'פטה': 'feta', 'ריקוטה': 'ricotta', 'מסקרפונה': 'mascarpone', 'חלומי': 'halloumi', 'ברי': 'brie', 'קממבר': 'camembert',
    'יוגורט': 'yogurt', 'יוגורט יווני': 'greek yogurt', 'קפיר': 'kefir', 'חמאה': 'butter', 'גלידה': 'ice cream',
    'ביצה': 'egg', 'ביצים': 'eggs', 'חביתה': 'omelet', 'ביצה קשה': 'egg hard-boiled', 'ביצה רכה': 'egg soft-boiled', 'ביצת עין': 'egg fried', 'חלבון ביצה': 'egg white', 'חלמון': 'egg yolk',
    // ---- Meat, poultry, fish
    'עוף': 'chicken', 'חזה עוף': 'chicken breast', 'שניצל': 'chicken breaded fried', 'כרעיים': 'chicken leg', 'שוק עוף': 'chicken drumstick', 'כנפיים': 'chicken wings',
    'פרגית': 'chicken thigh', 'פרגיות': 'chicken thigh', 'הודו': 'turkey', 'חזה הודו': 'turkey breast', 'בשר': 'beef', 'בקר': 'beef', 'בשר בקר': 'beef',
    'בשר טחון': 'ground beef', 'סטייק': 'beef steak', 'אנטריקוט': 'beef ribeye', 'קציצות': 'meatballs', 'קציצה': 'meatball', 'המבורגר': 'hamburger',
    'כבש': 'lamb', 'טלה': 'lamb', 'כבד': 'liver', 'נקניק': 'sausage', 'נקניקיה': 'frankfurter', 'נקניקייה': 'frankfurter', 'נקניקיות': 'frankfurter',
    'סלמי': 'salami', 'פסטרמה': 'pastrami', 'קבב': 'kebab', 'שווארמה': 'shawarma', 'חזיר': 'pork', 'בייקון': 'bacon',
    'דג': 'fish', 'דגים': 'fish', 'סלמון': 'salmon', 'סלומון': 'salmon', 'טונה': 'tuna', 'טונה בשמן': 'tuna canned in oil', 'טונה במים': 'tuna canned in water',
    'אמנון': 'tilapia', 'בקלה': 'cod', 'מוסר': 'sea bass', 'דניס': 'sea bream', 'סרדינים': 'sardines', 'הרינג': 'herring', 'מקרל': 'mackerel', 'פורל': 'trout',
    'שרימפס': 'shrimp', 'חסילונים': 'shrimp', 'קלמרי': 'squid', 'סושי': 'sushi',
    // ---- Grains, bread, pasta
    'לחם': 'bread', 'לחם מלא': 'bread whole wheat', 'לחם לבן': 'bread white', 'לחם שיפון': 'bread rye', 'פיתה': 'pita', 'פיתות': 'pita', 'לחמניה': 'roll', 'לחמנייה': 'roll',
    'באגט': 'french bread', 'בייגל': 'bagel', 'חלה': 'challah', 'פירה': 'mashed potatoes', 'כורכום': 'turmeric', 'קינמון': 'cinnamon', 'זנגביל': 'ginger', 'פפריקה': 'paprika', 'כמון': 'cumin', 'טורטיה': 'tortilla', 'לאפה': 'flatbread', 'מצה': 'matzo', 'קרקר': 'crackers', 'קרקרים': 'crackers', 'פריכיות': 'rice cakes',
    'אורז': 'rice', 'אורז לבן': 'rice white', 'אורז מלא': 'rice brown', 'פסטה': 'pasta', 'ספגטי': 'spaghetti', 'אטריות': 'noodles', 'פתיתים': 'couscous pearl', 'קוסקוס': 'couscous',
    'בורגול': 'bulgur', 'קינואה': 'quinoa', 'כוסמת': 'buckwheat', 'שיבולת שועל': 'oats', 'קוואקר': 'oatmeal', 'דייסה': 'oatmeal', 'גרנולה': 'granola', 'דגני בוקר': 'cereal',
    'קורנפלקס': 'corn flakes', 'קמח': 'flour', 'פנקייק': 'pancakes', 'וופל': 'waffle', 'קרואסון': 'croissant', 'בורקס': 'pastry puff', 'פיצה': 'pizza', 'כריך': 'sandwich',
    // ---- Legumes, nuts, seeds
    'חומוס': 'hummus', 'גרגרי חומוס': 'chickpeas', 'עדשים': 'lentils', 'שעועית': 'beans', 'שעועית לבנה': 'white beans', 'שעועית אדומה': 'kidney beans', 'שעועית שחורה': 'black beans',
    'פול': 'fava beans', 'אדממה': 'edamame', 'סויה': 'soybeans', 'טופו': 'tofu', 'פלאפל': 'falafel', 'טחינה': 'tahini', 'שומשום': 'sesame seeds',
    'אגוזים': 'walnuts', 'אגוזי מלך': 'walnuts', 'שקדים': 'almonds', 'שקד': 'almonds', 'בוטנים': 'peanuts', 'חמאת בוטנים': 'peanut butter', 'קשיו': 'cashew',
    'פיסטוק': 'pistachio', 'פקאן': 'pecans', 'לוז': 'hazelnuts', 'אגוזי לוז': 'hazelnuts', 'אגוזי ברזיל': 'brazil nuts', 'מקדמיה': 'macadamia',
    'גרעינים': 'sunflower seeds', 'גרעיני חמניה': 'sunflower seeds', 'גרעיני דלעת': 'pumpkin seeds', 'צ׳יה': 'chia seeds', 'ציה': 'chia seeds', 'פשתן': 'flaxseed',
    // ---- Fats, condiments, sweets
    'שמן': 'oil', 'שמן זית': 'olive oil', 'שמן קנולה': 'canola oil', 'מרגרינה': 'margarine', 'מיונז': 'mayonnaise', 'קטשופ': 'ketchup', 'חרדל': 'mustard',
    'רוטב': 'sauce', 'רסק עגבניות': 'tomato paste', 'רוטב עגבניות': 'tomato sauce', 'רוטב סויה': 'soy sauce', 'חומץ': 'vinegar', 'מלח': 'salt',
    'סוכר': 'sugar', 'דבש': 'honey', 'סילאן': 'date syrup', 'ריבה': 'jam', 'שוקולד': 'chocolate', 'שוקולד מריר': 'chocolate dark', 'שוקולד חלב': 'chocolate milk chocolate',
    'עוגה': 'cake', 'עוגיות': 'cookies', 'עוגייה': 'cookie', 'עוגיה': 'cookie', 'סופגניה': 'doughnut', 'דונאט': 'doughnut', 'ממתקים': 'candy', 'סוכריות': 'candy',
    'חטיף': 'snack bar', 'חטיף אנרגיה': 'energy bar', 'חטיף חלבון': 'protein bar', 'צ׳יפס': 'french fries', 'ציפס': 'french fries', 'צ׳יפס שקית': 'potato chips',
    'פופקורן': 'popcorn', 'בייגלה': 'pretzels', 'חלבה': 'halva', 'מרציפן': 'marzipan', 'פודינג': 'pudding', 'ג׳לי': 'gelatin dessert', 'גלי': 'gelatin dessert',
    // ---- Drinks
    'מים': 'water', 'קפה': 'coffee', 'אספרסו': 'espresso', 'קפוצ׳ינו': 'cappuccino', 'קפוצינו': 'cappuccino', 'לאטה': 'latte', 'תה': 'tea',
    'מיץ': 'juice', 'מיץ תפוזים': 'orange juice', 'מיץ תפוחים': 'apple juice', 'מיץ ענבים': 'grape juice', 'משקה': 'beverage', 'קולה': 'cola', 'סודה': 'soda',
    'בירה': 'beer', 'יין': 'wine', 'יין אדום': 'red wine', 'יין לבן': 'white wine', 'וודקה': 'vodka', 'וויסקי': 'whiskey', 'שייק': 'shake', 'שייק חלבון': 'protein shake',
    'סמוטי': 'smoothie', 'אבקת חלבון': 'protein powder', 'מרק': 'soup', 'מרק עוף': 'chicken soup', 'מרק ירקות': 'vegetable soup', 'מרק עדשים': 'lentil soup',
    // ---- Preparation & descriptors (appended to the food words)
    'מבושל': 'cooked', 'מבושלת': 'cooked', 'מבושלים': 'cooked', 'מבושלות': 'cooked', 'לא מבושל': 'raw', 'חי': 'raw', 'טרי': 'fresh', 'טריה': 'fresh', 'טרייה': 'fresh',
    'אפוי': 'baked', 'אפויה': 'baked', 'אפויים': 'baked', 'מטוגן': 'fried', 'מטוגנת': 'fried', 'מטוגנים': 'fried', 'צלוי': 'roasted', 'צלויה': 'roasted', 'קלוי': 'roasted', 'קלויים': 'roasted',
    'על האש': 'grilled', 'בגריל': 'grilled', 'צרוב': 'grilled', 'מאודה': 'steamed', 'מאודים': 'steamed', 'שלוק': 'boiled', 'מבושל במים': 'boiled',
    'קפוא': 'frozen', 'קפואים': 'frozen', 'משומר': 'canned', 'משומרים': 'canned', 'שימורים': 'canned', 'מיובש': 'dried', 'מיובשים': 'dried', 'יבש': 'dry',
    'טחון': 'ground', 'מלא': 'whole', 'מלאה': 'whole', 'דל שומן': 'low fat', 'דיאט': 'diet', 'ללא סוכר': 'sugar free', 'מתוק': 'sweetened', 'מלוח': 'salted',
    'ללא מלח': 'unsalted', 'אורגני': 'organic', 'עם עור': 'with skin', 'בלי עור': 'without skin', 'ללא עור': 'without skin', 'אדום': 'red', 'ירוק': 'green',
    'צהוב': 'yellow', 'לבן': 'white', 'שחור': 'black', 'מתוקה': 'sweet', 'חריף': 'hot', 'קטן': 'small', 'גדול': 'large', 'עם': 'with', 'בלי': 'without'
};
