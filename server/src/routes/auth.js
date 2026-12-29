import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';
import User from '../models/User.js';
import { HttpError } from '../utils/HttpError.js';

const router = Router();
router.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, message: { error: 'Too many attempts, try later' } }));

function readCredentials(body) {
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body?.password === 'string' ? body.password : '';
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new HttpError(400, 'Enter a valid email');
  if (password.length < 8 || password.length > 72) throw new HttpError(400, 'Password must be 8 to 72 characters');
  return { email, password };
}

const createToken = (user) => jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

router.post('/register', async (req, res) => {
  const { email, password } = readCredentials(req.body);
  try {
    const user = await User.create({ email, passwordHash: await bcrypt.hash(password, 12) });
    res.status(201).json({ token: createToken(user), email });
  } catch (error) {
    if (error.code === 11000) throw new HttpError(409, 'Email is already registered');
    throw error;
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = readCredentials(req.body);
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new HttpError(401, 'Wrong email or password');
  }
  res.json({ token: createToken(user), email });
});

export default router;

