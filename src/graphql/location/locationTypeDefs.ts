import gql from "graphql-tag";

const LocationTypeDefs = gql`
  type Location {
    id: ID!
    name: String!
    type: String
    dimension: String
    resident_urls: [String!]!
    locationResidents: [Character!]!
    url: String
    created_at: String
    favoritesCount: Int
    favoritedByUser(user_id: ID!): Boolean
    comments: [Comment!]!
    averageRating: Float
    userRating(user_id: ID!): Int
  }

  type Query {
    locations(page: Int, limit: Int, search: String): [Location!]!
    location(id: ID!): Location
  }
`;

export default LocationTypeDefs;
