import pool from "../database/client";
import { User } from "../graphql/user/userModel";
import { v4 as uuidv4 } from "uuid";

export async function getUsers(): Promise<User[]> {
  const result = await pool.query("SELECT id, name, email, age FROM users");
  return result.rows;
}
export async function getUserById(id: string): Promise<User | null> {
  const result = await pool.query(
    "SELECT id, name, email, age FROM users WHERE id = $1",
    [id]
  );
  return result.rows[0] || null;
}
export async function addUser(
  name: string,
  email: string,
  age: number
): Promise<User> {
  const id = uuidv4();
  const result = await pool.query(
    `INSERT INTO users (id, name, email, age)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, age`,
    [id, name, email, age]
  );
  return result.rows[0];
}
export async function updateUser(
  id: string,
  name?: string,
  email?: string,
  age?: number
): Promise<User | null> {
  const fields = [];
  const values = [];
  let idx = 1;

  if (name !== undefined) {
    fields.push(`name = $${idx++}`);
    values.push(name);
  }

  if (email !== undefined) {
    fields.push(`email = $${idx++}`);
    values.push(email);
  }

  if (age !== undefined) {
    fields.push(`age = $${idx++}`);
    values.push(age);
  }

  if (fields.length === 0) {
    return getUserById(id);
  }

  values.push(id);

  const query = `
    UPDATE users
    SET ${fields.join(", ")}
    WHERE id = $${idx}
    RETURNING id, name, email, age
  `;

  const result = await pool.query(query, values);
  return result.rows[0] || null;
}
export async function deleteUser(id: string): Promise<boolean> {
  const result = await pool.query("DELETE FROM users WHERE id = $1", [id]);
  return (result.rowCount ?? 0) > 0;
}
