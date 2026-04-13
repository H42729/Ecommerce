const { ObjectId } = require("mongodb");
const Review = require("../models/Review");

const reviews = [
  {
    _id: new ObjectId(),
    user:new ObjectId("65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f599444e"),
    rating: 5,
    comment:
      "Exceeded expectations! This phone is a game-changer. Lightning fast, stunning camera, incredible battery life. Best phone ever! ",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId("65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994451"),
    rating: 3,
    comment:
      "Good, not mind-blowing. Decent phone, not revolutionary. Average camera, battery life, performance.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994450"),
    rating: 2,
    comment:
      "Short battery life. Needs more frequent charging than advertised, especially with heavy usage.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId,
    user:new ObjectId("65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994452"),
    rating: 5,
    comment:
      "Multitasking master! Seamlessly handles all open apps and tasks. So happy with the performance!",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994453"),
    rating: 5,
    comment:
      "Powerhouse performer! This laptop screams speed! Handles demanding tasks like video editing and gaming with ease. Blazing fast processor, smooth multitasking, never a lag in sight. Highly recommend for power users!",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994454"),
    rating: 3,
    comment:
      "Almost perfect, except... Love the sleek design, comfortable keyboard, and powerful performance. However, the lack of touch screen functionality is a slight letdown.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994455"),
    rating: 5,
    comment:
      "Travel buddy goals! Lightweight, slim design, and long battery life make this laptop the perfect travel companion. Explores the world with me without weighing me down. Bonus points for the spill-resistant keyboard (coffee accidents happen!)",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994456"),
    rating: 5,
    comment:
      "Content creator's dream! Stunning visuals, vibrant colors, and exceptional color accuracy - the display is a masterpiece! Perfect for photo editing, graphic design, and even casual content creation.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994457"),
    rating: 3,
    comment:
      "Solid performer, but lacks pizzazz. Reliable and gets the job done, but the design feels a bit outdated and the display could be brighter. Good option for basic tasks at a reasonable price.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f599444f"),
    rating: 5,
    comment:
      "Intoxicatingly elegant! This perfume is like a warm embrace on a cool night. Sophisticated and timeless, it leaves a trail of compliments wherever I go. Perfect for special occasions or everyday luxury. ✨",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994458"),
    rating: 5,
    comment:
      "Confidence booster! This bold and citrusy fragrance is perfect for making a statement. The invigorating blend of grapefruit, bergamot, and vetiver is energizing and leaves me feeling empowered.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994459"),
    rating: 3,
    comment:
      "Pricey for the performance. While the scent is nice, the price tag might be a bit high compared to other similar fragrances in the market.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f599445a"),
    rating: 5,
    comment:
      "Unique and captivating! This perfume is unlike anything I've ever smelled before. The blend of exotic florals and earthy musk creates a mysterious and alluring aroma. Perfect for those who want to stand out from the crowd.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f599445b"),
    rating: 2,
    comment:
      "Artificial and chemical smell. This fragrance smells synthetic and unpleasant. Lacks the natural and fresh aroma I was hoping for.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f599445c"),
    rating: 5,
    comment:
      "Enchanting aroma! This fragrance is like a walk through a blooming garden. Fresh, floral notes with a hint of sweetness that lingers beautifully. Perfect for daytime wear and leaves a lasting impression.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f599445f"),
    rating: 5,
    comment:
      "Holy Grail Glow! This moisturizer transformed my dull skin! Deeply hydrates without feeling greasy, and the added vitamin C brightens my complexion beautifully. My skin feels plump, dewy, and radiant all day long.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994461"),
    rating: 2,
    comment:
      "Breakouts galore! This product ObjectId(did the opposite of its int)ended purpose and clogged my pores, leading to breakouts. Avoid if you have acne-prone skin.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f5994460"),
    rating: 3,
    comment:
      "Feels good, long-term results unclear. This mask feels refreshing and calming on the skin, but the long-term anti-aging benefits are not yet noticeable. Requires consistent use to see if it delivers on its promises.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f599445e"),
    rating: 3,
    comment:
      "Patch test recommended! This product ObjectId(contains potent ingredients) that might cause irritation for some skin types. Patch test before applying all over your face to avoid any reactions.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65c2526fdcd9253acfbaa731"),
    product:new ObjectId( "65a7e45902e12c44f599445d"),
    rating: 5,
    comment:
      "Kiss Dryness Goodbye! This hydrating serum is a game-changer for my dry skin. Locks in moisture all day long, leaving my skin feeling soft, comfortable, and plump. No more flaky patches or tight feeling!",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f599444e"),
    rating: 5,
    comment:
      "Great customer service! Quick and helpful in resolving a minor issue. Plus points for that!",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f5994450"),
    rating: 3,
    comment:
      "Slow software updates. Great phone, but software updates seem slow. Hopefully, this improves.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f5994451"),
    rating: 5,
    comment:
      "Camera king! Stunning photos and videos, even for non-professionals. Portrait mode is especially impressive!",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f5994452"),
    rating: 2,
    comment:
      "Bloatware overload! Unnecessary pre-installed apps I can't remove. Annoying!",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f5994453"),
    rating: 3,
    comment:
      "Upgradable potential! This laptop offers solid performance and a decent price point. However, some components are not user-upgradeable, limiting future customization.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f5994454"),
    rating: 2,
    comment:
      "Overheating issues. Prone to overheating during demanding tasks, making it uncomfortable to use for extended periods.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f5994455"),
    rating: 2,
    comment:
      "Stiff keyboard, ouch! Typing for long periods becomes painful on the uncomfortable keyboard. Consider an external keyboard for frequent use.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f5994456"),
    rating: 3,
    comment:
      "Gamer on a budget? Handles casual games well, but struggles with more demanding titles. Great battery life, portable design, but not ideal for hardcore gamers.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f5994457"),
    rating: 3,
    comment:
      "Gorgeous display, but... The stunning display comes at the cost of battery life. Frequent charging needed, especially for heavy users.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f599444f"),
    rating: 2,
    comment:
      "Headache in a bottle! The strong floral notes in this fragrance are too much for me. Gave me a headache after just a few minutes of wear.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f5994458"),
    rating: 2,
    comment:
      "Not as described. The online description and reviews painted a different picture. The actual scent is quite different and not what I expected.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f5994459"),
    rating: 5,
    comment:
      "Long-lasting love! This fragrance stays true to its scent all day long. No need for constant reapplication. The subtle notes unfold throughout the day, keeping the scent fresh and interesting.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f599445b"),
    rating: 5,
    comment:
      "Unique and captivating! This perfume is unlike anything I've ever smelled before. The blend of exotic florals and earthy musk creates a mysterious and alluring aroma. Perfect for those who want to stand out from the crowd.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f599445c"),
    rating: 1,
    comment:
      "Too sweet, feels cloying. This perfume is way too sugary and sweet for my taste. The scent gets overpowering quickly and becomes unpleasant.",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f59944a1"),
    rating: 1,
    comment:
      " Festival Fashionista! These holographic sunnies with their playful design turn heads and make a statement wherever I go. Perfect for adding a touch of festival flair to any outfit. ✨",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f59944a0"),
    rating: 3,
    comment:
      "Statement Shades, Bold Choice. These neon cat-eye sunnies are definitely eye-catching, but the bold design might not suit all styles and occasions. Be confident in your statement if you choose these!",
    createdAt: new Date(),
  },
  {
    _id: new ObjectId(),
    user:new ObjectId( "65b8e564ea5ce114184ccb96"),
    product:new ObjectId( "65a7e45902e12c44f59944a2"),
    rating: 3,
    comment:
      "Not As Dark As Expected. The tint on these sunglasses isn't as dark as advertised, offering less sun protection than anticipated. Choose lenses with a darker tint for strong sunlight conditions.",
    createdAt: new Date(),
  },
];

exports.seedReview = async () => {
  try {
    await Review.insertMany(reviews);
   // console.log("Review seeded successfully");
  } catch (error) {
    console.log(error);
  }
};