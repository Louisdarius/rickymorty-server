import gql from "graphql-tag";

const FavoriteTypeDefs = gql`
  enum EntityType {
    character
    episode
    location
  }

  type Favorite {
    id: ID!
    user_id: ID!
    entity_id: ID!
    entity_type: EntityType!
    created_at: String!
  }

  type Query {
    favoritesByUser(user_id: ID!): [Favorite!]!
  }

  type Mutation {
    addFavorite(
      user_id: ID!
      entity_id: ID!
      entity_type: EntityType!
    ): Favorite!
    removeFavorite(
      user_id: ID!
      entity_id: ID!
      entity_type: EntityType!
    ): Boolean!
  }
`;
export default FavoriteTypeDefs;
