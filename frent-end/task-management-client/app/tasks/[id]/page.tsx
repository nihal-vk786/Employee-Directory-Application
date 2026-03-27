"use client";

import { useTask, useUpdateTask } from "@/hooks/useTasks";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, Edit } from "lucide-react";
import Link from "next/link";
import { StatusSelect } from "@/components/StatusSelect";
import { format } from "date-fns";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";

const getStatusColor = (status: string) => {
  switch (status) {
    case "Todo":
      return "bg-gray-100 text-gray-800";
    case "In Progress":
      return "bg-blue-100 text-blue-800";
    case "Done":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function TaskDetailPage() {
  const params = useParams();
  const taskId = params.id as string;
  const { data: task, isLoading, error } = useTask(taskId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="flex items-center space-x-2">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="text-gray-600">Loading task...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Task Not Found
              </h2>
              <p className="text-gray-600 mb-4">
                The task you're looking for doesn't exist
              </p>
              <Link href="/">
                <Button>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Tasks
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const formatDueDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffDays = Math.ceil(
        (date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (diffDays < 0) {
        return { text: `${Math.abs(diffDays)} days overdue`, isOverdue: true };
      } else if (diffDays === 0) {
        return { text: "Due today", isToday: true };
      } else if (diffDays === 1) {
        return { text: "Due tomorrow", isTomorrow: true };
      } else {
        return { text: `Due in ${diffDays} days`, isUpcoming: true };
      }
    } catch {
      return { text: dateString, isUpcoming: true };
    }
  };

  const dueDateInfo = formatDueDate(task.dueDate);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Tasks
            </Button>
          </Link>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">{task.title}</h1>
            <StatusSelect
              currentStatus={task.status}
              taskId={taskId}
              className="w-40"
            />
          </div>
        </div>

        {/* Task Details Card */}
        <Card>
          <CardHeader>
            <CardTitle>Task Details</CardTitle>
            <CardDescription>View and manage task information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Description */}
            <div className="max-h-[200px] overflow-y-auto no-scrollbar">
              <h3 className="text-sm font-medium text-gray-500 mb-2">
                Description
              </h3>
              <p className="text-gray-900 whitespace-pre-wrap">
                {task.description}
              </p>
            </div>

            {/* Status and Priority */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  Status
                </h3>
                <Badge className={getStatusColor(task.status)}>
                  {task.status}
                </Badge>
              </div>
              <div>
                
              </div>
              {/* <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  Priority
                </h3>
                <Badge
                  className={
                    task.priority === "High"
                      ? "bg-red-100 text-red-800"
                      : task.priority === "Medium"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-green-100 text-green-800"
                  }
                >
                  {task.priority}
                </Badge>
              </div> */}
            </div>

            {/* Due Date and Created At */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  Due Date
                </h3>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span
                    className={`text-sm ${
                      dueDateInfo.isOverdue
                        ? "text-red-600"
                        : dueDateInfo.isToday
                        ? "text-yellow-600"
                        : dueDateInfo.isTomorrow
                        ? "text-blue-600"
                        : "text-gray-900"
                    }`}
                  >
                    {format(new Date(task.dueDate), "PPP")}
                  </span>
                </div>
                <p
                  className={`text-sm mt-1 ${
                    dueDateInfo.isOverdue
                      ? "text-red-600"
                      : dueDateInfo.isToday
                      ? "text-yellow-600"
                      : dueDateInfo.isTomorrow
                      ? "text-blue-600"
                      : "text-gray-500"
                  }`}
                >
                  {dueDateInfo.text}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  Created At
                </h3>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-900">
                    {format(new Date(task.createdAt), "PPP")}
                  </span>
                </div>
              </div>
            </div>

            {/* Assigned To */}
            {task.assignedTo && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  Assigned To
                </h3>
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-600">
                      {task.assignedTo.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm text-gray-900">
                    {task.assignedTo.name}
                  </span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-end space-x-4 pt-4 border-t">
              <Link href={`/task/${taskId}/edit`}>
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Task
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
