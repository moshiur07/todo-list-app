import app from "./app";
import { prisma } from "./lib/prisma";

const port = process.env.PORT || 5000;

const server = async () => {
  try {
    await prisma.$connect;
    console.log("db ping....");
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.log(error);
    await prisma.$disconnect();
    process.exit(1);
  }
};

server();
