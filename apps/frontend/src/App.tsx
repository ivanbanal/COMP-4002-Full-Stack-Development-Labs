import { Routes, Route } from "react-router-dom";
import { EmployeeDirectory } from "./pages/EmployeeDirectory/EmployeeDirectory";
import { AddEmployeeForm } from "./components/AddEmployeeForm/AddEmployeeForm";
import { Layout } from "./components/Layout/Layout";
import { Organization } from "./pages/Organization/Organization";
import { employeeService } from "./services/employeeService";
import { organizationService } from "./services/organizationService";
import type { Employee } from "../../../shared/types/Employee";
import "./App.css";
import { useAuth } from "@clerk/react";
import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";
import type { CreatePersonInput } from "./services/organizationService";

function App() {
    const { getToken } = useAuth();
    const queryClient = useQueryClient();

    // Retrieve and cache department data.
    const {
        data: departmentList = [],
        error: departmentError,
        isPending: departmentsLoading
    } = useQuery({
        queryKey: ["departments"],
        queryFn: () => employeeService.getDepartments()
    });

    // Retrieve and cache organization records.
    const {
        data: organizationRoles = [],
        error: organizationQueryError,
        isPending: organizationLoading
    } = useQuery({
        queryKey: ["organizationRoles"],
        queryFn: () => organizationService.getRoles()
    });

    // Create an employee and refresh department data.
    const addEmployeeMutation = useMutation({
        mutationFn: async ({
            departmentName,
            employee
        }: {
            departmentName: string;
            employee: Employee;
        }) => {
            const token = await getToken();

            return employeeService.createEmployee(
                departmentName,
                employee,
                token ?? ""
            );
        },
        onSuccess: async (result) => {
            if (result.success) {
                await queryClient.invalidateQueries({
                    queryKey: ["departments"]
                });
            }
        }
    });

    // Create an organization record and refresh cached data.
    const addRoleMutation = useMutation({
        mutationFn: async (input: CreatePersonInput) => {
            const token = await getToken();

            return organizationService.createPerson(
                input,
                token ?? ""
            );
        },
        onSuccess: async (result) => {
            if (result.success) {
                await queryClient.invalidateQueries({
                    queryKey: ["organizationRoles"]
                });
            }
        }
    });

    // Handle employee creation.
    async function addEmployee(
        departmentName: string,
        employee: Employee
    ) {
        return addEmployeeMutation.mutateAsync({
            departmentName,
            employee
        });
    }

    // Handle organization record creation.
    async function addRole(input: CreatePersonInput) {
        return addRoleMutation.mutateAsync(input);
    }

    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route 
                    path="employees"
                    element={
                        <>
                            {departmentsLoading && <p>Loading departments...</p>}

                            {departmentError && (
                                <p role="alert">Unable to load departments.</p>
                            )}

                            <EmployeeDirectory 
                                departments={departmentList} 
                            />

                            <AddEmployeeForm
                                departments={departmentList}
                                onAddEmployee={addEmployee}
                            />
                        </>
                    }
                />

                <Route
                    path="organization"
                    element={
                        <>
                            {organizationLoading && (
                                <p>Loading organization records...</p>
                            )}

                            <Organization
                                roles={organizationRoles}
                                onAddRole={addRole}
                                error={
                                    organizationQueryError
                                        ? "Unable to load organization records."
                                        : ""
                                }
                            />
                        </>
                    }
                />
            </Route>
        </Routes>
    );
}

export default App;