import { Router, type IRouter } from "express";
import { requireAdminToken } from "../../middlewares/adminAuth.js";
import { handleCreateLead, handleGetLeads, handleGetLeadById } from "../controllers/leadsController.js";

const router: IRouter = Router();

router.post("/leads", requireAdminToken, handleCreateLead);
router.get("/leads", requireAdminToken, handleGetLeads);
router.get("/leads/:id", requireAdminToken, handleGetLeadById);

export default router;
