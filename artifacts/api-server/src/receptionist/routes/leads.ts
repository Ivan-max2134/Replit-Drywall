import { Router, type IRouter } from "express";
import { handleCreateLead, handleGetLeads, handleGetLeadById } from "../controllers/leadsController.js";

const router: IRouter = Router();

router.post("/leads", handleCreateLead);
router.get("/leads", handleGetLeads);
router.get("/leads/:id", handleGetLeadById);

export default router;
