import express, { urlencoded } from "express";
import { profileRouter } from "./routes/profiles.route.js";
import { insertProfiles } from "./dummyData/insertProfiles.js";
import cors from "cors";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const PORT = 3000;
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

//  insert dummy data
// insertProfiles();

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "LinkedIn Profiles API",
      version: "1.0.0",
      description: "API for managing LinkedIn-style profiles",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/profiles", profileRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
