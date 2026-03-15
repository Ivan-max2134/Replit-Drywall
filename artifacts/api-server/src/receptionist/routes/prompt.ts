import { Router, type IRouter } from "express";
import { claireAgentConfig } from "../prompts/claire.js";

const router: IRouter = Router();

router.get("/prompt", (_req, res) => {
  res.json({
    success: true,
    agent: {
      name: claireAgentConfig.name,
      gender: claireAgentConfig.gender,
      role: claireAgentConfig.role,
      businessName: claireAgentConfig.businessName,
      greeting: claireAgentConfig.greeting,
    },
    systemPrompt: claireAgentConfig.systemPrompt,
  });
});

export default router;
