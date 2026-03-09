import { sql } from "../dbConnection.js";

export const createPetM = async ({ userId, name, species, breed, age_years }) => {
  const petData = {
    user_id: userId,
    name,
    species,
    breed: breed || null,
    age_years: age_years ?? null,
  };

  const pets = await sql`
    INSERT INTO pets ${sql(petData, "user_id", "name", "species", "breed", "age_years")}
    RETURNING *
  `;

  return pets[0];
};

export const getMyPetsM = async (userId) => {
  const pets = await sql`
    SELECT * FROM pets
    WHERE user_id = ${userId}
    ORDER BY id DESC
  `;
  return pets;
};

export const getPetByIdM = async (id) => {
  const pets = await sql`
    SELECT * FROM pets WHERE id = ${id}
  `;
  return pets[0];
};

export const updatePetM = async (id, data) => {
  const columns = Object.keys(data);
  if (columns.length === 0) return null;

  const pets = await sql`
    UPDATE pets
    SET ${sql(data, columns)}
    WHERE id = ${id}
    RETURNING *
  `;
  return pets[0];
};

export const deletePetM = async (id) => {
  const pets = await sql`
    DELETE FROM pets WHERE id = ${id}
    RETURNING *
  `;
  return pets[0];
};