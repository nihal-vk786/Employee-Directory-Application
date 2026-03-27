import { databaseConnection } from "@/config/database";
import { config } from "@/config/environment";

async function seedDatabase() {
  try {
    await databaseConnection.connect(
      config.mongoUri || "mongodb://localhost:27017/employee-directory"
    );

    const db = databaseConnection.getDb();

    // Clear existing collections
    await db.collection("employees").deleteMany({});
    await db.collection("departments").deleteMany({});

    // Create departments
    const deptResult = await db.collection("departments").insertMany([
      { name: "Engineering", floor: 3 },
      { name: "Sales", floor: 2 },
      { name: "Management", floor: 4 },
    ]);

    const departmentIds = Object.values(deptResult.insertedIds);

    // Create employees
    const employees = [
      {
        name: "John Smith",
        position: "Senior Developer",
        departmentId: departmentIds[0],
        salary: 120000,
        createdAt: new Date(),
      },
      {
        name: "Sarah Johnson",
        position: "Full Stack Developer",
        departmentId: departmentIds[0],
        salary: 95000,
        createdAt: new Date(),
      },
      {
        name: "Mike Chen",
        position: "DevOps Engineer",
        departmentId: departmentIds[0],
        salary: 110000,
        createdAt: new Date(),
      },
      {
        name: "Emily Davis",
        position: "Sales Manager",
        departmentId: departmentIds[1],
        salary: 85000,
        createdAt: new Date(),
      },
      {
        name: "Robert Wilson",
        position: "Sales Representative",
        departmentId: departmentIds[1],
        salary: 65000,
        createdAt: new Date(),
      },
      {
        name: "Jennifer Lee",
        position: "Chief Executive Officer",
        departmentId: departmentIds[2],
        salary: 200000,
        createdAt: new Date(),
      },
    ];

    await db.collection("employees").insertMany(employees);

    console.log("Database seeded successfully!");
    console.log(`- Created ${departmentIds.length} departments`);
    console.log(`- Created ${employees.length} employees`);

    await databaseConnection.disconnect();
  } catch (error) {
    console.error("Error seeding database:", error);
    await databaseConnection.disconnect();
    process.exit(1);
  }
}

seedDatabase();
