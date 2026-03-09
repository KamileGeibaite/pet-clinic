import { sql } from "../dbConnection.js";

export const createAppointmentM = async ({ userId, petId, appointment_time, notes }) => {
  const data = {
    user_id: userId,
    pet_id: petId,
    appointment_time,
    notes: notes || null,
  };

  const rows = await sql`
    INSERT INTO appointments ${sql(data, "user_id", "pet_id", "appointment_time", "notes")}
    RETURNING *
  `;
  return rows[0];
};

export const getMyAppointmentsM = async (userId) => {
  const rows = await sql`
    SELECT 
      a.*,
      p.name AS pet_name,
      p.species AS pet_species,
      u.username AS owner_name
    FROM appointments a
    JOIN pets p ON p.id = a.pet_id
    JOIN users u ON u.id = a.user_id
    WHERE a.user_id = ${userId}
    ORDER BY a.appointment_time DESC
  `;
  return rows;
};

export const getAllAppointmentsM = async () => {
  const rows = await sql`
    SELECT
      a.*,
      u.username AS owner_name,
      u.email AS owner_email,
      p.name AS pet_name,
      p.species AS pet_species
    FROM appointments a
    JOIN users u ON u.id = a.user_id
    JOIN pets p ON p.id = a.pet_id
    ORDER BY a.appointment_time DESC
  `;
  return rows;
};

export const getAppointmentByIdM = async (id) => {
  const rows = await sql`
    SELECT * FROM appointments WHERE id = ${id}
  `;
  return rows[0];
};

export const updateAppointmentM = async (id, data) => {
  const columns = Object.keys(data);
  if (columns.length === 0) return null;

  const rows = await sql`
    UPDATE appointments
    SET ${sql(data, columns)}, updated_at = NOW()
    WHERE id = ${id}
    RETURNING *
  `;
  return rows[0];
};

export const deleteAppointmentM = async (id) => {
  const rows = await sql`
    DELETE FROM appointments WHERE id = ${id}
    RETURNING *
  `;
  return rows[0];
};