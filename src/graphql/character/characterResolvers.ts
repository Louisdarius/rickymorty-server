import {
  getCharacters,
  getCharacterById,
  getCharactersCount,
} from "../../services/characterServices";
import {
  getFavoritesByEntity,
  userFavoritedEntity,
} from "../../services/favoriteServices";
import { getCommentsByEntity } from "../../services/commentServices";
import { getAverageRating, getUserRating } from "../../services/ratingServices";

const characterResolvers = {
  Query: {
    characters: (_: any, args: any) => getCharacters(args),
    character: (_: any, { id }: { id: string }) => getCharacterById(id),
    charactersCount: (_: any, args: any) => getCharactersCount(args),
  },

  Character: {
    favoritesCount: async (parent: any) => {
      const favs = await getFavoritesByEntity(parent.id, "character");
      return favs.length;
    },
    favoritedByUser: async (parent: any, { user_id }: { user_id: string }) => {
      return userFavoritedEntity(user_id, parent.id, "character");
    },
    comments: async (parent: any) => {
      return getCommentsByEntity(parent.id, "character");
    },
    averageRating: async (parent: any) => {
      return getAverageRating(parent.id, "character");
    },
    userRating: async (parent: any, { user_id }: { user_id: string }) => {
      return getUserRating(user_id, parent.id, "character");
    },
  },
};

export default characterResolvers;
