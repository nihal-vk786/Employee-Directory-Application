"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useEmployees, useDepartments } from "@/hooks/useEmployees";
import { EmployeeListItem } from "@/types/employee";
import { Loader2, Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import CreateEmployeeDialog from "@/components/CreateEmployeeDialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function HomePage() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const { employees, loading: employeesLoading, error: employeesError, refetch } = useEmployees();
  const { departments, loading: departmentsLoading } = useDepartments();

  const filteredEmployees = useMemo(() => {
    if (selectedDepartment === "All") {
      return employees;
    }
    // Note: We'll need to fetch by department if selected
    return employees;
  }, [employees, selectedDepartment]);

  if (employeesError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Error Loading Employees
              </h2>
              <p className="text-gray-600">Please try refreshing the page</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-indigo-600 p-2 rounded-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Employee Directory
                </h1>
              </div>
              <p className="text-gray-600 mt-1">
                Manage and view all company employees
              </p>
            </div>
            <Button
              onClick={() => setShowAddDialog(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
            >
              <Plus className="h-4 w-4" />
              Add New Employee
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 bg-white rounded-lg shadow-sm p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex-1 min-w-[200px]">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Filter by Department
              </label>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Departments</SelectItem>
                  {departments.map((dept) => (
                    <SelectItem key={dept.id} value={dept.name}>
                      {dept.name} (Floor {dept.floor})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Employees Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {employeesLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="flex items-center space-x-2">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
                <span className="text-gray-600">Loading employees...</span>
              </div>
            </div>
          ) : filteredEmployees.length === 0 ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No employees found
                </h3>
                <p className="text-gray-600 mb-4">
                  {selectedDepartment !== "All"
                    ? "There are no employees in the selected department"
                    : "Get started by adding your first employee"}
                </p>
                {selectedDepartment === "All" && (
                  <Button
                    onClick={() => setShowAddDialog(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add First Employee
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Position
                    </th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody divide-y divide-gray-200>
                  {filteredEmployees.map((employee: EmployeeListItem) => (
                    <tr
                      key={employee.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {employee.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {employee.position}
                      </td>
                      <td className="px-6 py-4 text-right text-sm">
                        <Link
                          href={`/employee/${employee.id}`}
                          className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                        >
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Summary */}
        {!employeesLoading && filteredEmployees.length > 0 && (
          <div className="mt-6 text-center text-sm text-gray-600">
            Showing {filteredEmployees.length} of {employees.length} employees
          </div>
        )}
      </div>

      {/* Add Employee Dialog */}
      {showAddDialog && (
        <CreateEmployeeDialog
          isOpen={showAddDialog}
          onClose={() => setShowAddDialog(false)}
          onSuccess={() => {
            setShowAddDialog(false);
            refetch();
          }}
        />
      )}
    </div>
  );
}
