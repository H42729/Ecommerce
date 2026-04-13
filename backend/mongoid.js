const { ObjectId } = require('mongodb');

for (let i = 0; i < 20; i++) {
  console.log(new ObjectId().toString());
}
console.log("authRoutes:", typeof authRoutes); // Should log 'function' or 'object'
console.log("userRoutes:", typeof userRoutes);
console.log("productRoutes:", typeof productRoutes);
console.log("orderRoutes:", typeof orderRoutes);
console.log("cartRoutes:", typeof cartRoutes);
console.log("brandRoutes:", typeof brandRoutes);
console.log("categoryRoutes:", typeof categoryRoutes);
console.log("addressRoutes:", typeof addressRoutes);
console.log("reviewRoutes:", typeof reviewRoutes);
console.log("wishlistRoutes:", typeof wishlistRoutes);

