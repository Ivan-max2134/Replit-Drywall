import { Router, type IRouter } from "express";
import { retellWebhookAuth } from "../middleware/retellAuth.js";
import { handleCallEnded, handleCallUpdated } from "../controllers/callEnded.js";

const router: IRouter = Router();

router.post("/webhooks/retell/call-ended", retellWebhookAuth, handleCallEnded);
router.post("/webhooks/retell/call-updated", retellWebhookAuth, handleCallUpdated);

export default router;
