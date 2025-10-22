import prisma from "../prisma.js";

export const ProjectService = {
  async list() {
    return prisma.project.findMany({
      include: { owner: true, tasks: true },
    });
  },

  async create(data: { name: string; ownerId: string }) {
    return prisma.project.create({ data });
  },

  async get(id: string) {
    return prisma.project.findUnique({
      where: { id },
      include: { owner: true, tasks: true },
    });
  },

  async update(id: string, data: { name?: string }) {
    return prisma.project.update({ where: { id }, data });
  },

  async remove(id: string) {
    return prisma.project.delete({ where: { id } });
  },
};
