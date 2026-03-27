"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useAddEmployee, useDepartments } from "@/hooks/useEmployees";
import { AddEmployeeInput } from "@/types/employee";
import { toast } from "sonner";

interface CreateEmployeeDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function CreateEmployeeDialog({
  isOpen,
  onClose,
  onSuccess,
}: CreateEmployeeDialogProps) {
  const [formData, setFormData] = useState<AddEmployeeInput>({
    name: "",
    position: "",
    department: "",
    salary: 0,
  });

  const [errors, setErrors] = useState<Partial<AddEmployeeInput>>({});
  const { addEmployee, loading } = useAddEmployee();
  const { departments, loading: departmentsLoading } = useDepartments();

  const validateForm = (): boolean => {
    const newErrors: Partial<AddEmployeeInput> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.position.trim()) {
      newErrors.position = "Position is required ";
    }

    if (!formData.department) {
      newErrors.department = "Department is required";
    }

    if (formData.salary <= 0) {
      newErrors.salary = "Salary must be greater than 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      await addEmployee(formData);
      toast.success("Employee added successfully");
      onClose();
      setFormData({
        name: "",
        position: "",
        department: "",
        salary: 0,
      });
      setErrors({});
      onSuccess?.();
    } catch (error) {
      toast.error("Failed to add employee");
      console.error(error);
    }
  };

  const handleInputChange = (
    field: keyof AddEmployeeInput,
    value: string | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Employee</DialogTitle>
          <DialogDescription>
            Fill in the employee details below to add them to the directory.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">
              Full Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              placeholder="e.g., John Doe"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className={errors.name ? "border-red-500" : ""}
              disabled={loading}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="position">
              Position <span className="text-red-500">*</span>
            </Label>
            <Input
              id="position"
              placeholder="e.g., Software Engineer"
              value={formData.position}
              onChange={(e) => handleInputChange("position", e.target.value)}
              className={errors.position ? "border-red-500" : ""}
              disabled={loading}
            />
            {errors.position && (
              <p className="text-sm text-red-500">{errors.position}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="department">
              Department <span className="text-red-500">*</span>
            </Label>
            <Select
              value={formData.department}
              onValueChange={(value) =>
                handleInputChange("department", value)
              }
              disabled={loading || departmentsLoading}
            >
              <SelectTrigger
                id="department"
                className={errors.department ? "border-red-500" : ""}
              >
                <SelectValue placeholder="Select a department" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((dept) => (
                  <SelectItem key={dept.id} value={dept.name}>
                    {dept.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.department && (
              <p className="text-sm text-red-500">{errors.department}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="salary">
              Annual Salary <span className="text-red-500">*</span>
            </Label>
            <Input
              id="salary"
              type="number"
              placeholder="e.g., 75000"
              value={formData.salary}
              onChange={(e) =>
                handleInputChange("salary", parseFloat(e.target.value) || 0)
              }
              className={errors.salary ? "border-red-500" : ""}
              disabled={loading}
            />
            {errors.salary && (
              <p className="text-sm text-red-500">{errors.salary}</p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Adding...
                </>
              ) : (
                "Add Employee"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
