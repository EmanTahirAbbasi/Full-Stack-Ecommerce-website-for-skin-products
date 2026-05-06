const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const connectDB = require('./db');

// Connect to Database
connectDB();


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route for Testing
app.get('/', (req, res) => {
    res.send('Backend is running successfully!');
});

const User = require('./models/User');

// --- STEP 5: User Registration (Signup) ---
app.post('/signup', async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Save new user (Plain text password as requested)
        const newUser = new User({ fullName, email, password });
        await newUser.save();

        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- STEP 6: User Login (Authentication) ---
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }

        // Check password (Plain text comparison as requested)
        if (user.password !== password) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }

        // Return User ID
        res.json({
            message: 'Login Successful',
            userId: user._id,
            fullName: user.fullName
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});



const Admin = require('./models/Admin');

// --- ADMIN LOGIN (Separate Model) ---
app.post('/admin/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find admin in Admin collection
        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(400).json({ message: 'Invalid Admin Credentials' });
        }

        // Check password
        if (admin.password !== password) {
            return res.status(400).json({ message: 'Invalid Admin Credentials' });
        }

        // Return Success
        res.json({
            message: 'Admin Login Successful',
            isAdmin: true
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

const Product = require('./models/Product');
const Cart = require('./models/Cart');
const Order = require('./models/Order');
const Contact = require('./models/Contact');

// --- STEP 9: Contact Form Submission ---
app.post('/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const newContact = new Contact({ name, email, message });
        await newContact.save();

        res.status(201).json({ message: 'Message sent successfully!' });
    } catch (error) {
        console.error('Contact Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- STEP 8.5: Search Products ---
app.get('/products/search', async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) return res.json([]);

        // Regex for case-insensitive partial match
        const products = await Product.find({
            productName: { $regex: query, $options: 'i' }
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- STEP 8: Fetch Products ---
app.get('/products', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- ADMIN PANEL: CRUD Operations ---

// 0. GET Single Product by ID
app.get('/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// 1. ADD Product
app.post('/products', async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).json({ message: 'Product Added Successfully', product });
    } catch (error) {
        res.status(500).json({ message: 'Error adding product', error });
    }
});

// 2. UPDATE Product
app.put('/products/:id', async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ message: 'Product Updated', product: updatedProduct });
    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error });
    }
});

// 3. DELETE Product
app.delete('/products/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product Deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error });
    }
});

// --- STEP 9: Add to Cart ---
app.post('/cart/add', async (req, res) => {
    try {
        const { userId, productId, size, quantity } = req.body;

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({ userId, items: [] });
        }

        // Check if product exists in cart
        const itemIndex = cart.items.findIndex(p => p.productId == productId && p.size === size);

        if (itemIndex > -1) {
            // Update quantity
            cart.items[itemIndex].quantity += quantity;
        } else {
            // Add new item
            cart.items.push({ productId, size, quantity });
        }

        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- STEP 10: View Cart ---
app.get('/cart/:userId', async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId }).populate('items.productId');
        if (!cart) return res.json([]);

        // Filter out null products (in case products were deleted)
        const validItems = cart.items.filter(item => item.productId !== null);

        // Optional: Update the cart in DB to remove these ghost items permanently
        if (validItems.length !== cart.items.length) {
            cart.items = validItems;
            await cart.save();
        }

        res.json(validItems);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- STEP 11: Update Quantity / Size ---
app.post('/cart/update', async (req, res) => {
    try {
        const { userId, productId, size, quantity } = req.body;

        const cart = await Cart.findOne({ userId });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        const itemIndex = cart.items.findIndex(p => p.productId == productId && p.size === size);

        if (itemIndex > -1) {
            if (quantity > 0) {
                cart.items[itemIndex].quantity = quantity;
            } else {
                cart.items.splice(itemIndex, 1); // Remove if quantity 0
            }
            await cart.save();
            res.json(cart);
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- STEP 12: Buy Now (Create Order) ---
app.post('/order', async (req, res) => {
    try {
        const { userId, items } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'No items in order' });
        }

        console.log(`--- ORDER PROCESSING FOR USER ${userId} ---`);
        let calculatedTotal = 0;
        const processedItems = [];

        for (const item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                console.log(`Error: Product ${item.productId} not found`);
                return res.status(404).json({ message: `Product ${item.productName} no longer exists` });
            }

            const itemPrice = Number(product.price);
            const itemQty = Number(item.quantity);
            const itemSubtotal = itemPrice * itemQty;

            console.log(`Item: ${product.productName} | Price: ${itemPrice} | Qty: ${itemQty} | Subtotal: ${itemSubtotal}`);

            calculatedTotal += itemSubtotal;

            processedItems.push({
                productId: product._id,
                productName: product.productName,
                price: itemPrice,
                quantity: itemQty,
                size: item.size
            });
        }

        console.log(`FINAL CALCULATED TOTAL: ${calculatedTotal}`);

        // Generate a robust unique ID
        const generatedId = `ORD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

        const newOrder = new Order({
            orderId: generatedId,
            userId,
            items: processedItems,
            totalAmount: calculatedTotal,
            orderStatus: 'Confirmed'
        });

        const savedOrder = await newOrder.save();
        console.log(`Order Saved Successfully: ${savedOrder.orderId}`);

        // Clear Cart
        await Cart.findOneAndDelete({ userId });

        res.status(201).json({
            message: 'Order Placed Successfully',
            orderId: savedOrder.orderId,
            totalAmount: savedOrder.totalAmount
        });
    } catch (error) {
        console.error('CRITICAL ORDER ERROR:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// --- STEP 13: Order Visibility ---
app.get('/orders/:userId', async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});


// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

