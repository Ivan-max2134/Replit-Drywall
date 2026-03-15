import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import contactRouter from "./contact.js";
import galleryRouter from "./gallery.js";
import storageRouter from "./storage.js";
import reviewsRouter from "./reviews.js";
import adminRouter from "./admin.js";
import receptionistRouter from "../receptionist/routes/index.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(galleryRouter);
router.use(storageRouter);
router.use(reviewsRouter);
router.use(adminRouter);
router.use("/receptionist", receptionistRouter);

export default router;
