import { TaskModel } from "@/models/task.schema";
import {
  ITask,
  ITaskDocument,
  CreateTaskInput,
  UpdateTaskInput,
  TaskFilters,
  TaskStatus,
} from "@/types/task.types";
import { NotFoundError, ValidationError } from "@/utils/errors";
import { validateCreateTask, validateUpdateTask } from "@/utils/validation";
import { logger } from "@/utils/logger";

export class TaskService {
  private taskModel: typeof TaskModel;

  constructor() {
    this.taskModel = TaskModel;
  }

  async getAllTasks(status?: string): Promise<ITask[]> {
    try {
      const filters: TaskFilters = {};

      if (status && Object.values(TaskStatus).includes(status as TaskStatus)) {
        filters.status = status as TaskStatus;
      }

      const tasks = await this.taskModel.find(filters).sort({ createdAt: -1 });
      return tasks.map((task) => task.toJSON());
    } catch (error) {
      logger.error("TaskService - Error getting all tasks:", error);
      throw error;
    }
  }

  async getTaskById(id: string): Promise<ITask> {
    try {
      if (!id || id.trim() === "") {
        throw new ValidationError("Task ID is required");
      }

      const task = await this.taskModel.findById(id);

      if (!task) {
        throw new NotFoundError(`Task with ID ${id} not found`);
      }

      return task.toJSON();
    } catch (error) {
      logger.error("TaskService - Error getting task by ID:", error);
      throw error;
    }
  }

  async createTask(input: CreateTaskInput): Promise<ITask> {
    try {
      const validatedInput = validateCreateTask(input);

      // Additional business logic validations
      const dueDate = new Date(validatedInput.dueDate);
      const now = new Date();

      if (dueDate < now) {
        logger.warn(`Attempt to create task with past due date: ${dueDate}`);
        // Allow past due dates but log them - might be intentional for overdue tasks
      }

      const task = await this.taskModel.create(validatedInput);

      logger.info(`Task created successfully with ID: ${task.id}`);
      return task.toJSON();
    } catch (error) {
      logger.error("TaskService - Error creating task:", error);
      throw error;
    }
  }

  async updateTask(input: UpdateTaskInput): Promise<ITask> {
    try {
      const validatedInput = validateUpdateTask(input);

      // Check if task exists
      const existingTask = await this.taskModel.findById(validatedInput.id);
      if (!existingTask) {
        throw new NotFoundError(`Task with ID ${validatedInput.id} not found`);
      }

      // Additional business logic validations
      if (validatedInput.dueDate) {
        const dueDate = new Date(validatedInput.dueDate);
        const now = new Date();

        if (dueDate < now) {
          logger.warn(
            `Updating task ${validatedInput.id} with past due date: ${dueDate}`
          );
        }
      }

      // Prepare update data (exclude id)
      const { id, ...updateData } = validatedInput;

      const updatedTask = await this.taskModel.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true }
      );

      if (!updatedTask) {
        throw new NotFoundError(`Task with ID ${id} not found`);
      }

      logger.info(`Task updated successfully with ID: ${id}`);
      return updatedTask.toJSON();
    } catch (error) {
      logger.error("TaskService - Error updating task:", error);
      throw error;
    }
  }

  async updateTaskStatus(id: string, status: TaskStatus): Promise<ITask> {
    try {
      if (!id || id.trim() === "") {
        throw new ValidationError("Task ID is required");
      }

      if (!Object.values(TaskStatus).includes(status)) {
        throw new ValidationError(
          `Invalid status. Must be one of: ${Object.values(TaskStatus).join(
            ", "
          )}`
        );
      }

      const updatedTask = await this.taskModel.findByIdAndUpdate(
        id,
        { $set: { status } },
        { new: true, runValidators: true }
      );

      if (!updatedTask) {
        throw new NotFoundError(`Task with ID ${id} not found`);
      }

      return updatedTask.toJSON();
    } catch (error) {
      logger.error("TaskService - Error updating task status:", error);
      throw error;
    }
  }

  async getTasksByStatus(status: TaskStatus): Promise<ITask[]> {
    try {
      if (!Object.values(TaskStatus).includes(status)) {
        throw new ValidationError(
          `Invalid status. Must be one of: ${Object.values(TaskStatus).join(
            ", "
          )}`
        );
      }

      const tasks = await this.taskModel
        .find({ status })
        .sort({ createdAt: -1 });
      return tasks.map((task) => task.toJSON());
    } catch (error) {
      logger.error("TaskService - Error getting tasks by status:", error);
      throw error;
    }
  }

  async deleteTask(id: string): Promise<boolean> {
    try {
      if (!id || id.trim() === "") {
        throw new ValidationError("Task ID is required");
      }

      const result = await this.taskModel.findByIdAndDelete(id);

      if (!result) {
        throw new NotFoundError(`Task with ID ${id} not found`);
      }

      logger.info(`Task deleted successfully with ID: ${id}`);
      return true;
    } catch (error) {
      logger.error("TaskService - Error deleting task:", error);
      throw error;
    }
  }
}
