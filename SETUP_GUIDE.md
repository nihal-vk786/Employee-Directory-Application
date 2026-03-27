# Employee Directory Application - Setup & Testing Guide

## Project Overview
This is a full-stack Employee Directory application built with:
- **Backend**: Node.js + Express + Apollo Server + GraphQL + MongoDB
- **Frontend**: Next.js 14 + React + Apollo Client + TailwindCSS

## Prerequisites
- Node.js (v18+)
- MongoDB (running locally on port 27017)
- npm or yarn

## Backend Setup

### 1. Install Dependencies
```bash
cd backned/task-management-backend
npm install
```

### 2. Environment Configuration
The `.env` file is already set up with:
```
MONGODB_URI=mongodb://localhost:27017/employee-directory
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 3. Seed Database
Before running the server, populate the database with sample data:
```bash
npm run seed
```

This will create:
- 3 departments (Engineering, Sales, Management)
- 6 sample employees across departments

### 4. Start Backend Server
```bash
npm run dev
```

The GraphQL server will start at: `http://localhost:4000/graphql`

**Available Commands:**
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript
- `npm start` - Start production server
- `npm run seed` - Seed database with initial data

## Frontend Setup

### 1. Install Dependencies
```bash
cd frent-end/task-management-client
npm install
```

### 2. Environment Configuration
The `.env.local` file is already set up with:
```
NEXT_PUBLIC_API_URL=http://localhost:4000/graphql
```

### 3. Start Frontend Development Server
```bash
npm run dev
```

The application will start at: `http://localhost:3000`

**Available Commands:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run linter

## API Endpoints

### GraphQL Queries

#### Get All Employees
```graphql
query GetAllEmployees {
  getAllEmployees {
    id
    name
    position
  }
}
```

#### Get Employee Details
```graphql
query GetEmployeeDetails($id: ID!) {
  getEmployeeDetails(id: $id) {
    id
    name
    position
    salary
    department {
      id
      name
      floor
    }
  }
}
```

#### Get Employees by Department
```graphql
query GetEmployeesByDepartment($department: String!) {
  getEmployeesByDepartment(department: $department) {
    id
    name
    position
  }
}
```

#### Get All Departments
```graphql
query GetAllDepartments {
  getAllDepartments {
    id
    name
    floor
  }
}
```

### GraphQL Mutations

#### Add Employee
```graphql
mutation AddEmployee($input: AddEmployeeInput!) {
  addEmployee(input: $input) {
    id
    name
    position
    salary
    department {
      id
      name
      floor
    }
  }
}
```

**Input variables example:**
```json
{
  "input": {
    "name": "Alice Johnson",
    "position": "Product Manager",
    "department": "Engineering",
    "salary": 130000
  }
}
```

## Frontend Features

### Home Page (`/`)
- View all employees in a table format
- Filter employees by department
- Search functionality (ready to implement)
- Add new employee button
- Click "View Details" to see full employee information

### Employee Detail Page (`/employee/[id]`)
- View complete employee information
- Shows employee name, position, department, and salary
- Displays office floor location
- Back button to return to employee list

### Add Employee Form
- Accessible from home page via "Add New Employee" button
- Form validation for:
  - Required fields (name, position, department, salary)
  - Salary validation (must be > 0)
- Success/error toast notifications
- Automatic employee list refresh after adding

## Key Components

### Frontend
- **pages/**
  - `page.tsx` - Employee list with filters
  - `employee/[id]/page.tsx` - Employee detail page

- **components/**
  - `CreateEmployeeDialog.tsx` - Form to add new employee

- **hooks/**
  - `useEmployees.ts` - All employee-related GraphQL hooks

- **lib/**
  - `apollo.ts` - Apollo Client setup
  - `graphql-operations.ts` - GraphQL queries and mutations

### Backend
- **graphql/**
  - `schema.ts` - GraphQL type definitions
  - `resolvers.ts` - Query and mutation resolvers

- **config/**
  - `database.ts` - MongoDB connection (native driver)
  - `environment.ts` - Environment configuration

- **src/seed.ts** - Database seeding script

## Troubleshooting

### MongoDB Connection Issues
If you get "Connection refused" errors:
1. Ensure MongoDB is running: `mongod`
2. Verify default port 27017 is accessible
3. Check `MONGODB_URI` in `.env`

### GraphQL 404 Errors
1. Verify backend is running on port 4000
2. Check `NEXT_PUBLIC_API_URL` in frontend `.env.local`
3. Confirm GraphQL endpoint is at `/graphql`

### Module Not Found Errors
1. Ensure all dependencies are installed: `npm install`
2. Check TypeScript path aliases in `tsconfig.json`
3. Clear Next.js cache: `rm -rf .next && npm run dev`

## Testing Checklist

- [ ] Backend starts without errors
- [ ] Database seeds successfully with 6 employees
- [ ] Frontend loads home page
- [ ] Can view employee list in table
- [ ] Can filter by department (dropdown works)
- [ ] Can click "View Details" to see employee info
- [ ] Can add new employee via form
- [ ] New employee appears in list after refresh
- [ ] Form validation works (tries to add without required fields)
- [ ] Back button navigates from detail page to home
- [ ] Mobile responsive design works
- [ ] Loading states display correctly

## Database Schema

### Departments Collection
```json
{
  "_id": ObjectId,
  "name": String,
  "floor": Number
}
```

### Employees Collection
```json
{
  "_id": ObjectId,
  "name": String,
  "position": String,
  "departmentId": ObjectId,
  "salary": Number,
  "createdAt": Date
}
```

## Useful GraphQL Playground Commands

Access GraphQL Playground at: `http://localhost:4000/graphql`

Try these queries and mutations directly in the playground to test the API.

## Performance Considerations

- Apollo Client caching is configured with `InMemoryCache`
- Database queries are optimized with field projections
- Departmental filtering is done efficiently at query level

## Future Enhancements

- Add employee search functionality
- Add edit employee mutation
- Add delete employee mutation
- Add employee statistics dashboard
- Add pagination for large employee lists
- Add employee photos/avatars
- Add activity logging
