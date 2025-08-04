export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
}

export const users: User[] = [
  { id: "1", name: "Alice", email: "alice@example.com", age: 28 },
  { id: "2", name: "Bob", email: "bob@example.com", age: 34 },
];
