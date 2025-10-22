import type { Request, Response } from 'express';
import prisma from '../prisma.js';

export default {
  // GET /api/users
  async list(req: Request, res: Response) {
    try {
      const users = await prisma.user.findMany({
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          createdAt: true,
        },
      });
      res.json(users);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to fetch users' });
    }
  },

  // GET /api/users/:id
  async get(req: Request, res: Response) {
    try {
      const { id } = req.params;
  
      if (!id) {
        return res.status(400).json({ message: 'User ID is required' });
      }
  
      const user = await prisma.user.findUnique({
        where: { id: id as string },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          createdAt: true,
          projects: true,
          tasks: true,
        },
      });
  
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
  
      res.json(user);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Failed to fetch user' });
    }
  }  
};
