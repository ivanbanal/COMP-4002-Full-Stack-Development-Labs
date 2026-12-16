import type { Role } from "@shared/Role.js";
import { organizationRepo } from "../repositories/organizationRepo.js";

export const organizationService = {
    async getRoles(): Promise<Role[]> {
        return organizationRepo.getRoles();
    },

    async createPerson(person: Role): Promise<Role> {
        if (!person.name.trim()) {
            throw new Error("Name is required.");
        }

        if (!person.role.trim()) {
            throw new Error("Roles is required.");
        }

        const existingRoles = await organizationRepo.getRoles();

        const duplicate = existingRoles.some(
            (existing) => existing.role.toLocaleLowerCase() === person.role.toLowerCase()
        );

        if (duplicate) {
            throw new Error("This role already exists.");
        }

        return organizationRepo.createPerson(person);
    }
};