import { makeExecutableSchema } from "@graphql-tools/schema";
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { GraphQLSchema } from "graphql";

import UserTypeDefs from "./user/userTypeDefs";
import userResolvers from "./user/userResolvers";
import FavoriteTypeDefs from "./favorite/favoriteTypeDefs";
import favoriteResolvers from "./favorite/favoriteResolvers";
import CharacterTypeDefs from "./character/characterTypeDefs";
import characterResolvers from "./character/characterResolvers";
import EpisodeTypeDefs from "./episode/episodeTypeDefs";
import episodeResolvers from "./episode/episodeResolvers";
import LocationTypeDefs from "./location/locationTypeDefs";
import locationResolvers from "./location/locationResolvers";
import CommentTypeDefs from "./comment/commentTypeDefs";
import commentResolvers from "./comment/commentResolvers";
import ratingResolvers from "./rating/ratingResolvers";
import RatingTypeDefs from "./rating/ratingTypeDefs";

// Merge type definitions and resolvers
const typeDefs = mergeTypeDefs([
  UserTypeDefs,
  FavoriteTypeDefs,
  CharacterTypeDefs,
  EpisodeTypeDefs,
  LocationTypeDefs,
  CommentTypeDefs,
  RatingTypeDefs,
]);
const resolvers = mergeResolvers([
  userResolvers,
  favoriteResolvers,
  characterResolvers,
  episodeResolvers,
  locationResolvers,
  commentResolvers,
  ratingResolvers,
]);

// Build and export the executable schema
const schema: GraphQLSchema = makeExecutableSchema({
  typeDefs,
  resolvers,
});

export default schema;
