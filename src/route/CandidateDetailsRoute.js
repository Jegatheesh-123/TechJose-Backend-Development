import express from "express";
import {
  getAppliedCandidates,
  getSelectedCandidates,
  getInterviewCandidates,
  getScheduleCandidates,
  getOnHoldCandidates,
  getOnRescheduleCandidates,
  getRejectedCandidates,
  postInterviewSchedule,
  postOnHoldStatus,
  postOnReschedule
} from "../controller/candidateController.js";

const router = express.Router();

router.get("/applied", getAppliedCandidates);
router.get("/selected", getSelectedCandidates);
router.get("/interview", getInterviewCandidates);
router.get("/schedule", getScheduleCandidates);
router.get("/onhold", getOnHoldCandidates);
router.get("/onreschedule", getOnRescheduleCandidates);
router.get("/reject", getRejectedCandidates);

router.post("/interview/schedule", postInterviewSchedule);
router.post("/onhold", postOnHoldStatus);
router.post("/onreschedule", postOnReschedule);

export default router;
