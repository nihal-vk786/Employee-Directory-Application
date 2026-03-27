import { gql } from "apollo-server-express";

export const typeDefs = gql`
  type Department {
    id: ID!
    name: String!
    floor: Int!
  }

  type Employee {
    id: ID!
    name: String!
    position: String!
    department: Department!
    salary: Float!
  }

  type EmployeeListItem {
    id: ID!
    name: String!
    position: String!
  }

  input AddEmployeeInput {
    name: String!
    position: String!
    department: String!
    salary: Float!
  }

  type Query {
    getAllEmployees: [EmployeeListItem!]!
    getEmployeeDetails(id: ID!): Employee
    getEmployeesByDepartment(department: String!): [EmployeeListItem!]!
    getAllDepartments: [Department!]!
  }

  type Mutation {
    addEmployee(input: AddEmployeeInput!): Employee!
  }
`;
