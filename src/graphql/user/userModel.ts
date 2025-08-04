import { v4 as uuidv4 } from "uuid";
export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
}

export const users: User[] = [
  { id: uuidv4(), name: "Alice", email: "alice@example.com", age: 28 },
  { id: uuidv4(), name: "Bob", email: "bob@example.com", age: 34 },
  { id: uuidv4(), name: "Neymar", email: "neymar@example.com", age: 35 },
  { id: uuidv4(), name: "Messi", email: "messi@example.com", age: 33 },
  { id: uuidv4(), name: "Ronaldo", email: "ronaldo@example.com", age: 38 },
  { id: uuidv4(), name: "Mbape", email: "mbape@example.com", age: 25 },
];
