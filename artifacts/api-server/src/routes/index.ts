import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import contactRouter from "./contact.js";
import galleryRouter from "./gallery.js";
import storageRouter from "./storage.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(galleryRouter);
router.use(storageRouter);

export default router;
