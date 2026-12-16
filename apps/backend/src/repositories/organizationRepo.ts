import type { Role } from "../../../../shared/types/Role.js";
import { prisma } from "../config/prisma.js";

export const organizationRepo = {
    // Gets all organization records.
    async getRoles(): Promise<Role[]> {
        return prisma.role.findMany({
            select: {
                name: true,
                role: true
            }
        });
    },

    // Creates a new organization record.
    async createPerson(person: Role): Promise<Role> {
        return prisma.role.create({
            data: {
                name: person.name,
                role: person.role
            },
            select: {
                name: true,
                role: true
            }
        });
    }
};
