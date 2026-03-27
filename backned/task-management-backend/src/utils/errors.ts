export class AppError extends Error {
    public statusCode: number;
    public code: string;
    public isOperational: boolean;
  
    constructor(message: string, statusCode: number = 500, code: string = 'INTERNAL_ERROR') {
      super(message);
      this.statusCode = statusCode;
      this.code = code;
      this.isOperational = true;
  
      Error.captureStackTrace(this, this.constructor);
    }
  }
  
  export class ValidationError extends AppError {
    constructor(message: string, details?: any) {
      super(message, 400, 'VALIDATION_ERROR');
      this.name = 'ValidationError';
    }
  }
  
  export class NotFoundError extends AppError {
    constructor(message: string = 'Resource not found') {
      super(message, 404, 'NOT_FOUND');
      this.name = 'NotFoundError';
    }
  }
  
  export class DatabaseError extends AppError {
    constructor(message: string = 'Database operation failed') {
      super(message, 500, 'DATABASE_ERROR');
      this.name = 'DatabaseError';
    }
  }
  