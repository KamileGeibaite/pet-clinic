import AppError from "../utils/AppError.js";
import {
  createPetM,
  getMyPetsM,
  getPetByIdM,
  updatePetM,
  deletePetM,
} from "../models/petsModel.js";

export const createPet = async (req, res, next) => {
  try {
    const { name, species, breed, age_years } = req.body;

    if (!name || !species) {
      throw new AppError("name and species are required", 400);
    }

    const pet = await createPetM({
      userId: req.user.id,
      name,
      species,
      breed,
      age_years,
    });

    res.status(201).json({
      status: "success",
      data: pet,
    });
  } catch (err) {
    next(err);
  }
};

export const getMyPets = async (req, res, next) => {
  try {
    const pets = await getMyPetsM(req.user.id);

    res.status(200).json({
      status: "success",
      data: pets,
    });
  } catch (err) {
    next(err);
  }
};

export const getMyPetById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!id) throw new AppError("Invalid id", 400);

    const pet = await getPetByIdM(id);
    if (!pet) throw new AppError("Pet not found", 404);

    if (pet.user_id !== req.user.id) {
      throw new AppError("You do not have access to this pet", 403);
    }

    res.status(200).json({
      status: "success",
      data: pet,
    });
  } catch (err) {
    next(err);
  }
};

export const updateMyPet = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!id) throw new AppError("Invalid id", 400);

    const existing = await getPetByIdM(id);
    if (!existing) throw new AppError("Pet not found", 404);

    if (existing.user_id !== req.user.id) {
      throw new AppError("You do not have access to update this pet", 403);
    }

    const allowed = ["name", "species", "breed", "age_years"];
    const data = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) data[key] = req.body[key];
    }

    const updated = await updatePetM(id, data);
    if (!updated) throw new AppError("Nothing to update", 400);

    res.status(200).json({
      status: "success",
      data: updated,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteMyPet = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!id) throw new AppError("Invalid id", 400);

    const existing = await getPetByIdM(id);
    if (!existing) throw new AppError("Pet not found", 404);

    if (existing.user_id !== req.user.id) {
      throw new AppError("You do not have access to delete this pet", 403);
    }

    const deleted = await deletePetM(id);

    res.status(200).json({
      status: "success",
      data: deleted,
    });
  } catch (err) {
    next(err);
  }
};