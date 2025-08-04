import gql from "graphql-tag";

const RatingTypeDefs = gql`
  type Rating {
    id: ID!
    user_id: ID!
    entity_id: ID!
    entity_type: EntityType!
    rating: Int!
    review: String
    created_at: String!
  }
  type Query {
    ratings(entity_id: ID!, entity_type: EntityType!): [Rating!]!
    ratingsByUser(user_id: ID!): [Rating!]!
  }
  type Mutation {
    addRating(
      user_id: ID!
      entity_id: ID!
      entity_type: EntityType!
      rating: Int!
      review: String
    ): Rating!
    deleteRating(id: ID!): Boolean!
    rateEntity(
      user_id: ID!
      entity_id: ID!
      entity_type: EntityType!
      rating: Int!
      review: String
    ): Boolean!
    rateCharacter(
      user_id: ID!
      character_id: ID!
      rating: Int!
      review: String
    ): Boolean!
    rateEpisode(
      user_id: ID!
      episode_id: ID!
      rating: Int!
      review: String
    ): Boolean!
    rateLocation(
      user_id: ID!
      location_id: ID!
      rating: Int!
      review: String
    ): Boolean!
  }
`;
export default RatingTypeDefs;
