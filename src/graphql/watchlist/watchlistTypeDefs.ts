import gql from "graphql-tag";

const WatchlistTypeDefs = gql`
  type Watchlist {
    id: ID!
    user_id: ID!
    episode_id: ID!
    watched: Boolean
    note: String
    created_at: String!
  }
  type Query {
    watchlist(user_id: ID!): [Watchlist!]!
  }
  type Mutation {
    addToWatchlist(user_id: ID!, episode_id: ID!, note: String): Watchlist!
    markWatched(user_id: ID!, episode_id: ID!, watched: Boolean!): Watchlist!
    removeFromWatchlist(user_id: ID!, episode_id: ID!): Boolean!
  }
`;
export default WatchlistTypeDefs;
