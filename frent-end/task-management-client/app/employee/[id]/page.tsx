"use client";

import { useEmployeeDetails } from "@/hooks/useEmployees";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Briefcase, DollarSign, MapPin } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function EmployeeDetailPage() {
  const params = useParams();
  const employeeId = params.id as string;
  const { employee, loading, error } = useEmployeeDetails(employeeId);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Directory
            </Link>
          </Button>

          <div className="flex items-center justify-center h-64">
            <div className="flex items-center space-x-2">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
              <span className="text-gray-600">Loading employee details...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Directory
            </Link>
          </Button>

          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Employee Not Found
              </h2>
              <p className="text-gray-600 mb-4">
                The employee you are looking for does not exist.
              </p>
              <Button asChild className="bg-indigo-600 hover:bg-indigo-700">
                <Link href="/">Return to Directory</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Directory
          </Link>
        </Button>

        {/* Employee Card */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-t-lg">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-3xl font-bold mb-2">
                  {employee.name}
                </CardTitle>
                <CardDescription className="text-indigo-100">
                  {employee.position}
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Department Section */}
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600 mb-1">
                  <Briefcase className="h-4 w-4 mr-2" />
                  <span className="font-medium">Department</span>
                </div>
                <p className="text-lg font-semibold text-gray-900">
                  {employee.department.name}
                </p>
              </div>

              {/* Floor Section */}
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600 mb-1">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span className="font-medium">Office Location</span>
                </div>
                <p className="text-lg font-semibold text-gray-900">
                  Floor {employee.department.floor}
                </p>
              </div>

              {/* Salary Section */}
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600 mb-1">
                  <DollarSign className="h-4 w-4 mr-2" />
                  <span className="font-medium">Annual Salary</span>
                </div>
                <p className="text-lg font-semibold text-gray-900">
                  ${employee.salary.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>

              {/* Position badge */}
              <div className="space-y-2">
                <div className="text-sm text-gray-600 font-medium mb-1">
                  Role
                </div>
                <Badge className="bg-indigo-100 text-indigo-800 hover:bg-indigo-100">
                  {employee.position}
                </Badge>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-xs font-medium text-blue-600 uppercase mb-1">
                    Employment Status
                  </p>
                  <p className="text-sm font-semibold text-gray-900">Active</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-xs font-medium text-green-600 uppercase mb-1">
                    Department
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {employee.department.name}
                  </p>
                </div>
                <div className="bg-indigo-50 rounded-lg p-4">
                  <p className="text-xs font-medium text-indigo-600 uppercase mb-1">
                    Employment Type
                  </p>
                  <p className="text-sm font-semibold text-gray-900">Full-time</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <Button asChild variant="outline" className="flex-1">
            <Link href="/">Return to Directory</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
