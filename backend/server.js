const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Route imports
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const flightRoutes = require('./routes/flightRoutes');
const airportRoutes = require('./routes/airportRoutes');
const passengerRoutes = require('./routes/passengerRoutes');
const seatRoutes = require('./routes/seatRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const couponRoutes = require('./routes/couponRoutes');

dotenv.config();

// Initialize DB connection
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    project: 'GoldenWing Luxury Airline API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Root API Greeting
app.get('/', (req, res) => {
  res.json({
    project: 'GoldenWing Luxury Airline Booking Backend API',
    version: '1.0.0',
    status: 'online',
    documentation: {
      auth: '/api/auth',
      users: '/api/users',
      flights: '/api/flights',
      airports: '/api/airports',
      passengers: '/api/passengers',
      seats: '/api/seats',
      bookings: '/api/bookings',
      payments: '/api/payments',
      coupons: '/api/coupons',
    },
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/flights', flightRoutes);
app.use('/api/airports', airportRoutes);
app.use('/api/passengers', passengerRoutes);
app.use('/api/seats', seatRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/coupons', couponRoutes);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`[GoldenWing Server] Running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

module.exports = app;
