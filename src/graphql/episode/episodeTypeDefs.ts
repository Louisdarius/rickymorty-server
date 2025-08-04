import gql from "graphql-tag";

const EpisodeTypeDefs = gql`
  enum EntityType {
    CHARACTER
    EPISODE
    LOCATION
  }

  type Episode {
    id: ID!
    name: String!
    air_date: String
    episode_code: String # renamed from "episode" to avoid confusion with Query name
    character_urls: [String!]! # You can keep if useful, but ideally replaced by actual characters
    # Add relation to Characters by id (make sure your resolvers provide this)
    episodeCharacters: [Character!]!
    url: String
    created_at: String
    favoritesCount: Int!
    favoritedByUser(user_id: ID!): Boolean!
    comments: [Comment!]!
    averageRating: Float
    userRating(user_id: ID!): Int
  }

  type Query {
    episodes(page: Int, limit: Int, search: String): [Episode!]!
    episode(id: ID!): Episode
  }
`;

export default EpisodeTypeDefs;
