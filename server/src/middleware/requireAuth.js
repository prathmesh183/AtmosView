import jwt from 'jsonwebtoken';
import { HttpError } from '../utils/HttpError.js';

export function requireAuth(req, res, next) {
  const [type, token] = (req.headers.authorization ?? '').split(' ');
  if (type !== 'Bearer' || !token) throw new HttpError(401, 'Please log in');
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).sub;
  } catch {
    throw new HttpError(401, 'Session expired, please log in again');
  }
  next();
}
