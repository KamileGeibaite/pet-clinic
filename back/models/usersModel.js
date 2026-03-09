import { sql } from "../dbConnection.js";

export const createUser = async ({ username, email, password, role }) => {
  const userData = {
    username,
    email,
    password,
    role: role || "patient",
  };

  const users = await sql`
    INSERT INTO users ${sql(userData, "username", "email", "password", "role")}
    RETURNING id, username, email, role
  `;

  return users[0];
};

export const getUserByEmail = async (email) => {
  const users = await sql`
    SELECT * FROM users WHERE email = ${email}
  `;
  return users[0];
};

export const getUserById = async (id) => {
  const users = await sql`
    SELECT id, username, email, role FROM users WHERE id = ${id}
  `;
  return users[0];
};