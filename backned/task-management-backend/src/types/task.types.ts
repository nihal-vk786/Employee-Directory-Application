import { Document } from "mongoose";

export enum TaskStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
}

export interface ITaskBase {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ITask extends ITaskBase {
  id: string;
}

export interface ITaskDocument extends Document, ITaskBase {
  id: string;
}

export interface CreateTaskInput {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: Date;
}

export interface UpdateTaskInput {
  id: string;
  title?: string;
  description?: string;
  status?: TaskStatus;
  dueDate?: Date;
}

export interface TaskFilters {
  status?: TaskStatus;
  dueDateFrom?: Date;
  dueDateTo?: Date;
}
