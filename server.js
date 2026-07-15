const express = require('express');
const app = express();
const db = require('./db');
const cattleRoutes = require('./routes/cattleRoutes');
const auth = require('./routes/auth');
const rationRoutes = require('./routes/ration');
const forumRoutes = require('./routes/forum');
const reportRoutes = require('./routes/reports');
const cors = require('cors');

require('dotenv').config();

if (!process.env.JWT_SECRET) {
  console.warn('Warning: JWT_SECRET is not defined in environment variables. Using a development fallback secret.');
}

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const path = require('path');

app.use('/user', auth);
app.use('/cattle', cattleRoutes);
app.use('/ration', rationRoutes);
app.use('/forum', forumRoutes);
app.use('/reports', reportRoutes);

const clientDist = path.join(__dirname, 'client', 'dist');
app.use(express.static(clientDist));
app.get('*', (req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
