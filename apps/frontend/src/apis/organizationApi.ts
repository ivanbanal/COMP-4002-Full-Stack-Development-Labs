import type { Role } from "@shared/Role";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const organizationApi = {
    async getRoles(): Promise<Role[]> {
        const response = await fetch(`${API_BASE_URL}/api/roles`);

        if (!response.ok) {
            throw new Error("Failed to retrieve organization records.");
        }
        
        return response.json();
    },

    async createPerson(person: Role, token: string): Promise<Role> {
        const response = await fetch(`${API_BASE_URL}/api/roles`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(person)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to create organization record.");
        }

        return data.person;
    }
};