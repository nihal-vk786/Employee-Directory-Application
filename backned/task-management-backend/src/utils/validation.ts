import Joi from 'joi';
import { TaskStatus, CreateTaskInput, UpdateTaskInput } from '@/types/task.types';
import { ValidationError } from '@/utils/errors';

const taskStatusSchema = Joi.string().valid(...Object.values(TaskStatus));

export const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200).required().messages({
    'string.empty': 'Title is required',
    'string.min': 'Title must not be empty',
    'string.max': 'Title must not exceed 200 characters'
  }),
  description: Joi.string().trim().max(1000).allow('').optional().messages({
    'string.max': 'Description must not exceed 1000 characters'
  }),
  status: taskStatusSchema.required().messages({
    'any.only': `Status must be one of: ${Object.values(TaskStatus).join(', ')}`
  }),
  dueDate: Joi.date().iso().required().messages({
    'date.base': 'Due date must be a valid date',
    'any.required': 'Due date is required'
  })
});

export const updateTaskSchema = Joi.object({
  id: Joi.string().required().messages({
    'any.required': 'Task ID is required'
  }),
  title: Joi.string().trim().min(1).max(200).optional().messages({
    'string.min': 'Title must not be empty',
    'string.max': 'Title must not exceed 200 characters'
  }),
  description: Joi.string().trim().max(1000).allow('').optional().messages({
    'string.max': 'Description must not exceed 1000 characters'
  }),
  status: taskStatusSchema.optional().messages({
    'any.only': `Status must be one of: ${Object.values(TaskStatus).join(', ')}`
  }),
  dueDate: Joi.date().iso().optional().messages({
    'date.base': 'Due date must be a valid date'
  })
});

export const validateCreateTask = (data: any): CreateTaskInput => {
  const { error, value } = createTaskSchema.validate(data, { abortEarly: false });
  if (error) {
    const details = error.details.map(detail => detail.message).join(', ');
    throw new ValidationError(details);
  }
  return value;
};

export const validateUpdateTask = (data: any): UpdateTaskInput => {
  const { error, value } = updateTaskSchema.validate(data, { abortEarly: false });
  if (error) {
    const details = error.details.map(detail => detail.message).join(', ');
    throw new ValidationError(details);
  }
  return value;
};