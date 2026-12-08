require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

const usersData = [
  {
    firstName: 'Πλάτων',
    lastName: 'Διαχειριστής',
    email: 'admin@platon-gym.gr',
    password: 'AdminPassword123!',
    role: 'Admin',
  },
  {
    firstName: 'Νίκος',
    lastName: 'Αθλητής',
    email: 'user@platon-gym.gr',
    password: 'UserPassword123!',
    role: 'User',
  },
];

const productsData = [
  {
    name: 'Ρυθμιζόμενοι Αλτήρες 2x24kg',
    description: 'Σετ ρυθμιζόμενων αλτήρων με μηχανισμό ταχείας αλλαγής κιλών για οικιακή χρήση.',
    category: 'Ελεύθερα Βάρη',
    price: 189.0,
    stock: 15,
    image: '/images/adjustable-dumbbells.jpg',
  },
  {
    name: 'Ολυμπιακή Μπάρα 20kg (220cm)',
    description: 'Ατσάλινη μπάρα διαμέτρου 50mm στα μανίκια με αντιολισθητική χάραξη.',
    category: 'Μπάρες & Δίσκοι',
    price: 210.0,
    stock: 10,
    image: '/images/olympic-barbell.jpg',
  },
  {
    name: 'Σετ Πλάκες Βαρών Καουτσούκ 100kg',
    description: 'Πλάκες 50mm με επένδυση καουτσούκ για προστασία δαπέδου και μείωση θορύβου.',
    category: 'Μπάρες & Δίσκοι',
    price: 295.0,
    stock: 8,
    image: '/images/rubber-weight-plates.jpg',
  },
  {
    name: 'Power Rack / Κλωβός Ισχύος',
    description: 'Στιβαρός μεταλλικός κλωβός με μπάρες ασφαλείας και μονόζυγο έλξεων.',
    category: 'Racks & Πάγκοι',
    price: 460.0,
    stock: 5,
    image: '/images/power-rack.jpg',
  },
  {
    name: 'Πάγκος Γυμναστικής Πολλαπλών Θέσεων',
    description: 'Ρυθμιζόμενη πλάτη σε επίπεδη, επικλινή και κάθετη θέση με ενισχυμένη ταπετσαρία.',
    category: 'Racks & Πάγκοι',
    price: 155.0,
    stock: 12,
    image: '/images/adjustable-bench.jpg',
  },
  {
    name: 'Kettlebell Χυτοσίδηρου 16kg',
    description: 'Ενιαία χύτευση με ματ επίστρωση και άνετη λαβή για swings, snatch και λειτουργική προπόνηση.',
    category: 'Λειτουργική Προπόνηση',
    price: 54.0,
    stock: 20,
    image: '/images/kettlebell-16kg.jpg',
  },
  {
    name: 'Στρώμα Γυμναστικής Υψηλής Πυκνότητας 15mm',
    description: 'Αντιολισθητικό στρώμα για ασκήσεις εδάφους, διατάσεις και core.',
    category: 'Αξεσουάρ',
    price: 32.0,
    stock: 30,
    image: '/images/gym-mat.jpg',
  },
  {
    name: 'Σετ Λάστιχα Αντίστασης (5 Επίπεδα)',
    description: 'Λάστιχα διαφορετικής αντίστασης για προθέρμανση, υποβοήθηση έλξεων και ενδυνάμωση.',
    category: 'Λειτουργική Προπόνηση',
    price: 24.0,
    stock: 40,
    image: '/images/resistance-bands.jpg',
  },
  {
    name: 'Σχοινάκι Ταχύτητας με Ρουλεμάν',
    description: 'Ελαφρύ σχοινάκι με ρυθμιζόμενο συρματόσχοινο για καρδιοαναπνευστική αντοχή.',
    category: 'Καρδιοαναπνευστικά',
    price: 18.0,
    stock: 35,
    image: '/images/speed-rope.jpg',
  },
  {
    name: 'Μονόζυγο Πόρτας Χωρίς Βίδες',
    description: 'Μονόζυγο πολλαπλών λαβών που τοποθετείται σταθερά σε κάσα πόρτας.',
    category: 'Racks & Πάγκοι',
    price: 39.0,
    stock: 18,
    image: '/images/doorway-pullup-bar.jpg',
  },
  {
    name: 'Medicine Ball Δερμάτινη 9kg',
    description: 'Μπάλα ιατρικής γυμναστικής για ρίψεις, slams και εκρηκτικότητα.',
    category: 'Λειτουργική Προπόνηση',
    price: 48.0,
    stock: 14,
    image: '/images/medicine-ball.jpg',
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Καθαρισμός προηγούμενων δεδομένων ώστε να μην δημιουργούνται διπλότυπα
    await Order.deleteMany({});
    await Product.deleteMany({});
    await User.deleteMany({});

    // Χρήση .save() αντί για insertMany ώστε να τρέξει το pre('save') hook για hashing του password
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