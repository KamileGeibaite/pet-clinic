import AppError from "../utils/AppError.js";
import { getPetByIdM } from "../models/petsModel.js";
import {
  createAppointmentM,
  getMyAppointmentsM,
  getAllAppointmentsM,
  getAppointmentByIdM,
  updateAppointmentM,
  deleteAppointmentM,
} from "../models/appointmentsModel.js";

export const createAppointment = async (req, res, next) => {
  try {
    const { pet_id, appointment_time, notes } = req.body;

    const petId = Number(pet_id);
    if (!petId || !appointment_time) {
      throw new AppError("pet_id and appointment_time are required", 400);
    }

    const pet = await getPetByIdM(petId);
    if (!pet) throw new AppError("Pet not found", 404);

    if (pet.user_id !== req.user.id) {
      throw new AppError("You can create appointments only for your pets", 403);
    }

    const appointment = await createAppointmentM({
      userId: req.user.id,
      petId,
      appointment_time,
      notes,
    });

    res.status(201).json({
      status: "success",
      data: appointment,
    });
  } catch (err) {
    next(err);
  }
};

export const getMyAppointments = async (req, res, next) => {
  try {
    const rows = await getMyAppointmentsM(req.user.id);

    res.status(200).json({
      status: "success",
      data: rows,
    });
  } catch (err) {
    next(err);
  }
};

export const getAllAppointments = async (req, res, next) => {
  try {
    const rows = await getAllAppointmentsM();

    res.status(200).json({
      status: "success",
      data: rows,
    });
  } catch (err) {
    next(err);
  }
};

export const approveAppointment = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!id) throw new AppError("Invalid id", 400);

    const existing = await getAppointmentByIdM(id);
    if (!existing) throw new AppError("Appointment not found", 404);

    const updated = await updateAppointmentM(id, { status: "approved" });

    res.status(200).json({
      status: "success",
      data: updated,
    });
  } catch (err) {
    next(err);
  }
};

export const updateMyAppointment = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!id) throw new AppError("Invalid id", 400);

    const existing = await getAppointmentByIdM(id);
    if (!existing) throw new AppError("Appointment not found", 404);

    if (existing.user_id !== req.user.id) {
      throw new AppError("You do not have access to update this appointment", 403);
    }

    const allowed = ["appointment_time", "notes"];
    const data = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) data[key] = req.body[key];
    }

    const updated = await updateAppointmentM(id, data);
    if (!updated) throw new AppError("Nothing to update", 400);

    res.status(200).json({
      status: "success",
      data: updated,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteMyAppointment = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!id) throw new AppError("Invalid id", 400);

    const existing = await getAppointmentByIdM(id);
    if (!existing) throw new AppError("Appointment not found", 404);

   
    if (existing.user_id !== req.user.id) {
      throw new AppError("You do not have access to delete this appointment", 403);
    }

    const deleted = await deleteAppointmentM(id);

    res.status(200).json({
      status: "success",
      data: deleted,
    });
  } catch (err) {
    next(err);
  }
};

export const rateMyAppointment = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const rating = Number(req.body.rating);

    if (!id) throw new AppError("Invalid id", 400);
    if (!rating || rating < 1 || rating > 5) {
      throw new AppError("rating must be a number from 1 to 5", 400);
    }

    const existing = await getAppointmentByIdM(id);
    if (!existing) throw new AppError("Appointment not found", 404);

    if (existing.user_id !== req.user.id) {
      throw new AppError("You do not have access to rate this appointment", 403);
    }

    if (existing.status !== "approved") {
      throw new AppError("You can rate only approved appointments", 400);
    }

    const updated = await updateAppointmentM(id, { rating });

    res.status(200).json({
      status: "success",
      data: updated,
    });
  } catch (err) {
    next(err);
  }
};


export const adminDeleteAppointment = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!id) throw new AppError("Invalid id", 400);

    const existing = await getAppointmentByIdM(id);
    if (!existing) throw new AppError("Appointment not found", 404);

    const deleted = await deleteAppointmentM(id);

    res.status(200).json({
      status: "success",
      data: deleted,
    });
  } catch (err) {
    next(err);
  }
};