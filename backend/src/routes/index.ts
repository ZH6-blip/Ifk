import { Router } from "express";
import { requestOtp, verifyOtp } from "../controllers/auth.controller";
import { upsertWorkerProfile, nearbyJobs } from "../controllers/worker.controller";
import { upsertEmployerProfile, createJob } from "../controllers/employer.controller";
import { acceptContract, createContract, markAttendance } from "../controllers/contract.controller";
import { createPayment, workerPaymentHistory } from "../controllers/payment.controller";
import { fileComplaint, listComplaints, resolveComplaint } from "../controllers/complaint.controller";
import { createRating } from "../controllers/rating.controller";
import { exploitationAnalytics } from "../controllers/admin.controller";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.post("/auth/request-otp", requestOtp);
router.post("/auth/verify-otp", verifyOtp);

router.put("/workers/profile", requireAuth(["WORKER"]), upsertWorkerProfile);
router.get("/workers/jobs/nearby", requireAuth(["WORKER"]), nearbyJobs);
router.get("/workers/payments", requireAuth(["WORKER"]), workerPaymentHistory);

router.put("/employers/profile", requireAuth(["EMPLOYER"]), upsertEmployerProfile);
router.post("/jobs", requireAuth(["EMPLOYER"]), createJob);
router.post("/contracts", requireAuth(["EMPLOYER"]), createContract);
router.post("/attendance", requireAuth(["EMPLOYER", "WORKER"]), markAttendance);
router.post("/payments", requireAuth(["EMPLOYER"]), createPayment);

router.post("/contracts/:id/accept", requireAuth(["WORKER"]), acceptContract);
router.post("/complaints", requireAuth(["WORKER", "EMPLOYER"]), fileComplaint);
router.get("/complaints", requireAuth(["NGO", "ADMIN"]), listComplaints);
router.patch("/complaints/:id/resolve", requireAuth(["NGO", "ADMIN"]), resolveComplaint);
router.post("/ratings", requireAuth(["WORKER", "EMPLOYER"]), createRating);

router.get("/admin/analytics", requireAuth(["ADMIN", "NGO"]), exploitationAnalytics);

export default router;
