import type { Role } from "../../../../shared/types/Role.js";
import { roles } from "../data/roles.js";

// Temporary in-memory orgnaization data.
const organizationData: Role[] = roles.map((person) => ({
    ...person
}));

export const organizationRepo = {
    // Gets a copy of all organization records.
    async getRoles(): Promise<Role[]> {
        return organizationData.map((person) => ({
            ...person
        }));
    },

    // Create a new organization record.
    async createPerson(person: Role): Promise<Role> {
        const newPerson = { ...person };

        organizationData.push(newPerson);
        
        return { ...newPerson };
    }
};
