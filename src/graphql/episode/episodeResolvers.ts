import {
  getFavoritesByEntity,
  userFavoritedEntity,
} from "../../services/favoriteServices";
import { getAverageRating, getUserRating } from "../../services/ratingServices";
import { getCommentsByEntity } from "../../services/commentServices";
import {
  getEpisodes,
  getEpisodeById,
  getCharactersByEpisodeId,
} from "../../services/episodeServices";

const episodeResolvers = {
  Query: {
    episodes: async (
      _: any,
      args: { page?: number; limit?: number; search?: string }
    ) => {
      return getEpisodes(args);
    },
    episode: async (_: any, { id }: { id: string }) => {
      return getEpisodeById(id);
    },
  },
  Episode: {
    episodeCharacters: async (parent: any) => {
      return getCharactersByEpisodeId(parent.id);
    },
    favoritesCount: async (parent: any) => {
      const favs = await getFavoritesByEntity(parent.id, "episode");
      return favs.length;
    },
    favoritedByUser: async (parent: any, { user_id }: { user_id: string }) => {
      return userFavoritedEntity(user_id, parent.id, "episode");
    },
    averageRating: async (parent: any) => {
      return getAverageRating(parent.id, "episode");
    },
    userRating: async (parent: any, { user_id }: { user_id: string }) => {
      return getUserRating(user_id, parent.id, "episode");
    },
    comments: async (parent: any) => {
      return getCommentsByEntity(parent.id, "episode");
    },
  },
};

export default episodeResolvers;
