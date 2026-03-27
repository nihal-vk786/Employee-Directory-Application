import { ObjectId } from "mongodb";
import { databaseConnection } from "@/config/database";
import { logger } from "@/utils/logger";

export const resolvers = {
  Query: {
    getAllEmployees: async () => {
      try {
        logger.debug("GraphQL Query: getAllEmployees");
        const db = databaseConnection.getDb();
        const employees = await db
          .collection("employees")
          .find({}, { projection: { _id: 1, name: 1, position: 1 } })
          .toArray();

        return employees.map((emp) => ({
          id: emp._id.toString(),
          name: emp.name,
          position: emp.position,
        }));
      } catch (error) {
        logger.error("GraphQL Query Error - getAllEmployees:", error);
        throw error;
      }
    },

    getEmployeeDetails: async (_: any, { id }: { id: string }) => {
      try {
        logger.debug("GraphQL Query: getEmployeeDetails", { id });
        const db = databaseConnection.getDb();

        // Validate ObjectId
        if (!ObjectId.isValid(id)) {
          throw new Error("Invalid employee ID");
        }

        const employee = await db
          .collection("employees")
          .findOne({ _id: new ObjectId(id) });

        if (!employee) {
          throw new Error("Employee not found");
        }

        // Get department details
        const department = await db
          .collection("departments")
          .findOne({ _id: new ObjectId(employee.departmentId) });

        if (!department) {
          throw new Error("Department not found for employee");
        }

        return {
          id: employee._id.toString(),
          name: employee.name,
          position: employee.position,
          department: {
            id: department._id.toString(),
            name: department.name,
            floor: department.floor,
          },
          salary: employee.salary,
        };
      } catch (error) {
        logger.error("GraphQL Query Error - getEmployeeDetails:", error);
        throw error;
      }
    },

    getEmployeesByDepartment: async (
      _: any,
      { department }: { department: string }
    ) => {
      try {
        logger.debug("GraphQL Query: getEmployeesByDepartment", { department });
        const db = databaseConnection.getDb();

        // Find department by name
        const dept = await db
          .collection("departments")
          .findOne({ name: department });

        if (!dept) {
          return [];
        }

        // Find employees in that department
        const employees = await db
          .collection("employees")
          .find(
            { departmentId: dept._id },
            { projection: { _id: 1, name: 1, position: 1 } }
          )
          .toArray();

        return employees.map((emp) => ({
          id: emp._id.toString(),
          name: emp.name,
          position: emp.position,
        }));
      } catch (error) {
        logger.error(
          "GraphQL Query Error - getEmployeesByDepartment:",
          error
        );
        throw error;
      }
    },

    getAllDepartments: async () => {
      try {
        logger.debug("GraphQL Query: getAllDepartments");
        const db = databaseConnection.getDb();
        const departments = await db.collection("departments").find({}).toArray();

        return departments.map((dept) => ({
          id: dept._id.toString(),
          name: dept.name,
          floor: dept.floor,
        }));
      } catch (error) {
        logger.error("GraphQL Query Error - getAllDepartments:", error);
        throw error;
      }
    },
  },

  Mutation: {
    addEmployee: async (
      _: any,
      {
        input,
      }: {
        input: {
          name: string;
          position: string;
          department: string;
          salary: number;
        };
      }
    ) => {
      try {
        logger.debug("GraphQL Mutation: addEmployee", { input });
        const db = databaseConnection.getDb();

        // Find department by name
        const dept = await db
          .collection("departments")
          .findOne({ name: input.department });

        if (!dept) {
          throw new Error(`Department "${input.department}" not found`);
        }

        // Insert new employee
        const result = await db.collection("employees").insertOne({
          name: input.name,
          position: input.position,
          departmentId: dept._id,
          salary: input.salary,
          createdAt: new Date(),
        });

        const newEmployee = await db
          .collection("employees")
          .findOne({ _id: result.insertedId });

        if (!newEmployee) {
          throw new Error("Failed to retrieve created employee");
        }

        return {
          id: newEmployee._id.toString(),
          name: newEmployee.name,
          position: newEmployee.position,
          department: {
            id: dept._id.toString(),
            name: dept.name,
            floor: dept.floor,
          },
          salary: newEmployee.salary,
        };
      } catch (error) {
        logger.error("GraphQL Mutation Error - addEmployee:", error);
        throw error;
      }
    },
  },

  Employee: {
    id: (employee: any) => employee.id || employee._id?.toString(),
  },

  Department: {
    id: (department: any) => department.id || department._id?.toString(),
  },
};
