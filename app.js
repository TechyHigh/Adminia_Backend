import express from "express";
import compression from "compression";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import authRoutes from "./src/modules/auth/auth.routes.js";
import collegeRoutes from "./src/modules/college/college.routes.js";
import studentRoutes from "./src/modules/student/student.routes.js";
import phaseRoutes from "./src/modules/phase/phase..routes.js";
import applicationRoutes from "./src/modules/application/application.routes.js";
import reviewRoutes from "./src/modules/review/review.routes.js";
import phase2Routes from "./src/modules/phase2/phase2.routes.js";
import documentRoutes from "./src/modules/document/document.routes.js";
import {errorHandler} from "./src/middlewares/error.middleware.js";
import { requestContext } from "./src/middlewares/requestContext.middleware.js";
import { errorResponse } from "./src/utils/response.js";


const app = express();

app.set("trust proxy", 1);

app.use(helmet());

//compression
app.use(
    compression({
        threshold:1024,
    })
);

//Middlewares
app.use(express.json());
app.use(requestContext);
app.use(express.urlencoded({extended:true}));

app.use(cors());

// Serve uploaded documents
app.use(
  "/uploads",
  express.static(path.resolve("uploads"))
);

//Routes
app.use("/api/auth", authRoutes);

app.use("/api/college", collegeRoutes);

app.use("/api/student", studentRoutes);

app.use("/api/phase", phaseRoutes);

app.use("/api/application",applicationRoutes);

app.use("/api/review", reviewRoutes);

app.use("/api/phase2",phase2Routes);

app.use("/api/document",documentRoutes);


//error handling
app.use((req, res) => {

  return errorResponse(res, {
    status: 404,
    message: "Route not found"
  });

});

app.use(errorHandler);

export default app;