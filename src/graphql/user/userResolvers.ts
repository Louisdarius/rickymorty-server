import { User, users } from "./userModel";
import {
  getUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser,
} from "../../services/userServices";
import { v4 as uuidv4 } from "uuid";

interface AddUserArgs {
  id: string;
  name: string;
  email: string;
  age: number;
}

interface UpdateUserArgs {
  id: string;
  name?: string;
  email?: string;
  age?: number;
}

interface DeleteUserArgs {
  id: string;
}

interface GetUserArgs {
  id: string;
}

const userResolvers = {
  Query: {
    users: () => getUsers(),
    user: (_: any, { id }: GetUserArgs) => getUserById(id),
  },

  Mutation: {
    addUser: (_: any, { name, email, age }: AddUserArgs) =>
      addUser(name, email, age),
    updateUser: (
      _: any,
      {
        id,
        name,
        email,
        age,
      }: { id: string; name?: string; email?: string; age?: number }
    ) => updateUser(id, name, email, age),
    deleteUser: (_: any, { id }: UpdateUserArgs) => deleteUser(id),
  },
};
export default userResolvers;
