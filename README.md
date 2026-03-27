# Employee Directory Application

A full-stack employee management system built with modern web technologies.

## 🎯 Features

### Frontend Features
- **Employee List View**: Display all employees in a responsive table format
- **Department Filtering**: Filter employees by department using a dropdown
- **Employee Details**: View complete employee information including salary and department
- **Add Employee Form**: Create new employees with form validation
- **Responsive Design**: Mobile-friendly UI with TailwindCSS
- **Real-time Updates**: Automatic cache invalidation after adding employees

### Backend Features
- **GraphQL API**: RESTful GraphQL queries and mutations
- **MongoDB Integration**: Native MongoDB driver for direct database access
- **Data Validation**: Server-side validation for all operations
- **Error Handling**: Comprehensive error messages and logging
- **Database Seeding**: Pre-populated data with 3 departments and 6 employees

## 📦 Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Server**: Express.js with Apollo Server
- **Database**: MongoDB with native Node.js driver
- **GraphQL**: Apollo Server 4
- **Logging**: Winston
- **Validation**: Joi

### Frontend
- **Framework**: Next.js 14 with App Router
- **UI Library**: React 18
- **Styling**: TailwindCSS with shadcn/ui components
- **GraphQL Client**: Apollo Client with React hooks
- **Icons**: Lucide React
- **Notifications**: Sonner

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB running locally
- npm or yarn

### Backend Setup
```bash
# Navigate to backend
cd backned/task-management-backend

# Install dependencies
npm install

# Seed the database
npm run seed

# Start development server
npm run dev
```
Server runs at: `http://localhost:4000/graphql`

### Frontend Setup
```bash
# Navigate to frontend
cd frent-end/task-management-client

# Install dependencies
npm install

# Start development server
npm run dev
```
App runs at: `http://localhost:3000`

## 📊 Database Schema

### Departments
```json
{
  "_id": ObjectId,
  "name": "Engineering",
  "floor": 3
}
```

### Employees
```json
{
  "_id": ObjectId,
  "name": "John Smith",
  "position": "Senior Developer",
  "departmentId": ObjectId,
  "salary": 120000,
  "createdAt": Date
}
```

## 🔌 GraphQL API

### Queries

#### Get All Employees
```graphql
query {
  getAllEmployees {
    id
    name
    position
  }
}
```

#### Get Employee Details
```graphql
query {
  getEmployeeDetails(id: "employee-id") {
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

#### Get All Departments
```graphql
query {
  getAllDepartments {
    id
    name
    floor
  }
}
```

### Mutations

#### Add Employee
```graphql
mutation {
  addEmployee(input: {
    name: "Alice Johnson"
    position: "Product Manager"
    department: "Engineering"
    salary: 130000
  }) {
    id
    name
    position
    salary
  }
}
```

## 🎨 UI Components

### Home Page Layout
- Header with Employee Directory title and Add Employee button
- Department filter dropdown
- Employee list in table format with:
  - Employee name
  - Position
  - View Details link
- Summary showing employee count

### Employee Detail Page Layout
- Back to Directory button
- Employee header with name and position
- Employee information cards:
  - Department and floor
  - Annual salary
  - Employment status
  - Department badge

## ✨ Form Validation

The Add Employee form includes:
- **Name**: Required field validation
- **Position**: Required field validation
- **Department**: Required field selection
- **Salary**: Must be greater than 0
- **Error Display**: Field-specific error messages
- **Loading State**: Disabled form during submission
- **Toast Notifications**: Success/error feedback

## 📝 Environment Configuration

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/employee-directory
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:4000/graphql
```

## 🛠️ Available Scripts

### Backend
- `npm run dev` - Start with hot reload
- `npm run build` - Build TypeScript
- `npm start` - Run production build
- `npm run seed` - Seed database with initial data

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Run production server
- `npm run lint` - Run ESLint

## 🔍 Project Structure

```
backned/task-management-backend/
├── src/
│   ├── config/
│   │   ├── database.ts (MongoDB connection)
│   │   └── environment.ts (Config management)
│   ├── graphql/
│   │   ├── schema.ts (Type definitions)
│   │   └── resolvers.ts (Query/mutation implementation)
│   ├── middleware/ (Error handling)
│   ├── utils/ (Logging, validation, error utilities)
│   ├── seed.ts (Database seeding)
│   └── server.ts (Express + Apollo setup)
├── dist/ (Compiled JavaScript)
└── package.json

frent-end/task-management-client/
├── app/
│   ├── page.tsx (Home page with employee list)
│   ├── employee/
│   │   └── [id]/
│   │       └── page.tsx (Employee detail page)
│   ├── layout.tsx (Root layout)
│   └── globals.css (Global styles)
├── components/
│   ├── CreateEmployeeDialog.tsx (Add employee form)
│   └── ui/ (shadcn/ui components)
├── hooks/
│   └── useEmployees.ts (Apollo hooks)
├── lib/
│   ├── apollo.ts (Apollo Client setup)
│   └── graphql-operations.ts (GraphQL operations)
├── types/
│   └── employee.ts (TypeScript types)
└── context/
    └── tanstack-provider.tsx (Apollo + React Query providers)
```

## 🚨 Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running: `mongod`
- Verify connection string in `.env`
- Check if port 27017 is accessible

### GraphQL Playground Not Loading
- Check backend is running on port 4000
- Verify `/graphql` endpoint is accessible
- Check CORS configuration

### Employee Form Not Submitting
- Verify all required fields are filled
- Check browser console for errors
- Ensure backend is running and accessible

### Style Issues on Mobile
- Clear Next.js cache: `rm -rf .next`
- Rebuild styles: `npm run dev`
- Check TailwindCSS configuration

## 📈 Performance Features

- Apollo Client caching with `InMemoryCache`
- Query field projections to minimize data transfer
- Efficient database indexing through MongoDB
- SSR-compatible Apollo Client setup
- CSS optimization through TailwindCSS

## 🔐 Security Considerations

- Input validation on both frontend and backend
- MongoDB injection prevention through typed queries
- CORS configured for frontend origin
- Error messages don't leak sensitive information
- Environment variables for sensitive data

## 🎓 Learning Resources

- [Apollo Server Documentation](https://www.apollographql.com/docs/apollo-server/)
- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [GraphQL Official Site](https://graphql.org/)

## 📄 License

This project is open source and available under the MIT License.

## 👥 Support

For issues or questions:
1. Check the troubleshooting section
2. Review error logs in console
3. Verify environment configuration
4. Check MongoDB connection

---

**Happy coding! 🚀**
