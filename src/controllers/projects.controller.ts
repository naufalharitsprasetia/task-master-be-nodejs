import type { Request, Response } from "express";
import { ProjectService } from "../services/projects.service.js";

export default {
  async list(req: Request, res: Response) {
    const projects = await ProjectService.list();
    res.json(projects);
  },

  async create(req: Request, res: Response) {
    const { name, ownerId } = req.body;
    if (!name || !ownerId)
      return res.status(400).json({ message: "name and ownerId required" });

    const project = await ProjectService.create({ name, ownerId });
    res.status(201).json(project);
  },

  async get(req: Request, res: Response) {
    const project = await ProjectService.get(req.params.id!);
    if (!project) return res.status(404).json({ message: "Not found" });
    res.json(project);
  },

  async update(req: Request, res: Response) {
    const project = await ProjectService.update(req.params.id!, req.body);
    res.json(project);
  },

  async remove(req: Request, res: Response) {
    await ProjectService.remove(req.params.id!);
    res.status(204).send();
  },
};
