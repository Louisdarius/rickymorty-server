import { getLocations, getLocationById } from "../../services/locationServices";
import { Location } from "./locationModel";
import {
  getFavoritesByEntity,
  userFavoritedEntity,
} from "../../services/favoriteServices";
import { getComments } from "../../services/commentServices";
import { getRatings } from "../../services/ratingServices";
import { getAverageRating, getUserRating } from "../../services/ratingServices";
import { getCharactersByLocationId } from "../../services/characterServices";

const locationResolvers = {
  Query: {
    locations: (_: any, args: { page?: number; limit?: number; search?: string }) => {
      return getLocations(args);
    },
    location: (_: any, { id }: { id: string }) => getLocationById(id),
  },
  Location: {
    locationResidents: async (location: Location) => {
      return getCharactersByLocationId(location.id);
    },
    favoritesCount: async (location: Location) => {
      const favs = await getFavoritesByEntity(location.id, "location");
      return favs.length;
    },
    favoritedByUser: async (
      location: Location,
      { user_id }: { user_id: string }
    ) => {
      return userFavoritedEntity(user_id, location.id, "location");
    },
    comments: (location: Location) => getComments(location.id, "location"),
    averageRating: async (parent: any) => {
      return getAverageRating(parent.id, "location");
    },
    userRating: async (parent: any, { user_id }: { user_id: string }) => {
      return getUserRating(user_id, parent.id, "location");
    },
  },
};
export default locationResolvers;
