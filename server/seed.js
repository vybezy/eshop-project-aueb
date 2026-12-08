require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

const usersData = [
  {
    firstName: 'Admin',
    lastName: 'Admin',
    email: 'admin@platongym.gr',
    password: 'AdminPassword123!',
    role: 'Admin',
  },
  {
    firstName: 'ΓΕΩΡΓΟΣ',
    lastName: 'ΠΑΠΑΔΟΠΟΥΛΟΣ',
    email: 'georgepap@email.gr',
    password: 'UserPassword123!',
    role: 'User',
  },
];

const productsData = [
  {
    name: 'ΑΛΤΗΡΑΣ 20KG',
    description: 'Αλτήρας των 20kg.',
    category: 'ΑΛΤΗΡΕΣ & ΒΑΡΗ',
    price: 49.99,
    stock: 15,
    image: 'media/product_images/Αλτήρας 20kg.jpg',
  },
  {
    name: 'ΑΛΤΗΡΑΣ 15KG',
    description: 'Αλτήρας των 15kg.',
    category: 'ΑΛΤΗΡΕΣ & ΒΑΡΗ',
    price: 39.99,
    stock: 10,
    image: 'media/product_images/Αλτήρας 15kg.jpg',
  },
  {
    name: 'ΠΑΓΚΟΣ ΓΥΜΝΑΣΤΙΚΗΣ',
    description: 'Πάγκος Γυμναστικής με 8 ρυθμίσεις.',
    category: 'ΟΡΓΑΝΑ ΓΥΜΝΑΣΤΙΚΗΣ',
    price: 189.00,
    stock: 8,
    image: 'media/product_images/Πάγκος Γυμναστικής.webp',
  },
  {
    name: 'ΗΛΕΚΤΡΙΚΟΣ ΔΙΑΔΡΟΜΟΣ',
    description: 'Ηλεκτρικός διάδρομος τελευταίας τεχνολογίας με οθόνη.',
    category: 'ΟΡΓΑΝΑ ΓΥΜΝΑΣΤΙΚΗΣ',
    price: 499.99,
    stock: 5,
    image: 'media/product_images/Ηλεκτρικός Διάδρομος.jpeg',
  },
  {
    name: 'ΜΠΛΟΥΖΑ PLATON DRY-FIT',
    description: 'Μπλούζα με λογότυπο.',
    category: 'ΡΟYΧΙΣΜΟΣ',
    price: 24.50,
    stock: 12,
    image: 'media/product_images/Μπλούζα Platon Dry Fit.webp',
  },
  {
    name: 'ΦΟΡΜΑ PLATON',
    description: 'Φόρμα με λογότυπο.',
    category: 'ΡΟYΧΙΣΜΟΣ',
    price: 40.50,
    stock: 20,
    image: 'media/product_images/Φόρμα Platon.jpeg',
  },
  {
    name: 'PROTEIN 2KG',
    description: 'Πρωτεϊνικό συμπλήρωμα διατροφής 2kg.',
    category: 'ΣΥΜΠΛΗΡΩΜΑΤΑ & ΔΙΑΤΡΟΦΗ',
    price: 59.90,
    stock: 30,
    image: 'media/product_images/Protein 2kg.jpeg',
  },
  {
    name: 'CREATINE 1KG',
    description: 'Συμπλήρωμα διατροφής Κρεατίνης 1kg.',
    category: 'ΣΥΜΠΛΗΡΩΜΑΤΑ & ΔΙΑΤΡΟΦΗ',
    price: 49.90,
    stock: 40,
    image: 'media/product_images/Creatine 1kg.jpeg',
  },
  {
    name: 'ΙΜΑΝΤΕΣ CABLE CROSSOVER',
    description: 'Attachment για το μηχάνημα καλωδίου στο γυμναστήριο.',
    category: 'ΑΞΕΣΟΥΑΡ',
    price: 14.99,
    stock: 35,
    image: 'media/product_images/Ιμάντες Cable Crossover.jpeg',
  },
  {
    name: 'WRIST STRAPS',
    description: 'Ιμάντες για τους καρπούς για ενίσχυση.',
    category: 'ΑΞΕΣΟΥΑΡ',
    price: 9.99,
    stock: 18,
    image: 'media/product_images/Wrist Straps.jpeg',
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // delete prev data to avoid duplicates
    await Order.deleteMany({});
    await Product.deleteMany({});
    await User.deleteMany({});

    // used .save() so pre('save') is triggered and the password is hashed
    for (const userItem of usersData) {
      const user = new User(userItem);
      await user.save();
    }

    const insertedProducts = await Product.insertMany(productsData);

    console.log(
      `Seed completed successfully: ${usersData.length} users and ${insertedProducts.length} products inserted.`
    );
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
}

seedDatabase();