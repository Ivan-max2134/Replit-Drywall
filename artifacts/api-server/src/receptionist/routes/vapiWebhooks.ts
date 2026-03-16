import { Router, type IRouter } from "express";
import { vapiWebhookAuth } from "../middleware/vapiAuth.js";
import { handleVapiToolCall } from "../controllers/vapiToolCall.js";

const router: IRouter = Router();

router.post("/webhooks/vapi/tool-call", vapiWebhookAuth, handleVapiToolCall);

export default router;
