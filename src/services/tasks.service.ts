import prisma from "../prisma.js";

export const TaskService = {
  async list() {
    return prisma.task.findMany({ include: { project: true, assignee: true } });
  },
  async get(id: string) {
    return prisma.task.findUnique({ where: { id } });
  },
  async create(data: any) {
    return prisma.task.create({ data });
  },
  async update(id: string, data: any) {
    return prisma.task.update({ where: { id }, data });
  },
  async remove(id: string) {
    return prisma.task.delete({ where: { id } });
  },
};
