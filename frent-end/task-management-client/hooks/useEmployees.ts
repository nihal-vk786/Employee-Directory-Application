import { useQuery, useMutation, useApolloClient } from "@apollo/client";
import {
  GET_ALL_EMPLOYEES,
  GET_EMPLOYEE_DETAILS,
  GET_EMPLOYEES_BY_DEPARTMENT,
  GET_ALL_DEPARTMENTS,
  ADD_EMPLOYEE,
} from "@/lib/graphql-operations";
import { Employee, EmployeeListItem, Department, AddEmployeeInput } from "@/types/employee";

export function useEmployees() {
  const { data, loading, error, refetch } = useQuery<{
    getAllEmployees: EmployeeListItem[];
  }>(GET_ALL_EMPLOYEES);

  return {
    employees: data?.getAllEmployees || [],
    loading,
    error,
    refetch,
  };
}

export function useEmployeeDetails(id: string) {
  const { data, loading, error } = useQuery<{ getEmployeeDetails: Employee }>(
    GET_EMPLOYEE_DETAILS,
    {
      variables: { id },
      skip: !id,
    }
  );

  return {
    employee: data?.getEmployeeDetails,
    loading,
    error,
  };
}

export function useEmployeesByDepartment(department: string) {
  const { data, loading, error, refetch } = useQuery<{
    getEmployeesByDepartment: EmployeeListItem[];
  }>(GET_EMPLOYEES_BY_DEPARTMENT, {
    variables: { department },
    skip: !department,
  });

  return {
    employees: data?.getEmployeesByDepartment || [],
    loading,
    error,
    refetch,
  };
}

export function useDepartments() {
  const { data, loading, error } = useQuery<{
    getAllDepartments: Department[];
  }>(GET_ALL_DEPARTMENTS);

  return {
    departments: data?.getAllDepartments || [],
    loading,
    error,
  };
}

export function useAddEmployee() {
  const client = useApolloClient();
  const [mutate, { loading, error }] = useMutation(ADD_EMPLOYEE, {
    onCompleted: (data) => {
      // Update the cache with the new employee
      client.cache.evict({ fieldName: "getAllEmployees" });
    },
  });

  return {
    addEmployee: async (input: AddEmployeeInput) => {
      const result = await mutate({
        variables: { input },
      });
      return result.data.addEmployee;
    },
    loading,
    error,
  };
}
