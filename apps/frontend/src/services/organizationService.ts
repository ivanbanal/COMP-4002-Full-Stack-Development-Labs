import type { Role } from "@shared/Role";
import { organizationApi } from "../apis/organizationApi";

export interface CreatePersonInput {
    firstName: string;
    lastName: string;
    role: string;
}

export interface CreatePersonResult {
    success: boolean;
    message?: string;
    person?: Role;
}

export const organizationService = {
    // Retrieves organization records through the API.
    async getRoles(): Promise<Role[]> {
        return organizationApi.getRoles();
    },

    async createPerson(
        input: CreatePersonInput,
        token: string
    ): Promise<CreatePersonResult> {
        const firstName = input.firstName.trim();
        const lastName = input.lastName.trim();
        const role = input.role.trim();

        // First name must contain at least 3 characters.
        if (firstName.length < 3) {
            return {
                success: false,
                message: "First name must be at least 3 characters."
            };
        }

        if (!role) {
            return {
                success: false,
                message: "Please enter a role."
            };
        }

        const person: Role = {
            name: [firstName, lastName].filter(Boolean).join(" "),
            role
        };

        try {
            const createdPerson = await organizationApi.createPerson(person, token);

            return {
                success: true,
                person: createdPerson
            };
        } catch (error) {
            return {
                success: false,
                message: error instanceof Error
                    ? error.message
                    : "Failed to create organization record."
            };
        }
    }
};
