import {
  addRating,
  deleteRating,
  getRatings,
  getRatingsByUser,
} from "../../services/ratingServices";

const ratingResolvers = {
  Query: {
    ratings: async (
      _: any,
      { entity_id, entity_type }: { entity_id: string; entity_type: string }
    ) => {
      return getRatings(entity_id, entity_type);
    },
    ratingsByUser: async (_: any, { user_id }: { user_id: string }) => {
      return getRatingsByUser(user_id);
    },
  },
  Mutation: {
    rateEntity: async (
      _: any,
      {
        user_id,
        entity_id,
        entity_type,
        rating,
        review,
      }: {
        user_id: string;
        entity_id: string;
        entity_type: string;
        rating: number;
        review?: string;
      }
    ) => {
      await addRating(user_id, entity_id, entity_type, rating, review);
      return true;
    },

    rateCharacter: async (
      _: any,
      {
        user_id,
        character_id,
        rating,
        review,
      }: {
        user_id: string;
        character_id: string;
        rating: number;
        review?: string;
      }
    ) => {
      await addRating(user_id, character_id, "character", rating, review);
      return true;
    },

    rateEpisode: async (
      _: any,
      {
        user_id,
        episode_id,
        rating,
        review,
      }: {
        user_id: string;
        episode_id: string;
        rating: number;
        review?: string;
      }
    ) => {
      await addRating(user_id, episode_id, "episode", rating, review);
      return true;
    },

    rateLocation: async (
      _: any,
      {
        user_id,
        location_id,
        rating,
        review,
      }: {
        user_id: string;
        location_id: string;
        rating: number;
        review?: string;
      }
    ) => {
      await addRating(user_id, location_id, "location", rating, review);
      return true;
    },

    deleteRating: async (_: any, { id }: { id: string }) => {
      return deleteRating(id);
    },
  },
};

export default ratingResolvers;
