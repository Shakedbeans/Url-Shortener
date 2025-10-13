import express from 'express';
import { sequelize } from './models/index.js';
import urlRoutes from './routes/urlRoutes.js';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/url', urlRoutes);

// Home route
app.get('/', (req, res) => {
  res.json({ message: 'URL Shortener API' });
});

// Sync database and start server
const PORT = process.env.PORT || 3000;

sequelize.sync({ force: false })
  .then(() => {
    console.log('✅ Database connected');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(error => {
    console.error('❌ Database connection failed:', error);
  });

export default app;