import express from "express";
import { protect, allowAccessTo } from "../controllers/authController.js";
import {
  createAppointment,
  getMyAppointments,
  getAllAppointments,
  approveAppointment,
  updateMyAppointment,
  deleteMyAppointment,
  rateMyAppointment,
  adminDeleteAppointment,
} from "../controllers/appointmentsController.js";

const router = express.Router();

router.use(protect);


router.get("/my", allowAccessTo("patient"), getMyAppointments);
router.post("/", allowAccessTo("patient"), createAppointment);
router.patch("/:id", allowAccessTo("patient"), updateMyAppointment);
router.delete("/:id", allowAccessTo("patient"), deleteMyAppointment);
router.patch("/:id/rating", allowAccessTo("patient"), rateMyAppointment);


router.get("/", allowAccessTo("admin"), getAllAppointments);
router.patch("/:id/approve", allowAccessTo("admin"), approveAppointment);
router.delete("/:id/admin", allowAccessTo("admin"), adminDeleteAppointment);

export default router;