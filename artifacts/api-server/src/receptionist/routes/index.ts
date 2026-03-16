import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import webhooksRouter from "./webhooks.js";
import vapiWebhooksRouter from "./vapiWebhooks.js";
import leadsRouter from "./leads.js";
import adminRouter from "./admin.js";
import promptRouter from "./prompt.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(webhooksRouter);
router.use(vapiWebhooksRouter);
router.use(leadsRouter);
router.use(adminRouter);
router.use(promptRouter);

export default router;
