import gql from "graphql-tag";

const CharacterTypeDefs = gql`
  type Comment {
    id: ID!
    user_id: ID!
    text: String!
    created_at: String!
  }
  type Character {
    id: ID!
    name: String!
    status: String # Alive, Dead, unknown
    species: String
    type: String
    gender: String # Female, Male, Genderless, unknown
    origin_name: String
    origin_url: String
    location_name: String
    location_url: String
    image: String
    episode_urls: [String!]!
    url: String
    created_at: String
    averageRating: Float
    favoritesCount: Int
    favoritedByUser(user_id: ID!): Boolean
    comments: [Comment!]!
    userRating(user_id: ID!): Int
  }

  type Query {
    characters(
      status: String
      species: String
      gender: String
      nameContains: String
      limit: Int
      offset: Int
    ): [Character!]!
    character(id: ID!): Character
    charactersCount(status: String, species: String, nameContains: String): Int
  }

  type Mutation {
    rateCharacter(user_id: ID!, character_id: ID!, rating: Int!): Boolean
  }
`;

export default CharacterTypeDefs;
