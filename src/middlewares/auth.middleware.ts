import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';


const JWT_SECRET = process.env.JWT_SECRET || 'CHANGE_THIS_IN_PROD';


export default function auth(req: Request & { user?: any }, res: Response, next: NextFunction) {
const header = req.headers.authorization;
if (!header) return res.status(401).json({ message: 'Unauthorized' });
const token = header.replace('Bearer ', '');
try {
const payload = jwt.verify(token, JWT_SECRET) as any;
req.user = { id: payload.sub, role: payload.role };
next();
} catch (err) {
return res.status(401).json({ message: 'Invalid token' });
}
}