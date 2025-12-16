/**
 * File: policies.routes.js
 * Author: Pragati Naruka (pragati.naruka@antrazal.com)
 * Company: Antrazal
 * Date: 12-12-2025
 * Description: Routes for policy-related APIs
 */
import express from "express"
import {  cancelPolicy, createPolicy, getPoliciesByPatient, renewPolicy, statusOfPolicies } from "../controllers/policies.controller.js";

const router = express.Router();
/* Create a new policy */
router.post("/createPolicy",createPolicy);
router.get("/statusofpolicies",statusOfPolicies);
/* Get policies by patient ID */
router.get("/:id",getPoliciesByPatient);
router.put("/:id/cancel",cancelPolicy);
/* Renew policy by policy number */
router.put("/:id/renew",renewPolicy);

export default router;