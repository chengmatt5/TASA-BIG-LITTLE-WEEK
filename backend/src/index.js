require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');

const app = express();

// Configure CORS to allow the frontend origin (set FRONTEND_URL in Render/Vercel or leave open in dev)
const FRONTEND_URL = process.env.FRONTEND_URL || (process.env.NODE_ENV === 'production' ? undefined : 'http://localhost:5173');
const corsOptions = FRONTEND_URL ? { origin: FRONTEND_URL, credentials: true } : { origin: true };
app.use(cors(corsOptions));
app.use(express.json());

// Health check for deploy/platform probes
app.get('/health', (req, res) => res.json({ status: 'ok', frontend: FRONTEND_URL || 'not-set' }));

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on ${PORT} (frontend origin: ${FRONTEND_URL || 'any'})`));
