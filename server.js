const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();
const connectDB = require('./config/db');

// ✅ 1. Express app
const app = express();

// ✅ 2. Middlewares
app.use(cors({
  origin: 'http://localhost:3000',  // ✅ Frontend port 3000
  credentials: true                
}));
app.use(express.json());          
app.use(cookieParser());          

// ✅ 3. connectDB
connectDB();

// ✅ 4. Routes
app.use('/api/auth', require('./routes/auth'));           
app.use('/api/users', require('./routes/user'));
app.use('/api/restaurants', require('./routes/restaurant'));
app.use('/api/foods', require('./routes/food'));
app.use('/api/commandes', require('./routes/commande'));

app.get('/', (req, res) => {
  res.send('API Gabes Food fonctionne ✅ - Auth جاهز!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
