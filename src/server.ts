import "dotenv/config";

import app from "./app.js";
import { prisma} from "./lib/prisma.js";

const PORT =Number(process.env.PORT) || 3000;

async function startServer():Promise<void> {
    try{
        await prisma.$connect();

        console.log("Database connected successfully!");

        app.listen(PORT,()=>{
            console.log(`Server is running on port ${PORT}`);
        });
    }catch(error){
        console.error("Failed to start the server:", error);
        await prisma.$disconnect();
        process.exitCode=1;
    }
}
void startServer();