require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('./generated/client');
const path = require('path');
const multer = require('multer');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const rateLimit = require('express-rate-limit');

const prisma = new PrismaClient();
const app = express();
const port = process.env.PORT || 3001;

// Rate limiter for Contact Form to prevent Bots/Spam
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: { error: "Trop de tentatives. Veuillez réessayer dans 15 minutes." }
});

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Debug: log all incoming requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});


const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key_here_please_change_later';

// --- MULTER STORAGE CONFIG ---
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// --- IMAGE UPLOAD ENDPOINT ---
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  const imageUrl = `/uploads/${req.file.filename}`;
  res.json({ imageUrl });
});

// Middleware to authenticate JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// --- AUTHENTICATION ---
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


// --- SECTIONS ---
// Public: Fetch all sections for a specific page, ordered by the `order` field
app.get('/api/sections', async (req, res) => {
  const page = req.query.page || 'home';
  try {
    const sections = await prisma.section.findMany({
      where: { page, isActive: true },
      orderBy: { order: 'asc' },
    });
    
    res.json(sections);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch sections' });
  }
});

// Protected: Get all sections (including inactive ones)
app.get('/api/admin/sections', authenticateToken, async (req, res) => {
  const page = req.query.page || 'home';
  try {
    const sections = await prisma.section.findMany({
      where: { page },
      orderBy: { order: 'asc' },
    });

    res.json(sections);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch sections' });
  }
});

// Protected: Create a new section
app.post('/api/sections', authenticateToken, async (req, res) => {
  const { page, name, type, content, order, isActive } = req.body;
  try {
    const newSection = await prisma.section.create({
      data: {
        page,
        name,
        type,
        content,
        order: order || 0,
        isActive: isActive !== undefined ? isActive : true,
      },
    });
    res.status(201).json(newSection);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create section' });
  }
});

// Protected: Update an existing section (content, order, visibility, etc.)
app.put('/api/sections/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  const { page, name, type, content, order, isActive } = req.body;
  try {
    const updatedSection = await prisma.section.update({
      where: { id: parseInt(id) },
      data: { 
        page, 
        name, 
        type, 
        content, 
        order, 
        isActive 
      },
    });
    res.json(updatedSection);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update section' });
  }
});

// Protected: Delete a section
app.delete('/api/sections/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.section.delete({
      where: { id: parseInt(id) },
    });
    res.sendStatus(204);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete section' });
  }
});


// --- CONTACT MESSAGES ---
// Public: Submit a contact message
app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, message } = req.body;
  try {
    const newMessage = await prisma.contactMessage.create({
      data: { name, email, message },
    });
    res.status(201).json(newMessage);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to save contact message' });
  }
});

// Protected: List all contact messages
app.get('/api/contact', authenticateToken, async (req, res) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch contact messages' });
  }
});


// --- EXPERTS CRUD API ---

// Public: List all enabled experts
app.get('/api/experts', async (req, res) => {
  try {
    const experts = await prisma.expert.findMany({
      where: { isEnabled: true }
    });
    res.json(experts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch experts' });
  }
});

// Admin: List all experts
app.get('/api/admin/experts', authenticateToken, async (req, res) => {
  try {
    const experts = await prisma.expert.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(experts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch experts' });
  }
});

// Admin: Create Expert
app.post('/api/admin/experts', authenticateToken, async (req, res) => {
  try {
    const { title, desc, icon, isEnabled } = req.body;
    const expert = await prisma.expert.create({
      data: {
        title,
        desc,
        icon: icon || '',
        isEnabled: isEnabled !== undefined ? isEnabled : true
      }
    });
    res.json(expert);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create expert' });
  }
});

// Admin: Update Expert
app.put('/api/admin/experts/:id', authenticateToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { title, desc, icon, isEnabled } = req.body;
    const expert = await prisma.expert.update({
      where: { id },
      data: { title, desc, icon, isEnabled }
    });
    res.json(expert);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update expert' });
  }
});

// Admin: Delete Expert
app.delete('/api/admin/experts/:id', authenticateToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await prisma.expert.delete({ where: { id } });
    res.json({ message: 'Expert deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete expert' });
  }
});


// --- SERVE STATIC FRONTEND (VUE) ---
const publicPath = path.join(__dirname, '../public');
app.use(express.static(publicPath));

// Fallback to index.html for Vue router on non-API routes
app.get('*', (req, res) => {
  if (!req.url.startsWith('/api') && !req.url.startsWith('/uploads')) {
    // Relative fallback for CageFS/Chroot isolated server setups
    res.sendFile('index.html', { root: './public' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
