import type { Request, Response } from 'express';
import { TaskService } from '../services/tasks.service.js';

export default {
  async list(req: Request, res: Response) {
    const items = await TaskService.list();
    res.json(items);
  },

  async create(req: Request, res: Response) {
    const body = req.body;
    const task = await TaskService.create(body);
    res.status(201).json(task);
  },

  async get(req: Request, res: Response) {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: 'Task ID is required' });
    }

    const task = await TaskService.get(id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    res.json(task);
  },

  async update(req: Request, res: Response) {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: 'Task ID is required' });
    }

    const task = await TaskService.update(id, req.body);
    res.json(task);
  },

  async remove(req: Request, res: Response) {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: 'Task ID is required' });
    }

    await TaskService.remove(id);
    res.status(204).send();
  },
};
