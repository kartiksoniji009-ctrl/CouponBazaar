const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

let memoryDb = [
  { id: 1, brand: 'Myntra', value: '₹1000', price: '₹400', category: 'fashion', expiry: '2024-12-31' },
  { id: 2, brand: 'Amazon', value: '₹500', price: '₹200', category: 'electronics', expiry: '2024-11-30' },
  { id: 3, brand: 'Flipkart', value: '₹2000', price: '₹800', category: 'electronics', expiry: '2025-01-15' },
  { id: 4, brand: 'Nike', value: '₹3000', price: '₹1200', category: 'footwear', expiry: '2024-12-15' },
  { id: 5, brand: 'Nykaa', value: '₹800', price: '₹199', category: 'beauty', expiry: '2024-10-20' },
  { id: 6, brand: 'Ajio', value: '₹1500', price: '₹600', category: 'fashion', expiry: '2024-11-25' },
];

app.get('/', (req, res) => res.send('CouponBazaar API is running!'));

app.get('/api/coupons', (req, res) => {
  res.json(memoryDb);
});

app.post('/api/coupons/sell', (req, res) => {
  try {
    console.log("📥 Naya Coupon Sell Request Aaya:", req.body);
    
    // Naya coupon banayein
    const newCoupon = { 
      id: Date.now(), 
      brand: req.body.brand,
      value: req.body.value,
      price: req.body.price,
      category: req.body.category,
      expiry: req.body.expiry
    };
    
    memoryDb.push(newCoupon);
    res.status(201).json({ message: "Coupon listed successfully!", coupon: newCoupon });
  } catch (error) {
    console.error("Error in sell API:", error);
    res.status(500).json({ message: "Error listing coupon" });
  }
});

app.delete('/api/coupons/:id', (req, res) => {
  const id = parseInt(req.params.id);
  memoryDb = memoryDb.filter(c => c.id !== id);
  res.json({ message: "Coupon deleted successfully!" });
});

app.post('/api/verify-utr', (req, res) => {
  const { utr, amount } = req.body;
  if (utr && utr.length === 12 && /^\d+$/.test(utr)) {
    return res.json({ verified: true, message: "Payment verified successfully!" });
  } else {
    return res.status(400).json({ verified: false, message: "Invalid UTR format." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));