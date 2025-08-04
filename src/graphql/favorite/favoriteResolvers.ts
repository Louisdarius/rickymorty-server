import {
  addFavorite,
  removeFavorite,
  getFavoritesByUser,
} from "../../services/favoriteServices";

const favoriteResolvers = {
  Query: {
    favoritesByUser: (_: any, { user_id }: { user_id: string }) =>
      getFavoritesByUser(user_id),
  },
  Mutation: {
    addFavorite: (
      _: any,
      args: {
        user_id: string;
        entity_id: string;
        entity_type: "character" | "episode" | "location";
      }
    ) => addFavorite(args.user_id, args.entity_id, args.entity_type),
    removeFavorite: (
      _: any,
      args: { user_id: string; entity_id: string; entity_type: string }
    ) => removeFavorite(args.user_id, args.entity_id, args.entity_type),
  },
};
export default favoriteResolvers;
