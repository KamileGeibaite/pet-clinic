import express from "express";
import { protect, allowAccessTo } from "../controllers/authController.js";
import {
  createPet,
  getMyPets,
  getMyPetById,
  updateMyPet,
  deleteMyPet,
} from "../controllers/petsController.js";

const router = express.Router();

router.use(protect);
router.use(allowAccessTo("patient", "admin"));

router.route("/")
  .get(getMyPets)
  .post(createPet);

router.route("/:id")
  .get(getMyPetById)
  .patch(updateMyPet)
  .delete(deleteMyPet);

export default router;